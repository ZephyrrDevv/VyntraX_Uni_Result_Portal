> Week 5 — Cluster 5 — Project 9 | 8-Week JavaScript Syllabus

# VyntraX Result Portal

A fake school result checker built for **VyntraX University of Technology** — a static frontend project simulating a real student login and semester result system, with no real backend. All "database" logic is faked using JavaScript modules and an in-memory array of student records.

## Live Demo

**Demo login (try these):**

| Matric No      | Password | Department           |
| -------------- | -------- | -------------------- |
| VYN/26/CSC/001 | pass001  | Computer Science     |
| VYN/26/CYB/002 | pass002  | Cyber Security       |
| VYN/26/SWE/003 | pass003  | Software Engineering |

## Features

- Fake login flow using `find()` to search a mock student database
- Simulated network delay using `Promise` + `setTimeout`, handled with `async`/`await` and `try/catch`
- Dynamic result rendering — course table rows generated with `.map()` + `.join("")`
- Real CGPA calculation — grade-point lookup object, `reduce()` for quality points and totals
- Nullish coalescing (`??`) to safely handle pending/missing grades without breaking the CGPA math
- Optional chaining used for safe access to potentially missing student fields
- Clean error handling for invalid login attempts and empty form fields
- Logout flow that resets the form and returns to the login screen
- Fully split into ES6 modules for separation of concerns

## Project Structure

```
├── index.html          # Login screen + result screen markup
├── style.css            # Navy / gold / cream theme, responsive layout
├── dom.js                # All DOM element references, grouped by section
├── data.js               # Mock student database (array of student objects)
├── render.js             # Takes a student object, renders it to the result screen
├── pageToggle.js          # Screen switching logic (login ↔ result)
└── main.js                # App entry point — login logic, search, Promise flow
```

## Concepts Practiced

This project intentionally stacks concepts from the ES6+ / Async learning cluster:

- ES6 Modules (`import` / `export`, named + default)
- Promises and `async`/`await`
- Arrow functions and lexical `this`
- Template literals for dynamic HTML generation
- Destructuring (named imports)
- Nullish coalescing (`??`) vs logical OR (`||`)
- Optional chaining (`?.`)
- Array methods: `find()`, `map()`, `reduce()`, `join()`
- Object-based data modeling (no global scope pollution)

## Known Trade-offs

- No media queries have been added yet — mobile responsiveness is a planned follow-up.
- This is a static frontend demo only. There is no real authentication, server, or database — all "login" checks run against a hardcoded array in `data.js`.

---

Built by Zephyrr (@CodeWithZephyrr) — part of a self-directed fullstack learning roadmap.
#100DaysOfCode #BuildInPublic
