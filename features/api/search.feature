@api
Feature: Product search API

  @positive
  Scenario Outline: Search products through API
    When I search products by "<keyword>"
    Then the API should return matching products or an empty result

    Examples:
      | keyword |
      | top     |
      | dress   |

  @negative
  Scenario: Search without required parameter
    When I search products without a parameter
    Then the search API should report a missing parameter
