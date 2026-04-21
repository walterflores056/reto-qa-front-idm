@HappyPath
Feature: Proceso de compra en Sauce Demo

  Background:
    Given el usuario navega a la página de login


  Scenario Outline: Login exitoso con usuarios válidos
    When inicia sesión con usuario "<username>" y contraseña "<password>"
    Then debe visualizar la página de productos

    Examples:
      | username                | password        |
      | standard_user           | secret_sauce    |
      | problem_user            | secret_sauce    |
      | performance_glitch_user | secret_sauce    |
      | error_user              | secret_sauce    |
      | visual_user             | secret_sauce    |


  Scenario Outline: Agregar múltiples productos al carrito
    When inicia sesión con usuario "<username>" y contraseña "<password>"
    And agrega los siguientes productos al carrito
      | productName                      |
      | Sauce Labs Backpack              |
      | Sauce Labs Bike Light            |
      | Sauce Labs Bolt T-Shirt         |
    And navega al carrito de compras
    Then debe visualizar los siguientes productos en el carrito
      | productName                      |
      | Sauce Labs Backpack              |
      | Sauce Labs Bike Light            |
      | Sauce Labs Bolt T-Shirt         |

    Examples:
      | username        | password     |
      | standard_user   | secret_sauce |


  Scenario Outline: Completar compra exitosamente
    When inicia sesión con usuario "<username>" y contraseña "<password>"
    And agrega los siguientes productos al carrito
      | productName                      |
      | Sauce Labs Backpack              |
      | Sauce Labs Bike Light            |
      | Sauce Labs Bolt T-Shirt         |
    And navega al carrito de compras
    And inicia el proceso de checkout
    And completa los datos de compra
    Then debe visualizar el mensaje de confirmación de compra

    Examples:
      | username        | password     |
      | standard_user   | secret_sauce |