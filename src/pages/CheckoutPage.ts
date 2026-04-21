import { Page } from '@playwright/test'
import { CheckoutLocators } from '../locators/checkoutLocators'

export class CheckoutPage {
  constructor(private page: Page) {}

  async completeCheckout(firstName: string, lastName: string, postalCode: string) {
    await this.page.fill(CheckoutLocators.firstNameInput, firstName)
    await this.page.fill(CheckoutLocators.lastNameInput, lastName)
    await this.page.fill(CheckoutLocators.postalCodeInput, postalCode)
    await this.page.click(CheckoutLocators.continueButton)
    await this.page.click(CheckoutLocators.finishButton)
  }

  async getConfirmationMessage() {
    return await this.page.textContent(CheckoutLocators.confirmationMessage)
  }
}