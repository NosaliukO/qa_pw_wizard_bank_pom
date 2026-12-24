import { test } from '@playwright/test';
import { faker } from '@faker-js/faker';
import { AddCustomerPage } from '../../../src/pages/manager/AddCustomerPage';
import { BankManagerMainPage } from '../../../src/pages/manager/BankManagerMainPage';
import { CustomersListPage } from '../../../src/pages/manager/CustomersListPage';

test.describe('Delete customer', () => {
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

  test('Assert manager can delete customer', async ({ page }) => {
    const managerPage = new BankManagerMainPage(page);
    const customersListPage = new CustomersListPage(page);
    const fullName = `${firstName} ${lastName}`;

    await managerPage.clickCustomers();
    await customersListPage.expectCustomerVisible(fullName);
    await customersListPage.deleteCustomer(fullName);
    await customersListPage.expectCustomerNotVisible(fullName);

    await page.reload();
    await customersListPage.expectCustomerNotVisible(fullName);
  });
});
