# BDD: list accounts
Feature: List financial accounts
  As a finance user
  I want to list my accounts
  So that I can see balances

  Scenario: Empty database returns empty list
    When I request GET /v1/accounts
    Then the response status should be 200
    And the response body should contain key "items"
