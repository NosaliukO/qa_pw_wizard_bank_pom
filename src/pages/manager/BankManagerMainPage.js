import { expect } from '@playwright/test';

export class BankManagerMainPage {
  constructor(page) {
    this.page = page;
    this.addCustomerTab = page.getByRole('button', { name: 'Add Customer' });
    this.openAccountTab = page.getByRole('button', { name: 'Open Account' });
    this.customersTab = page.getByRole('button', { name: 'Customers' });
    this.homeButton = page.getByRole('button', { name: 'Home' });
  }

  async open() {
    await this.page.goto('/angularJs-protractor/BankingProject/#/manager');
  }

  async clickAddCustomer() {
    await this.addCustomerTab.click();
  }

  async clickOpenAccount() {
    await this.openAccountTab.click();
  }

  async clickCustomers() {
    await this.customersTab.click();
  }

  async goHome() {
    await this.homeButton.click();
  }

  async expectManagerTabsVisible() {
    await expect(this.addCustomerTab).toBeVisible();
    await expect(this.openAccountTab).toBeVisible();
    await expect(this.customersTab).toBeVisible();
  }
}
