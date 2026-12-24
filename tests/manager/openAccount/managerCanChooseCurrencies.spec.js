import { test, expect } from '@playwright/test';
import { OpenAccountPage } from '../../../src/pages/manager/OpenAccountPage';

test('Assert manager can choose currencies for account', async ({ page }) => {
  const openAccountPage = new OpenAccountPage(page);

  await openAccountPage.open();

  await openAccountPage.currencySelect.selectOption('Dollar');
  await expect(openAccountPage.currencySelect).toHaveValue('Dollar');

  await openAccountPage.currencySelect.selectOption('Pound');
  await expect(openAccountPage.currencySelect).toHaveValue('Pound');

  await openAccountPage.currencySelect.selectOption('Rupee');
  await expect(openAccountPage.currencySelect).toHaveValue('Rupee');
});
