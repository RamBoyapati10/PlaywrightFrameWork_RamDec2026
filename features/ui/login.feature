@ui
Feature: Login

  @authentication @negative
  Scenario: Reject login with invalid credentials
    Given I navigate to the login page
    When I enter invalid credentials
    And I submit the login form
    Then I should see a login error message

  @authentication @positive
  Scenario: Login using supplied credentials when available
    Given I navigate to the login page
    When I login with supplied credentials if available
    Then I should be successfully logged in if credentials exist
