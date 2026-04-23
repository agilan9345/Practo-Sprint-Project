Feature: Login Functionality

Scenario: Login with valid credintails
  Given user on login page
  When enter the login username and password
  And user click on login button
  Then user able to see the successfull login message

Scenario Outline: Login with invalid credentials
  Given user on login page
  When user enters "<username>" and "<password>"
  And user click on login button
  Then user should see error message "<errorMessage>"

Examples:
  | username | password     | errorMessage              |
  | student  | wrongpass    | Your password is invalid! |
  | wrongusr | Password123  | Your username is invalid! |
  |          | Password123  | Your username is invalid! |
  | student  |              | Your password is invalid! |
  |          |              | Your username is invalid! |