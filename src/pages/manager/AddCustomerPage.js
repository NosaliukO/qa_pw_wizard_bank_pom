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
      const message = dialog.message();
      await dialog.accept();
      expect(message).toContain(text);
    });
  }
}
