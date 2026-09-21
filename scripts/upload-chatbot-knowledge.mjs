import { readFile } from "node:fs/promises";
import { loadEnvFile } from "node:process";
import { fileURLToPath, pathToFileURL } from "node:url";
import { setTimeout as sleep } from "node:timers/promises";

const ROOT = new URL("../", import.meta.url);
const ORIGIN = "https://generativelanguage.googleapis.com";
export const FILES = Object.freeze([
  "company.md",
  "brands.md",
  "operations.md",
  "partnership.md",
  "faq.md",
]);

// Do not print remote error bodies, upload URLs, or fetch errors: they may contain credentials.
export function createApi(apiKey, fetchImpl = fetch) {
  return async (url, options = {}) => {
    const target = new URL(url, ORIGIN);
    if (target.origin !== ORIGIN || target.username || target.password) {
      throw new Error("허용되지 않은 API 주소입니다.");
    }
    let response;
    try {
      response = await fetchImpl(target, {
        ...options,
        redirect: "error",
        signal: AbortSignal.timeout(60_000),
        headers: { ...options.headers, "x-goog-api-key": apiKey },
      });
    } catch {
      throw new Error(
        "Google 요청 실패 또는 60초 시간 초과. 네트워크를 확인하세요.",
      );
    }
    if (!response.ok) {
      throw new Error(
        `Google API HTTP ${response.status}. 키·권한·할당량을 확인하세요.`,
      );
    }
    return response;
  };
}

async function json(response) {
  try {
    return await response.json();
  } catch {
    throw new Error("Google API가 올바른 JSON을 반환하지 않았습니다.");
  }
}

export async function uploadSnapshot(
  documents,
  api,
  log = console.log,
  wait = sleep,
) {
  const store = await json(
    await api("/v1beta/fileSearchStores", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        displayName: `Double N public knowledge ${new Date().toISOString()}`,
      }),
    }),
  );
  if (!/^fileSearchStores\/[a-zA-Z0-9_-]+$/.test(store.name)) {
    throw new Error("저장소 ID 응답을 확인할 수 없습니다.");
  }
  log(`생성된 저장소 (전체 완료 전에는 사용하지 마세요): ${store.name}`);

  for (const { name, data } of documents) {
    log(`등록 중: ${name}`);
    const start = await api(
      `/upload/v1beta/${store.name}:uploadToFileSearchStore`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Goog-Upload-Protocol": "resumable",
          "X-Goog-Upload-Command": "start",
          "X-Goog-Upload-Header-Content-Length": String(data.length),
          "X-Goog-Upload-Header-Content-Type": "text/markdown",
        },
        body: JSON.stringify({ displayName: name }),
      },
    );
    const uploadUrl = start.headers.get("x-goog-upload-url");
    if (!uploadUrl) throw new Error("업로드 주소를 받지 못했습니다.");
    let operation = await json(
      await api(uploadUrl, {
        method: "POST",
        headers: {
          "Content-Type": "text/markdown",
          "Content-Length": String(data.length),
          "X-Goog-Upload-Offset": "0",
          "X-Goog-Upload-Command": "upload, finalize",
        },
        body: data,
      }),
    );
    const deadline = Date.now() + 10 * 60_000;
    while (!operation.done) {
      if (operation.error) throw new Error(`${name}: 색인 작업 실패.`);
      if (Date.now() >= deadline)
        throw new Error(`${name}: 색인 대기 10분 초과.`);
      if (
        !/^fileSearchStores\/[a-zA-Z0-9_-]+\/(?:upload\/)?operations\/[a-zA-Z0-9_-]+$/.test(
          operation.name,
        )
      ) {
        throw new Error("색인 작업 ID 응답을 확인할 수 없습니다.");
      }
      await wait(5_000);
      operation = await json(await api(`/v1beta/${operation.name}`));
    }
    if (operation.error) throw new Error(`${name}: 색인 작업 실패.`);
    log(`색인 완료: ${name}`);
  }
  // Operation completion and store counters can become visible at different times.
  for (let attempt = 0; attempt < 60; attempt++) {
    const status = await json(await api(`/v1beta/${store.name}`));
    if (Number(status.failedDocumentsCount ?? 0) > 0) {
      throw new Error("저장소에 색인 실패 문서가 있습니다.");
    }
    if (
      Number(status.activeDocumentsCount) === documents.length &&
      Number(status.pendingDocumentsCount ?? 0) === 0
    ) {
      log(
        `전체 ${documents.length}개 등록 확인 완료. 서버 환경변수에 설정하세요:`,
      );
      log(`GEMINI_FILE_SEARCH_STORE=${store.name}`);
      return store.name;
    }
    await wait(5_000);
  }
  throw new Error(
    "최종 활성 문서 수 확인 시간 초과. 이 저장소를 아직 사용하지 마세요.",
  );
}

export async function main(args = process.argv.slice(2)) {
  if (
    args.length > 1 ||
    (args.length === 1 && !["--upload", "--dry-run"].includes(args[0]))
  ) {
    throw new Error(
      "사용법: node scripts/upload-chatbot-knowledge.mjs [--dry-run | --upload]",
    );
  }
  const documents = [];
  for (const name of FILES) {
    let data;
    try {
      data = await readFile(new URL(`docs/chatbot/knowledge/${name}`, ROOT));
    } catch {
      throw new Error(`${name}: 문서를 읽을 수 없습니다.`);
    }
    if (!data.toString("utf8").trim() || data.length > 1024 * 1024) {
      throw new Error(`${name}: 비어 있거나 1MB 상한을 넘었습니다.`);
    }
    documents.push({ name, data });
    console.log(`${name}: ${data.length} bytes`);
  }
  if (args[0] !== "--upload") {
    console.log(
      "문서 5개 확인 완료. 외부 요청 없음. 실제 등록: node scripts/upload-chatbot-knowledge.mjs --upload",
    );
    return;
  }
  try {
    loadEnvFile(fileURLToPath(new URL(".env.local", ROOT)));
  } catch (error) {
    if (error.code !== "ENOENT")
      throw new Error(".env.local을 읽을 수 없습니다.");
  }
  const key = process.env.GEMINI_API_KEY?.trim();
  if (!key)
    throw new Error(".env.local 또는 실행 환경에 GEMINI_API_KEY를 설정하세요.");
  console.log(
    "새 저장소에 문서 5개를 등록합니다. 기존 저장소는 수정하지 않습니다.",
  );
  await uploadSnapshot(documents, createApi(key));
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  main().catch((error) => {
    console.error(error.message);
    console.error(
      "완료 메시지가 없으면 등록 미완료입니다. 재실행은 새 저장소를 만들며 추가 색인 비용이 발생할 수 있습니다.",
    );
    process.exitCode = 1;
  });
}
