@ui @authentication
Feature: Logout

  @negative
  Scenario: Logout navigation is available to an authenticated supplied account
    Given I navigate to the login page
    When I login with supplied credentials if available
    And I logout if successfully authenticated
    Then the logout result should be verified if credentials exist
