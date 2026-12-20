@ui
Feature: Scroll functionality

  @positive
  Scenario: Scroll to bottom and top
    Given I navigate to the application
    When I scroll to the bottom
    Then the scroll position should be below the top
    When I scroll to the top
    Then the home page should remain visible
