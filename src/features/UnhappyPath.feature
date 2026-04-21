@UnhappyPath
Feature: Login fallido en Sauce Demo

  Background:
    Given el usuario navega a la página de login


  Scenario Outline: Login fallido por credenciales inválidas
    When inicia sesión con usuario "<username>" y contraseña "<password>"
    Then debe visualizar un mensaje de error de credenciales inválidas

    Examples:
      | username       | password         |
      | invalid_user   | invalid_password |


  Scenario Outline: Login fallido por usuario bloqueado
    When inicia sesión con usuario "<username>" y contraseña "<password>"
    Then debe visualizar un mensaje de usuario bloqueado

    Examples:
      | username          | password       |
      | locked_out_user   | secret_sauce   |