DUODOT — My Individual Contribution

JavaScript Development | Member 3 — Salvation Chintalu

---

1. About the Project

DUODOT is a frontend-based advertising campaign management workspace designed to demonstrate how users can organise campaign information, explore sample analytics, and interact with browser-based tools through a single interface.

The project brings together different sections, including campaign management, analytics, an assistant interface, dashboard interactions, and user settings.

The main objective was to understand how a website can move beyond static HTML and CSS by introducing JavaScript functionality and user interaction.

This document focuses specifically on my individual contribution to the DUODOT project.

2. My Role in the Team

Name: Salvation Chintalu
Project: DUODOT
Team Role: Member 3
Primary Responsibility: Frontend JavaScript Development

My responsibility was to develop the JavaScript functionality that makes different parts of the DUODOT interface interactive.

While HTML provides the structure and CSS handles the visual presentation, my contribution focused on implementing browser-side logic, handling user actions, processing form inputs, updating webpage content dynamically, and maintaining demonstration data using browser storage.

Team Contribution

Team Member| Responsibility
Biswajit| HTML structure and webpage sections
Rahul| CSS styling and visual presentation
Salvation| JavaScript functionality and interactions

3. My Major Contributions

3.1 Campaign Management System

One of my main contributions was implementing the campaign management functionality.

The purpose of this feature is to allow users to enter campaign information and manage campaign records through the interface.

What I implemented:

- Read campaign details entered through the campaign form.
- Retrieved values from different input fields.
- Validated required fields before accepting campaign information.
- Checked whether the entered budget was valid.
- Created JavaScript objects to represent individual campaigns.
- Stored campaign records using browser "localStorage".
- Retrieved previously saved campaign records.
- Displayed campaign information dynamically.
- Implemented search functionality to find campaigns by name or platform.
- Added a delete option to remove unwanted campaign records.

How it works:

1. The user enters campaign information.
2. JavaScript reads the entered values.
3. Validation checks whether the required information is available and the budget is valid.
4. A campaign object is created.
5. The object is stored in browser storage.
6. The campaign list is updated to display the saved information.

This helped me understand how JavaScript objects, arrays, functions, and browser storage can work together to create an interactive feature.

3.2 Analytics Dashboard

I also contributed to the analytics demonstration.

The purpose of this section is to visually represent sample campaign click data through dynamically generated chart bars.

What I implemented:

- Created an array containing sample weekly click values.
- Used "forEach()" to process each data entry.
- Dynamically generated chart-bar elements using JavaScript.
- Displayed corresponding day labels.
- Adjusted the height of each bar according to its sample value.
- Used "reduce()" to calculate the total number of sample clicks.
- Updated the analytics summary dynamically.

Technical approach:

Instead of manually creating every chart bar in HTML, JavaScript processes the sample data and generates the required elements.

This makes the demonstration easier to update when the sample values change.

Important: The analytics dashboard uses demonstration data. It does not retrieve live advertising performance from Google Ads, Meta Ads, or other advertising platforms.

3.3 DUODOT Assistant Interface

Another contribution was implementing the JavaScript behaviour of the DUODOT assistant demonstration.

The objective was to create a simple conversational interface where users can enter messages and receive prepared responses.

What I implemented:

- Retrieved the message entered by the user.
- Added functionality to the send button.
- Created a function to display messages inside the chat area.
- Displayed user messages and assistant responses separately.
- Used keyword matching through "includes()" to identify specific words.
- Selected predefined responses based on the entered message.
- Added a welcome message.
- Used "setTimeout()" to introduce a short response delay.
- Enabled message submission through the Enter key.

How it works:

When a user enters a message, JavaScript reads the input and checks for particular keywords.

Based on the detected keyword, the program selects an appropriate predefined response and displays it in the conversation area.

This implementation helped me understand event handling, conditional statements, string methods, functions, and dynamic HTML element creation.

Important: This assistant is a rule-based demonstration. It is not connected to a live AI model, external API, or backend service.

3.4 Dashboard and Navigation Functionality

I implemented several smaller JavaScript interactions to improve the overall website experience.

These include:

- Identifying the current webpage.
- Highlighting the corresponding active navigation link.
- Displaying a saved username in the dashboard when available.
- Implementing demonstration logout behaviour.
- Clearing temporary login information from "sessionStorage".
- Adding FAQ expand-and-collapse functionality.

These interactions help make the website easier to navigate and demonstrate how JavaScript can respond to different user actions.

3.5 User Settings and Preferences

I also worked on the settings functionality.

The objective was to allow users to manage certain interface preferences within the browser.

What I implemented:

- Loaded previously saved theme preferences.
- Implemented dark mode through CSS class toggling.
- Saved the selected theme using "localStorage".
- Retrieved saved profile information.
- Allowed users to update their profile name.
- Added basic validation to prevent saving an empty profile name.

This introduced me to the concept of persistent browser storage and how user preferences can be maintained between browser visits.

---

4. JavaScript Concepts Applied

During the development of DUODOT, I applied several fundamental JavaScript concepts.

JAVASCRIPT CONCEPT               APPLICATION IN DUODOT

"const" and "let"                Declaring variables
Variables and data types         Managing different values
Arrays                           Storing campaign and analytics data
Objects                          Representing individual campaigns
Functions                        Organising reusable functionality
"if-else"                        Implementing conditions and validation
"addEventListener()"             Handling user interactions
"getElementById()"               Selecting webpage elements
"querySelectorAll()"             Selecting multiple elements
"createElement()"                Creating dynamic HTML elements
"append()"                       Adding elements to the webpage
"textContent"                    Updating displayed text
"forEach()"                      Processing analytics data
"filter()"                       Searching campaign records
"reduce()"                       Calculating total sample clicks
"includes()"                     Checking message keywords
"trim()"                         Removing unnecessary spaces
"Number()"                       Converting budget input into a number
"JSON.stringify()"               Preparing data for browser storage
"JSON.parse()"                   Retrieving stored JSON data
"localStorage"                   Saving campaigns and preferences
"sessionStorage"                 Maintaining temporary demo login state
"preventDefault()"               Controlling default form submission
"setTimeout()"                   Delaying assistant demonstration responses
"classList.toggle()"             Switching interface styles and states

5. Technologies Used

- HTML5: Provides the structure and content of the website.
- CSS3: Handles layout, styling, colours, and visual presentation.
- JavaScript: Implements functionality, browser interactions, validation, and dynamic updates.
- Web Browser: Runs the frontend application.
- Browser Storage: Maintains demonstration data using localStorage and sessionStorage.

6. Understanding the Application Flow

The JavaScript functionality follows a simple interaction process:

1. User Interaction: The user clicks a button, enters information, or submits a form.
2. Event Handling: JavaScript detects the action through event listeners.
3. Data Processing: The entered information is retrieved and processed.
4. Validation: Conditions are checked before performing the required operation.
5. Execution: JavaScript performs the corresponding functionality.
6. Interface Update: The webpage is dynamically updated to reflect the result.
7. Data Storage: Where required, information is saved in browser storage.

This approach helped me understand how frontend applications respond to user input and manage information.

7. Project Limitations

DUODOT, in its current implementation, is a frontend demonstration.

The following limitations are important to understand:

- There is no backend server.
- There is no central database.
- Campaign information is stored locally in the browser.
- Saved information is not automatically synchronised across devices.
- Analytics values are sample demonstration data.
- The assistant uses predefined keyword-based responses.
- There is no live connection to Google Ads, Meta Ads, or other advertising services.
- The demonstration does not publish or activate real advertising campaigns.
- The login/session functionality is not production-grade authentication.

These limitations define the current scope of the implementation and should not be confused with features of a fully deployed advertising management platform.

8. Challenges and Learning Experience

Working on DUODOT gave me an opportunity to understand how JavaScript connects different parts of a webpage.

Some important areas I worked with were:

- Understanding how to select and manipulate HTML elements.
- Connecting JavaScript functions with buttons and forms.
- Reading and validating user input.
- Working with arrays and objects to manage information.
- Generating HTML elements dynamically.
- Understanding how browser storage works.
- Implementing search and delete functionality.
- Managing different interface states.
- Understanding the relationship between HTML, CSS, and JavaScript.

One important learning experience was understanding that a webpage does not need to remain static. JavaScript allows it to respond to user actions, process information, and update its content dynamically.

9. Key Learning Outcomes

Through my contribution to DUODOT, I strengthened my understanding of:

1. DOM manipulation and dynamic webpage updates.
2. JavaScript event handling.
3. Form handling and input validation.
4. Arrays, objects, and functions.
5. Array methods such as "forEach()", "filter()", and "reduce()".
6. Browser storage using "localStorage" and "sessionStorage".
7. Conditional programming and problem-solving.
8. Building interactive frontend features.
9. Connecting JavaScript logic with existing HTML and CSS structures.
10. Working as part of a team with separate development responsibilities.

10. My Contribution — Summary

My contribution to DUODOT was primarily focused on implementing the JavaScript functionality of the frontend application.

I worked on campaign creation and management, sample analytics generation, the rule-based assistant demonstration, dashboard interactions, navigation behaviour, and user settings.

This experience helped me move beyond writing static webpages and understand how JavaScript can introduce functionality, logic, and interaction into a web application.

It also strengthened my confidence in working with frontend development concepts and collaborating within a team-based project.

---

Author Information

Name: Salvation Chintalu
Role: Member 3 — JavaScript Developer
Project: DUODOT
Contribution Area: Frontend Functionality and Browser-Side Interactions
Technologies: HTML, CSS, JavaScript

---

This document describes my individual contribution to the DUODOT project and the functionality implemented in its current frontend demonstration.