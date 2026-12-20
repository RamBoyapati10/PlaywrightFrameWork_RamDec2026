@api @authentication
Feature: Authentication API

  @negative
  Scenario: Reject login without email
    When I verify login without email
    Then the login API should report a missing email

  @negative
  Scenario: Reject invalid credentials
    When I verify login with invalid credentials
    Then the login API should report invalid credentials

  @negative
  Scenario: DELETE verify login is rejected
    When I send DELETE to verify login
    Then the API application response code should indicate method not allowed
