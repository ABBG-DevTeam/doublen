import { IMAGE_PLACEHOLDERS } from "@/shared/constants/image-placeholders";
import { NO_BLUR_PLACEHOLDER } from "@/shared/constants/image-placeholder-policy";

type BlurProps =
  { placeholder: "blur"; blurDataURL: string } | Record<string, never>;

/**
 * `next/image`에 뿌릴 blur 플레이스홀더 props.
 *
 * ```tsx
 * <Image src={src} alt="" fill className="object-cover" {...blurProps(src)} />
 * ```
 *
 * 항목이 없거나 정책상 제외된 자산은 빈 객체를 돌려주므로 호출부에서 분기하지
 * 않는다. 어느 자산이 왜 제외됐는지는 `NO_BLUR_PLACEHOLDER`에 있다.
 */
export const blurProps = (src: string): BlurProps => {
  if (src in NO_BLUR_PLACEHOLDER) return {};

  const entry = IMAGE_PLACEHOLDERS[src];
  if (!entry) return {};

  return { placeholder: "blur", blurDataURL: entry.blurDataURL };
};
