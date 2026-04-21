import { BeforeAll, AfterAll, Before, After, setDefaultTimeout  } from '@cucumber/cucumber'
import { chromium } from '@playwright/test'
import { CustomWorld } from './world'

setDefaultTimeout(60000)

BeforeAll(async function () {
  console.log('Inicio de ejecución de la suite de pruebas')
})

AfterAll(async function () {
  console.log('Fin de ejecución de la suite de pruebas')
})

Before(async function (this: CustomWorld) {
  this.browser = await chromium.launch({
    headless: false
  })

  this.context = await this.browser.newContext()

  this.page = await this.context.newPage()
})

After(async function (this: CustomWorld) {
  await this.page.close()
  await this.context.close()
  await this.browser.close()
})