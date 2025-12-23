import { test, expect } from '@playwright/test'

test.describe('Versus Darts App', () => {
  test('has title', async ({ page }) => {
    await page.goto('/')
    await expect(page).toHaveTitle(/Versus Darts/)
  })

  test('login page is accessible', async ({ page }) => {
    await page.goto('/login')
    // Should show login UI or redirect
    await expect(page.locator('body')).toBeVisible()
  })
})

test.describe('PWA Features', () => {
  test('has valid manifest', async ({ page }) => {
    const response = await page.goto('/manifest.json')
    expect(response?.status()).toBe(200)

    const manifest = await response?.json()
    expect(manifest.name).toBe('Versus Darts')
    expect(manifest.display).toBe('standalone')
  })
})
