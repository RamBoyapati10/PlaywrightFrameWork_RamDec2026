@api
Feature: Products API

  @smoke @positive
  Scenario: Get all products
    When I request all products
    Then the products response should contain product data

  @negative
  Scenario: POST products list is rejected by the application
    When I send POST to products list
    Then the API application response code should indicate method not allowed
