import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login.page';

test('GitHub Login Test', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.navigate();
  await loginPage.login(process.env.GITHUB_USER!, process.env.GITHUB_PASS!);

  await expect(page).toHaveURL(/github.com/);
});
