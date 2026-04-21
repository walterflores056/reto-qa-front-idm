@purchase
Feature: Proceso de compra en Sauce Demo

  Background:
    Given el usuario navega a la página de login
    When inicia sesión con usuario "standard_user" y contraseña "secret_sauce"
    Then debe visualizar la página de productos

  Scenario: Agregar producto al carrito
    When agrega el producto Sauce Labs Backpack al carrito
    And navega al carrito de compras
    Then debe visualizar el producto Sauce Labs Backpack en el carrito

  Scenario: Completar compra exitosamente
    When agrega el producto Sauce Labs Backpack al carrito
    And navega al carrito de compras
    And inicia el proceso de checkout
    And completa los datos de compra
    Then debe visualizar el mensaje de confirmación de compra