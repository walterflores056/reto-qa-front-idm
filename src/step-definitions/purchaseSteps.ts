import { When, Then } from '@cucumber/cucumber'
import { expect } from '@playwright/test'
import { CustomWorld } from '../support/world'
import { InventoryPage } from '../pages/InventoryPage'
import { CartPage } from '../pages/CartPage'
import { CheckoutPage } from '../pages/CheckoutPage'
import { checkoutData } from '../support/test-data'
import { SUCCESS_MESSAGE } from '../utils/constants'
import { DataTable } from '@cucumber/cucumber'

When(
  'agrega los siguientes productos al carrito',
  async function (this: CustomWorld, dataTable: DataTable) {
    const inventoryPage = new InventoryPage(this.page)

    const products = dataTable.raw().slice(1).map(row => row[0])

    for (const product of products) {
      await inventoryPage.addProductToCart(product)
    }
  }
)

When('navega al carrito de compras', async function (this: CustomWorld) {
  const inventoryPage = new InventoryPage(this.page)
  await inventoryPage.openCart()
})

Then(
  'debe visualizar los siguientes productos en el carrito',
  async function (this: CustomWorld, dataTable: DataTable) {
    const cartPage = new CartPage(this.page)

    const products = dataTable.raw().slice(1).map(row => row[0])

    for (const product of products) {
      const isVisible = await cartPage.isProductVisible(product)
      expect(isVisible).toBeTruthy()
    }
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