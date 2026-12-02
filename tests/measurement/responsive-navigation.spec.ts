import { expect, test } from "@playwright/test";

test("first-visit call and booking actions stay reachable on a small phone", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.goto("/");
  const actions = page.getByRole("navigation", { name: "Quick actions" });
  for (const name of ["Call", "Book online"]) {
    await actions.getByRole("link", { name, exact: true }).click({ trial: true });
  }

  // At this height the inline hero buttons intersect the viewport behind the notice.
  await page.setViewportSize({ width: 375, height: 667 });
  await actions.getByRole("link", { name: "Book online" }).click({ trial: true });

  await page.setViewportSize({ width: 568, height: 320 });
  const choice = page.getByRole("region", { name: "Advertising measurement choice" });
  await expect(choice).toBeInViewport({ ratio: 1 });
  await choice.getByText("What gets shared?").click();
  await choice.getByRole("button", { name: "Decline" }).click({ trial: true });

  const toggle = page.getByRole("button", { name: "Open navigation" });
  await toggle.click();
  const dialog = page.getByRole("dialog", { name: "Site navigation" });
  const close = dialog.getByRole("button", { name: "Close navigation" });
  await expect(close).toBeFocused();
  await expect(choice).toBeHidden();
  await page.keyboard.press("Shift+Tab");
  await expect(dialog.getByRole("link", { name: "Book online" })).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(close).toBeFocused();
  await close.click();
  await expect(toggle).toBeFocused();
  await expect(choice).toBeVisible();
});

test("keyboard users can reopen their privacy choice and return to settings", async ({ page }) => {
  await page.goto("/privacy-practices");
  const decline = page.getByRole("button", { name: "Decline", exact: true });
  await decline.click();
  const settings = page.getByRole("button", { name: "Advertising measurement settings" });
  await settings.focus();
  await page.keyboard.press("Enter");
  await expect(page.locator("summary", { hasText: "What gets shared?" })).toBeFocused();
  await decline.press("Enter");
  await expect(settings).toBeFocused();
});
