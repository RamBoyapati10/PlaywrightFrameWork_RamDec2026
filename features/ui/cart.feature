@ui
Feature: Shopping cart

  @smoke @positive
  Scenario: Add a product and verify the cart
    Given I navigate to the products page
    When I add the first product to the cart
    And I continue shopping
    And I open the cart
    Then the cart should contain at least one item

  @regression
  Scenario: Remove a product from the cart
    Given I navigate to the products page
    When I add the first product to the cart
    And I open the cart
    And I remove the first cart item
    Then the cart state should be updated
