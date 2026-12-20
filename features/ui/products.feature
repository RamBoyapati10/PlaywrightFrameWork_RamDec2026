@ui
Feature: Products

  @smoke
  Scenario: View product listing and details
    Given I navigate to the products page
    Then product cards should be visible
    When I view the first product
    Then product details should be visible
