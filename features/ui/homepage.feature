@ui @smoke
Feature: Home page

  Scenario: Verify home page navigation and content
    Given I navigate to the application
    Then the home page should be loaded
    And the navigation menu should include Products, Cart and Signup, Login

  @regression
  Scenario: Navigate to test cases
    Given I navigate to the application
    When I open the test cases page
    Then the test cases page should be visible

  @regression
  Scenario: Subscribe from the home page
    Given I navigate to the application
    When I subscribe with a valid synthetic email
    Then I should see the subscription success message
