@api @authentication
Feature: User account API

  @positive
  Scenario: Create, read, update, and delete a temporary account
    Given I have a unique synthetic account
    When I create it through the API
    Then the account creation response should succeed
    When I read and update the temporary account
    Then the account update should succeed
    When I delete the temporary account
    Then the account deletion should succeed
