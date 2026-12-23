
# Interview Coding Problem: Build a Team Directory

**Duration:** 50 minutes  
**Technologies:** HTML, CSS, JavaScript (No frameworks)

### Problem Statement

Build a responsive Team Directory that fetches team members from an API, displays them as cards, supports live search, and allows users to view posts for individual members.

### API Endpoints

- **Users:** `GET https://jsonplaceholder.typicode.com/users`
- **Posts:** `GET https://jsonplaceholder.typicode.com/posts?userId={id}`

### Requirements

1. **HTML Structure:** Use semantic elements like `header`, `main`, `label`, and `input`.
2. **CSS Grid:** Display member cards in a responsive 3-column grid with proper spacing and styling.
3. **Fetch Users:** Use `fetch()` with async/await, `response.ok`, and try/catch. Display loading and error messages.
4. **Render Cards:** Dynamically create cards using DOM methods. Display name, email, company, and city. Use destructuring and optional chaining.
5. **Live Search:** Filter members by name (case-insensitive) using `filter()`. Do not make additional API calls while searching.
6. **View Posts:** Fetch and display the first 3 post titles inside the selected member's card. Add a Hide Posts button and avoid re-fetching previously loaded posts.
7. **Error Handling:** Show loading and error messages appropriately without affecting other member cards.



**Expected Outcome:** A fully functional Team Directory with dynamic user cards, live search, on-demand posts, responsive styling, and proper error handling.
