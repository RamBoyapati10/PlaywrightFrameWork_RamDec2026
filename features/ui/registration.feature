@ui @authentication
Feature: Customer registration

  @positive
  Scenario: Register a synthetic customer
    Given I navigate to the login page
    When I register a unique synthetic customer
    Then I should see account created

  @negative
  Scenario: Reject an existing email
    Given I navigate to the login page
    When I try to register using an existing email
    Then I should see an existing email error
