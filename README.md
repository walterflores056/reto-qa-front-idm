# Reto Técnico QA Front - IDM

## Descripción

Proyecto de automatización web para la aplicación Sauce Demo utilizando Playwright, Cucumber y TypeScript.

El objetivo es validar el flujo de autenticación, carrito de compras y checkout aplicando buenas prácticas de automatización y el patrón de diseño Page Object Model.

---

## Tecnologías Utilizadas

* Playwright
* Cucumber
* TypeScript
* Node.js
* Page Object Model (POM)

---

## Arquitectura del Proyecto

El framework está construido bajo el patrón de diseño Page Object Model (POM), separando responsabilidades para facilitar mantenimiento, escalabilidad y reutilización.

* features: contiene los escenarios en Gherkin.
* step-definitions: conecta los escenarios con la lógica automatizada.
* pages: contiene las acciones de cada pantalla.
* locators: centraliza todos los selectores.
* support: contiene hooks, world y datos de prueba.
* utils: contiene constantes y funciones reutilizables.
* types: define interfaces y tipados personalizados.

---

## Estructura del Proyecto

```text
reto-qa-front
│── .github
│── allure-report
│── reports
│── src
│   │── features
│   │   │── HappyPath.feature
│   │   └── UnhappyPath.feature
│   │
│   │── step-definitions
│   │   │── loginSteps.ts
│   │   └── purchaseSteps.ts
│   │
│   │── pages
│   │   │── LoginPage.ts
│   │   │── InventoryPage.ts
│   │   │── CartPage.ts
│   │   └── CheckoutPage.ts
│   │
│   │── locators
│   │   │── loginLocators.ts
│   │   │── inventoryLocators.ts
│   │   │── cartLocators.ts
│   │   └── checkoutLocators.ts
│   │
│   │── support
│   │   │── hooks.ts
│   │   │── world.ts
│   │   └── test-data.ts
│   │
│   │── utils
│   │   │── constants.ts
│   │   │── helper.ts
│   │   └── reporter.ts
│   │
│   └── types
│       └── customWorld.ts
│
│── .gitignore
│── cucumber.js
│── package-lock.json
│── package.json
│── playwright.config.ts
│── README.md
└── tsconfig.json
```

---

## Casos Automatizados

## Happy Path
Login exitoso con usuarios válidos
Agregar productos al carrito y validar productos en carrito
Completar checkout exitosamente

## Unhappy Path
Login con credenciales inválidas
Login con usuario bloqueado


---

## Usuarios de Prueba

Usuario estándar:
standard_user / secret_sauce

Usuario con problemas de UI:
problem_user / secret_sauce

Usuario con performance issues:
performance_glitch_user / secret_sauce

Usuario bloqueado:
locked_out_user / secret_sauce

---

## Configuración Inicial

1. Clonar repositorio
git clone <url-del-repositorio>
cd reto-qa-front
2. Instalar dependencias
npm install
3. Instalar navegadores de Playwright
npx playwright install
4. Ejecución de Pruebas

#Ejecutar toda la suite
npm test

#Ejecutar Happy Path
npm test -- --tags "@HappyPath"

#Ejecutar Unhappy Path
npm test -- --tags "@UnhappyPath"

#Ejecutar con reporte
npm run test:report


Reportes
Los reportes se generan en:

/reports

#Archivos generados:
cucumber-report.html
cucumber-report.json

#Abrir reporte manualmente:
start reports/cucumber-report.html

---

## Buenas Prácticas Implementadas

* Arquitectura Page Object Model (POM)
* Separación de responsabilidades por capas
* BDD con Cucumber (Given / When / Then)
* Organización por comportamiento (Happy / Unhappy Path)
* Centralización de locators
* Uso de DataTables y Scenario Outline
* Hooks globales (Before / After / BeforeAll / AfterAll)
* Código modular y escalable
* Reutilización de componentes
* Uso de buenas prácticas en automatización UI

---

## Autor

Walter Flores Monzon
