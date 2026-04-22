# ReactGirls – GitHub User Search

## Goal:

The goal of this assignment is to create a small React application that allows users to search for GitHub users and display relevant information in a user-friendly way.

## What You Will Build:

1. GitHub User Search

  - User can type a username or part of a username into an input field.
  - The app will fetch users from the GitHub API based on that input.
  - Display a list of matching users, showing at least their avatar and username.

2. Display User Repositories

  - After clicking on any user from the search results, fetch and display a list of that user's public repositories.
  - Show basic information for each repository (e.g., name, description, stars).

## Requirements:

- React Application
- Use GitHub's public API to fetch user and repository data:
  - Search users: https://api.github.com/search/users?q={username}
  - List user repositories: https://api.github.com/users/{username}/repos

## What We Expect from You:

- Functional, runnable application.
- Clear, organized code with modern syntax.
- Proper project setup, including static code analysis.
- Responsive design (works on mobile).
- Proper component structure.
- Handling of loading and error states.
- Use of React best practices.

## What We Won't Focus On

- Styling and design — keep it simple, functionality is the priority. Rather do a simple UI manually than blindly rely on a UI library
- Libraries - choose whatever you are comfortable with, we will happily give you some feedback/thoughts on the choice, but we won't judge your preference

## Bonus (Optional, but nice to have):

- Pagination if the search result contains many users.
- Routing - the search and user detail should be separated by a URL change
- On top of the routing, try to retain the previously searched term and fetched data
- Deployment of the application to the service of your choice
- Whatever cherry on top you think about - mention it!

## Few more notes:

- We'd rather see a simple UI without overusing libraries like shadcn — nice manual CSS, SCSS, or Tailwind responsiveness would be a great exercise.
- This is a mock interview and a chance for you to learn. Feel free to use AI as a helper, but if you generate everything with AI, you're skipping the learning part. Also, we might ask you questions about your approach and code, so it's good to understand what you've built!
- Keep this project around! Alongside your mentoring project, it can be a great addition to your portfolio and a nice showcase of your skills for future interviews.

## GitHub API Documentation (for reference):

- Search users
- List repositories for a user
