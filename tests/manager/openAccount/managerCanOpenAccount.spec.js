import { test, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';
import { AddCustomerPage } from '../../../src/pages/manager/AddCustomerPage';
import { BankManagerMainPage } from '../../../src/pages/manager/BankManagerMainPage';
import { OpenAccountPage } from '../../../src/pages/manager/OpenAccountPage';
import { CustomersListPage } from '../../../src/pages/manager/CustomersListPage';

test.describe('Open account', () => {
  let firstName;
  let lastName;
  let postCode;

  test.beforeEach(async ({ page }) => {
    firstName = faker.person.firstName();
    lastName = faker.person.lastName();
    postCode = faker.location.zipCode();

    const addCustomerPage = new AddCustomerPage(page);

    await addCustomerPage.open();
    await addCustomerPage.addCustomer(firstName, lastName, postCode);
    await addCustomerPage.expectDialogMessageContains('Customer added successfully');
    await page.reload();
  });

  test('Assert manager can open account for customer', async ({ page }) => {
    const managerPage = new BankManagerMainPage(page);
    const openAccountPage = new OpenAccountPage(page);
    const customersListPage = new CustomersListPage(page);
    const fullName = `${firstName} ${lastName}`;

    await managerPage.clickOpenAccount();
    await openAccountPage.openAccount(fullName, 'Dollar');
    await openAccountPage.expectDialogMessageContains('Account created successfully');

    await page.reload();
    await managerPage.clickCustomers();

    const lastRow = customersListPage.rows.last();
    await expect(lastRow).toContainText(firstName);
    await expect(lastRow).toContainText(lastName);
    await expect(lastRow.locator('td').nth(3)).not.toBeEmpty();
  });
});
