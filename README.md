# SprintTask – Final Project

## Project Description

SprintTask is a web-based task management application designed to help users organize daily responsibilities, track progress, and improve productivity. The application uses JavaScript, HTML, CSS, and browser localStorage.

## Application Features

- Create new tasks.
- Edit existing tasks.
- Delete tasks.
- Mark tasks as completed or active.
- Filter tasks by completion status.
- Track task completion progress.
- Save tasks automatically using localStorage.
- Validate user input and display error messages.

## Local Setup Instructions

Requirements: Node.js 22, npm, and Git.

Clone the repository:

`git clone https://github.com/baileyfaircloth-ctrl/SprintTask-MVP-1.git`

Open the project directory:

`cd SprintTask-MVP-1`

Install dependencies:

`npm install`

Start the application:

`npm run dev`

Open the local URL displayed in the terminal.

## Application Architecture

| File | Responsibility |
|---|---|
| index.html | Application entry point |
| main.js | Application initialization |
| task.js | Task model and factory |
| taskService.js | Business logic and storage |
| taskController.js | User interactions |
| taskView.js | Task rendering |
| style.css | Application styling |
| task.test.js | Automated testing |
| vercel.json | Deployment configuration |

## Design Patterns

### Model-View-Controller (MVC)

The MVC pattern separates data, presentation, and application control. The model defines task objects, the view displays tasks, and the controller manages user interactions. This pattern was selected to improve maintainability, organization, and testing.

### Factory Pattern

The Factory Pattern is implemented through the createTask function in task.js. This function creates consistent task objects containing an ID, validated title, completion status, and creation timestamp. This pattern reduces duplicate code and ensures consistent object creation.

## Testing

The project includes 22 automated test cases covering:

- Unit testing
- Business logic testing
- Integration testing
- Input validation
- Error handling
- Data persistence

Run the automated tests using:

`npx vitest run`

Manual production testing covered task creation, editing, deletion, completion, filtering, persistence, and invalid input.

## CI/CD Pipeline

GitHub Actions automatically installs dependencies, runs automated tests, and builds the application when configured branches receive changes or pull requests target main.

Vercel automatically deploys changes merged into the main branch through its GitHub integration.

This automation reduces manual work, helps identify bugs, and improves deployment consistency.

## Troubleshooting and Debugging Guide

| Problem | Solution |
|---|---|
| Dependencies are missing | Run npm install. |
| Application does not start | Verify Node.js is installed and run npm run dev. |
| Tests fail | Run npx vitest run and review the failing test messages. |
| Import errors | Verify filenames and relative import paths. |
| Tasks do not save | Check browser localStorage permissions. |
| Invalid task title | Enter a nonempty title of 100 characters or fewer. |
| Deployment fails | Review Vercel deployment logs and GitHub Actions results. |

Use the browser developer console to identify JavaScript errors. Review GitHub Actions logs to troubleshoot automated testing and build failures.

## Sprint 3 Improvements

- Documented the Factory design pattern.
- Maintained MVC architecture.
- Implemented task filtering.
- Corrected test import paths.
- Expanded automated testing.
- Configured GitHub Actions.
- Merged Sprint 3 changes through a pull request.
- Verified automatic Vercel deployment.
- Conducted manual application testing.

## Project Links

GitHub Repository:
https://github.com/baileyfaircloth-ctrl/SprintTask-MVP-1

Live Application:
https://sprint-task-mvp-1-nimr.vercel.app

## Developer

Bailey Faircloth

## Project Status

Sprint 3 features merged and deployed. Manual application testing completed.
