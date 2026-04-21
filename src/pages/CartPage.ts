import { Page } from '@playwright/test'
import { CartLocators } from '../locators/cartLocators'

export class CartPage {
  constructor(private page: Page) {}

    async isProductVisible(productName: string) {
    const productLocator = this.page
      .locator('.cart_item')
      .locator('.inventory_item_name')
      .filter({ hasText: productName })

    return await productLocator.first().isVisible()
  }

    async clickCheckout() {
    await this.page.click(CartLocators.checkoutButton)
  }
}