import { test, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';
import { AddCustomerPage } from '../../../src/pages/manager/AddCustomerPage';
import { BankManagerMainPage } from '../../../src/pages/manager/BankManagerMainPage';
import { CustomersListPage } from '../../../src/pages/manager/CustomersListPage';

test('Assert manager can add new customer', async ({ page }) => {
  const firstName = faker.person.firstName();
  const lastName = faker.person.lastName();
  const postCode = faker.location.zipCode();

  const addCustomerPage = new AddCustomerPage(page);
  const managerPage = new BankManagerMainPage(page);
  const customersListPage = new CustomersListPage(page);

  await addCustomerPage.open();
  await addCustomerPage.addCustomer(firstName, lastName, postCode);
  await addCustomerPage.expectDialogMessageContains('Customer added successfully');

  await page.reload();
  await managerPage.clickCustomers();

  const lastRow = customersListPage.rows.last();
  const cells = lastRow.locator('td');

  await expect(cells.nth(0)).toHaveText(firstName);
  await expect(cells.nth(1)).toHaveText(lastName);
  await expect(cells.nth(2)).toHaveText(postCode);
  await expect(cells.nth(3)).toHaveText('');
});
