@ui
Feature: Product search

  @positive
  Scenario Outline: Search for a product keyword
    Given I navigate to the products page
    When I search for "<keyword>"
    Then search results should match at least "<minimum>"

    Examples:
      | keyword | minimum |
      | top     | 1       |
      | dress   | 1       |

  @negative
  Scenario: Search for a nonexistent product
    Given I navigate to the products page
    When I search for "nonexistent-product-xyz"
    Then no search products should be shown
