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
```[cite: 19]

### 2. `src/pages/manager/CustomersListPage.js`
```javascript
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
```[cite: 20]

### 3. `src/pages/manager/OpenAccountPage.js`
```javascript
import { expect } from '@playwright/test';

export class OpenAccountPage {
  constructor(page) {
    this.page = page;
    this.customerSelect = page.locator('#userSelect');
    this.currencySelect = page.locator('#currency');
    this.processButton = page.getByRole('button', { name: 'Process' });
  }

  async open() {
    await this.page.goto(
      '/angularJs-protractor/BankingProject/#/manager/openAccount',
    );
  }

  async openAccount(customerName, currency) {
    await this.customerSelect.selectOption({ label: customerName });
    await this.currencySelect.selectOption(currency);
    await this.processButton.click();
  }

  async expectDialogMessageContains(text) {
    this.page.once('dialog', async (dialog) => {
      expect(dialog.message()).toContain(text);
      await dialog.accept();
    });
  }
}
```[cite: 21]

---

### Як закомітити прямо в браузері (у гілці `e2e_testing`)
1. Відкрий кожен із цих трьох файлів у `src/pages/manager/` → натисни іконку олівця (**Edit this file**) → встав код → **Commit changes...** у гілку `e2e_testing`[cite: 19, 20, 21].
2. Далі відкрий файли тестів із `tests/manager/` (по підпапках `addCustomer`, `bankManagerLogin`, `deleteCustomer`, `openAccount`, `searchCustomer`) і скинь їхній вміст або скріни — підготую готові `.spec.js` під ці Page Objects.
