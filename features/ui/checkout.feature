@ui @e2e
Feature: Checkout

  @positive
  Scenario: Checkout state requires authentication or registration
    Given I navigate to the application
    And I navigate to a product
    When I add the first product to the cart
    And I open the cart
    And I proceed to checkout
    Then checkout should show login or address state
