@ui
Feature: Contact Us

  @positive
  Scenario: Submit the contact form
    Given I open the contact page
    When I submit the contact form with synthetic details
    Then I should see contact submission success
