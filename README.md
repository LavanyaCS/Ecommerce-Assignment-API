# Role-Based Access Control Example (Without JWT)

This project demonstrates a simple Node.js + Express setup for **role-based access control** using an in-memory store for the current logged-in user.

## Features
- **Register User** — Create a new user with first name, last name, email, password, and role.
- **Login User** — Authenticate with email and password, store the logged-in user in memory.
- **View All Users** — Fetch the list of registered users.
- **Role-Based Access Check** — Middleware ensures only users with `seller` role can perform certain actions.

---

## File Structure
