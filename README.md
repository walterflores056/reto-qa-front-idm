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
│   │   │── login.feature
│   │   └── purchase.feature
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

### Login

* Login exitoso con credenciales válidas
* Login fallido con credenciales inválidas
* Login fallido con usuario bloqueado

### Purchase

* Agregar producto al carrito
* Visualizar producto agregado en el carrito
* Completar checkout exitosamente

---

## Usuarios de Prueba

```text
Usuario estándar:
standard_user / secret_sauce

Usuario bloqueado:
locked_out_user / secret_sauce
```

---

## Configuración Inicial

### 1. Clonar repositorio

```bash
git clone <url-del-repositorio>
```

### 2. Ingresar al proyecto

```bash
cd reto-qa-front
```

### 3. Instalar dependencias

```bash
npm install
```

### 4. Instalar navegadores de Playwright

```bash
npx playwright install
```

---

## Ejecución de Pruebas

### Ejecutar todos los escenarios

```bash
npm test
```

### Ejecutar únicamente login

```bash
npm test -- --tags "@login"
```

### Ejecutar únicamente purchase

```bash
npm test -- --tags "@purchase"
```

### Ejecutar pruebas y abrir reporte

```bash
npm run test:report
```

---

## Reportes

Los reportes se generan automáticamente dentro de la carpeta:

```text
reports
```

Archivos generados:

```text
cucumber-report.html
cucumber-report.json
```

Para abrir el reporte manualmente:

```bash
start reports\cucumber-report.html
```

---

## Buenas Prácticas Implementadas

* Uso de Page Object Model
* Separación de locators y lógica
* Reutilización de datos de prueba
* Uso de constantes globales
* Hooks Before, After, BeforeAll y AfterAll
* Generación de reportes HTML y JSON
* Código modular y escalable
* Escenarios organizados por funcionalidad

---

## Autor

Walter Flores Monzon
