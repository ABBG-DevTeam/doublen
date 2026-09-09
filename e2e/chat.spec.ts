import { test, expect } from "./fixtures/dismiss-popup";

test("chat opens, answers with sources, and restores focus", async ({
  page,
}) => {
  await page.route("**/api/chat", async (route) => {
    const body = route.request().postDataJSON();
    expect(body.messages.at(-1)).toEqual({
      role: "user",
      text: "What is Double N?",
    });
    await route.fulfill({
      json: {
        text: "Double N is a Korean F&B company.",
        sources: [{ label: "Company overview", href: "/about" }],
      },
    });
  });
  await page.goto("/");
  const launcher = page.getByRole("button", { name: "Chat with Double N" });
  await launcher.click();
  const dialog = page.getByRole("dialog", { name: "Double N assistant" });
  await expect(dialog).toBeVisible();
  await page
    .getByRole("button", { name: "What is Double N?", exact: true })
    .click();
  await expect(
    dialog.getByText("Double N is a Korean F&B company."),
  ).toBeVisible();
  await expect(
    dialog.getByRole("link", { name: "Company overview" }),
  ).toHaveAttribute("href", "/about");
  await page.keyboard.press("Escape");
  await expect(dialog).not.toBeVisible();
  await expect(launcher).toBeFocused();
  await launcher.click();
  await expect(
    dialog.getByText("Double N is a Korean F&B company."),
  ).toBeVisible();
  await dialog.getByRole("button", { name: "New chat" }).click();
  await expect(
    dialog.getByRole("button", { name: "What is Double N?", exact: true }),
  ).toBeVisible();
});

test("mobile retry keeps one question and displays non-English text safely", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  let calls = 0;
  await page.route("**/api/chat", async (route) => {
    expect(route.request().postDataJSON().messages).toEqual([
      { role: "user", text: "Giới thiệu thương hiệu" },
    ]);
    calls++;
    await route.fulfill(
      calls === 1
        ? { status: 502, json: { error: "Unavailable" } }
        : {
            json: {
              text: "BYEOKDOL GOPCHANG là thương hiệu của Double N. <script>alert(1)</script>",
              sources: [],
            },
          },
    );
  });
  await page.goto("/");
  await page.getByRole("button", { name: "Chat with Double N" }).click();
  const dialog = page.getByRole("dialog", { name: "Double N assistant" });
  await dialog.getByLabel("Your message").fill("Giới thiệu thương hiệu");
  await dialog.getByRole("button", { name: "Send", exact: true }).click();
  await expect(dialog.getByRole("alert")).toBeVisible();
  await page.reload();
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole("alert")).toContainText("interrupted");
  await dialog.getByRole("button", { name: "Try again" }).click();
  await expect(
    dialog.getByText(
      "BYEOKDOL GOPCHANG là thương hiệu của Double N. <script>alert(1)</script>",
    ),
  ).toBeVisible();
  expect(await dialog.locator("script").count()).toBe(0);
  const bounds = await dialog.boundingBox();
  expect(bounds!.x).toBeGreaterThanOrEqual(0);
  expect(bounds!.x + bounds!.width).toBeLessThanOrEqual(390);
  await dialog.getByRole("button", { name: "New chat" }).focus();
  await page.keyboard.press("Tab");
  expect(
    await dialog.evaluate((element) =>
      element.contains(document.activeElement),
    ),
  ).toBe(false);
  await expect(page.locator("body")).not.toHaveCSS("overflow", "hidden");
  await dialog.getByRole("button", { name: "Close chat" }).click();
  await expect(page.locator("body")).not.toHaveCSS("overflow", "hidden");
  await page.reload();
  await expect(dialog).not.toBeVisible();
});

test("open chat leaves page navigation and scrolling available", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Chat with Double N" }).click();
  const panel = page.getByRole("dialog", { name: "Double N assistant" });
  await expect(panel).toHaveAttribute("aria-modal", "false");
  await expect(page.locator(":modal")).toHaveCount(0);
  await page
    .getByRole("navigation", { name: "Main", exact: true })
    .getByRole("link", { name: "About us" })
    .click();
  await expect(page).toHaveURL(/\/about$/);
  await expect(panel).toBeVisible();
  await page.mouse.move(100, 400);
  await page.mouse.wheel(0, 500);
  await expect
    .poll(() => page.evaluate(() => window.scrollY))
    .toBeGreaterThan(0);
  await expect(panel).toBeVisible();
});

test("related pages, contact, reload and back retain history until New chat", async ({
  page,
}) => {
  const firstAnswer = "Double N operates BYEOKDOL GOPCHANG.";
  let calls = 0;
  await page.route("**/api/chat", async (route) => {
    calls++;
    const messages = route.request().postDataJSON().messages;
    if (calls === 2)
      expect(messages).toEqual([
        { role: "user", text: "What is Double N?" },
        { role: "model", text: firstAnswer },
        { role: "user", text: "Tell me more." },
      ]);
    await route.fulfill({
      json: {
        text: calls === 1 ? firstAnswer : "You can contact our team.",
        sources: [{ label: "Company overview", href: "/about" }],
      },
    });
  });
  await page.goto("/");
  const launcher = page.getByRole("button", { name: "Chat with Double N" });
  const dialog = page.getByRole("dialog", { name: "Double N assistant" });
  await launcher.click();
  await dialog
    .getByRole("button", { name: "What is Double N?", exact: true })
    .click();
  await dialog.getByRole("link", { name: "Company overview" }).click();
  await expect(page).toHaveURL(/\/about$/);
  await expect(dialog).toBeVisible();
  await expect(dialog.getByText(firstAnswer)).toBeVisible();
  await dialog.getByRole("link", { name: "Contact our team" }).click();
  await expect(page).toHaveURL(/\/partnership$/);
  await page.reload();
  await expect(dialog).toBeVisible();
  await expect(dialog.getByText(firstAnswer)).toBeVisible();
  await dialog.getByLabel("Your message").fill("Tell me more.");
  await dialog.getByRole("button", { name: "Send", exact: true }).click();
  await expect(dialog.getByText("You can contact our team.")).toBeVisible();
  await page.goBack();
  await expect(page).toHaveURL(/\/about$/);
  await expect(dialog).toBeVisible();
  await expect(dialog.getByText(firstAnswer)).toBeVisible();
  await dialog.getByRole("button", { name: "New chat" }).click();
  await page.reload();
  await expect(dialog).toBeVisible();
  await expect(dialog.getByText(firstAnswer)).toHaveCount(0);
  await expect(
    dialog.getByRole("button", { name: "What is Double N?", exact: true }),
  ).toBeVisible();
});
