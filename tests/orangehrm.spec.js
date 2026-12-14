import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
});

test('Verify login with valid credentials', async ({ page }) => {
  await page.getByPlaceholder('Username').fill('Admin');

  await page.getByPlaceholder('Password').fill('admin123');

  await page.getByRole('button', { name: 'Login'}).click();

  await expect(page).toHaveURL(/dashboard/);

  await expect(page.getByRole('heading', { name: 'Dashboard'})).toBeVisible();
});

test('Verify login with invalid username', async ({ page}) => {

  await page.getByPlaceholder('Username').fill('User');

  await page.getByPlaceholder('Password').fill('admin123');

  await page.getByRole('button', { name: 'Login'}).click();

  await expect(page.getByText('Invalid Credentials')).toBeVisible();

  
});

test('Verify login with invalid password', async ({ page }) => {


  await page.getByPlaceholder('Username').fill('Admin');

  await page.getByPlaceholder('Password').fill('wrong123');

  await page.getByRole('button', {name: 'Login'}).click();

  await expect(page.getByText('Invalid credentials')).toBeVisible();
});


test('Verify login with both invalid username and password', async ({ page }) => {
  await page.getByPlaceholder('Username').fill('User');
  await page.getByPlaceholder('Password').fill('wrong123');
  await page.getByRole('button', { name: 'Login'}).click();
  await expect(page.getByText('Invalid credentials')).toBeVisible();
});

test('Verify login with both username and password field empty', async ({ page }) => {
  await page.getByRole('button', {name: 'Login'}).click();
  await expect(page.getByText('Required').first()).toBeVisible();
  await expect(page.getByText('Required').nth(1)).toBeVisible();
});

test('Verify login with username empty', async ({ page }) => {
  await page.getByPlaceholder('Password').fill('admin123');
  await page.getByRole('button', {name: 'Login'}).click();
  await expect(page.getByText('Required').first()).toBeVisible();
});

test.only('Verify login with password empty', async ({ page }) => {
  await page.getByPlaceholder('Username').fill('Admin');
  await page.getByRole('button',{ name: 'Login'}).click();
  await expect(page.getByText('Required')).toBeVisible();
});