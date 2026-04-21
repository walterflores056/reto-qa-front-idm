import { Given, When, Then } from '@cucumber/cucumber'
import { expect } from '@playwright/test'
import { CustomWorld } from '../support/world'
import { LoginPage } from '../pages/LoginPage'
import { InventoryPage } from '../pages/InventoryPage'
import {
  INVALID_CREDENTIALS_MESSAGE,
  LOCKED_OUT_MESSAGE
} from '../utils/constants'

Given('el usuario navega a la página de login', async function (this: CustomWorld) {
  const loginPage = new LoginPage(this.page)
  await loginPage.navigate()
})

When(
  'inicia sesión con usuario {string} y contraseña {string}',
  async function (this: CustomWorld, username: string, password: string) {
    const loginPage = new LoginPage(this.page)
    await loginPage.login(username, password)
  }
)

Then('debe visualizar la página de productos', async function (this: CustomWorld) {
  const inventoryPage = new InventoryPage(this.page)
  const isVisible = await inventoryPage.isInventoryPageVisible()

  expect(isVisible).toBeTruthy()
})

Then(
  'debe visualizar un mensaje de error de credenciales inválidas',
  async function (this: CustomWorld) {
    const loginPage = new LoginPage(this.page)
    const errorMessage = await loginPage.getErrorMessage()

    expect(errorMessage).toContain(INVALID_CREDENTIALS_MESSAGE)
  }
)

Then(
  'debe visualizar un mensaje de usuario bloqueado',
  async function (this: CustomWorld) {
    const loginPage = new LoginPage(this.page)
    const errorMessage = await loginPage.getErrorMessage()

    expect(errorMessage).toContain(LOCKED_OUT_MESSAGE)
  }
)