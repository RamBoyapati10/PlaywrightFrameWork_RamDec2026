@ui
Feature: Newsletter subscription

  @positive
  Scenario: Subscribe on the cart page
    Given I open the cart page
    When I subscribe from the footer with a synthetic email
    Then I should see the subscription success message
