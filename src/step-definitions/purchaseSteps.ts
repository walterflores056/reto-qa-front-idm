import { When, Then } from '@cucumber/cucumber'
import { expect } from '@playwright/test'
import { CustomWorld } from '../support/world'
import { InventoryPage } from '../pages/InventoryPage'
import { CartPage } from '../pages/CartPage'
import { CheckoutPage } from '../pages/CheckoutPage'
import { checkoutData } from '../support/test-data'
import { SUCCESS_MESSAGE } from '../utils/constants'

When('agrega el producto Sauce Labs Backpack al carrito', async function (this: CustomWorld) {
  const inventoryPage = new InventoryPage(this.page)
  await inventoryPage.addBackpackToCart()
})

When('navega al carrito de compras', async function (this: CustomWorld) {
  const inventoryPage = new InventoryPage(this.page)
  await inventoryPage.openCart()
})

Then(
  'debe visualizar el producto Sauce Labs Backpack en el carrito',
  async function (this: CustomWorld) {
    const cartPage = new CartPage(this.page)
    const isVisible = await cartPage.isProductVisible('Sauce Labs Backpack')

    expect(isVisible).toBeTruthy()
  }
)

When('inicia el proceso de checkout', async function (this: CustomWorld) {
  const cartPage = new CartPage(this.page)
  await cartPage.clickCheckout()
})

When('completa los datos de compra', async function (this: CustomWorld) {
  const checkoutPage = new CheckoutPage(this.page)

  await checkoutPage.completeCheckout(
    checkoutData.firstName,
    checkoutData.lastName,
    checkoutData.postalCode
  )
})

Then(
  'debe visualizar el mensaje de confirmación de compra',
  async function (this: CustomWorld) {
    const checkoutPage = new CheckoutPage(this.page)
    const confirmationMessage = await checkoutPage.getConfirmationMessage()

    expect(confirmationMessage).toContain(SUCCESS_MESSAGE)
  }
)