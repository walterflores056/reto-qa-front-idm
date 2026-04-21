import { Page } from '@playwright/test'
import { CartLocators } from '../locators/cartLocators'

export class CartPage {
  constructor(private page: Page) {}

  async isProductVisible(productName: string) {
    return await this.page.locator(`text=${productName}`).isVisible()
  }

  async clickCheckout() {
    await this.page.click(CartLocators.checkoutButton)
  }
}