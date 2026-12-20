@api
Feature: Brands API

  @smoke @positive
  Scenario: Get all brands
    When I request all brands
    Then the brands response should contain brand data

  @negative
  Scenario: PUT brands list is rejected by the application
    When I send PUT to brands list
    Then the API application response code should indicate method not allowed
