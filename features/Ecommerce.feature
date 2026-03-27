Feature: Ecommerce vaidations

  Scenario: placing an order
  Given a login to Ecommerce application with "username" and "password" 
    When Add "Zara coat 3" to cart
    And Proceed to checkout and submit order
    Then Verify order is placed successfully
   