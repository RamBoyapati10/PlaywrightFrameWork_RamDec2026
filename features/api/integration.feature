@api @ui @e2e
Feature: UI and API integration

  @positive
  Scenario: Create API account, log in through UI, and clean up
    Given I have a unique synthetic account
    When I create it through the API
    And I open the login page
    And I login with the temporary account
    Then I should be successfully logged in with the temporary account
    When I delete the temporary account
    Then the account deletion should succeed

  @positive
  Scenario: Compare API products with the UI product listing
    When I request all products
    Then the products response should contain product data
    When I navigate to the products page
    Then product cards should be visible
