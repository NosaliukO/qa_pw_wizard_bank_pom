import { expect } from '@playwright/test';

export class CustomersListPage {
  constructor(page) {
    this.page = page;
    this.searchInput = page.locator('input[ng-model="searchCustomer"]');
    this.rows = page.locator('table tbody tr');
  }

  async open() {
    await this.page.goto('/angularJs-protractor/BankingProject/#/manager/list');
  }

  async searchCustomer(query) {
    await this.searchInput.fill(query);
  }

  rowByCustomerName(fullName) {
    return this.rows.filter({ hasText: fullName });
  }

  async deleteCustomer(fullName) {
    const row = this.rowByCustomerName(fullName).first();
    await row.getByRole('button', { name: 'Delete' }).click();
  }

  async expectCustomerVisible(fullName) {
    await expect(this.rowByCustomerName(fullName).first()).toBeVisible();
  }

  async expectCustomerNotVisible(fullName) {
    await expect(this.rowByCustomerName(fullName)).toHaveCount(0);
  }
}
