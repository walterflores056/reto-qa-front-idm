@login
Feature: Login en Sauce Demo

  Scenario Outline: Login exitoso con diferentes usuarios válidos
    Given el usuario navega a la página de login
    When inicia sesión con usuario "<username>" y contraseña "secret_sauce"
    Then debe visualizar la página de productos

    Examples:
      | username                |
      | standard_user           |
      | problem_user            |
      | performance_glitch_user |
      | error_user              |
      | visual_user             |

  Scenario: Login fallido con credenciales inválidas
    Given el usuario navega a la página de login
    When inicia sesión con usuario "invalid_user" y contraseña "invalid_password"
    Then debe visualizar un mensaje de error de credenciales inválidas

  Scenario: Login fallido con usuario bloqueado
    Given el usuario navega a la página de login
    When inicia sesión con usuario "locked_out_user" y contraseña "secret_sauce"
    Then debe visualizar un mensaje de usuario bloqueado