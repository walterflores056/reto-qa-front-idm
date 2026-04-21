import { Page } from '@playwright/test'
import { InventoryLocators } from '../locators/inventoryLocators'

export class InventoryPage {
  constructor(private page: Page) {}

  async isInventoryPageVisible() {
    return await this.page.isVisible(InventoryLocators.inventoryContainer)
  }

  async addProductToCart(productName: string) {
    const productId = productName
      .toLowerCase()
      .replace(/\s+/g, '-')

    await this.page.click(`#add-to-cart-${productId}`)
  }

  async openCart() {
    await this.page.click(InventoryLocators.shoppingCartLink)
  }

  async getCartBadgeCount() {
    return await this.page.textContent(InventoryLocators.shoppingCartBadge)
  }
}