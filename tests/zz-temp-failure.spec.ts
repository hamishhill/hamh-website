import { expect, test } from '@playwright/test'

// TEMPORARY (spec 001 T12): proves failure evidence is captured. Reverted in the next commit.
test('AC-5: temporary deliberate failure', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('#__does-not-exist')).toBeVisible({ timeout: 2_000 })
})
