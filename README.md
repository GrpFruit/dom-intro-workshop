# DOM Intro Workshop

A beginner-friendly workshop introducing the **Document Object Model (DOM)** using HTML, CSS, and JavaScript.

This project is designed for students who have completed introductory HTML and CSS lessons and are ready to make their web pages interactive with JavaScript.

---

## Learning Objectives

By the end of this workshop, students will be able to:

- Explain what the DOM is.
- Select HTML elements using JavaScript.
- Respond to user interactions with `addEventListener()`.
- Update text content.
- Change CSS classes dynamically.
- Modify element attributes (such as images).
- Understand how HTML, CSS, and JavaScript work together.

---

## Prerequisites

Students should already be comfortable with:

- Basic HTML
- Basic CSS
- IDs and classes
- Basic file structure

No prior JavaScript experience is required.

---

## Project Structure

```
dom-intro-workshop/
│
├── index.html
├── styles.css
├── script.js
├── README.md
└── images/
    ├── cat.jpg
    ├── awake-cat.jpg
    └── sleeping-cat.jpg
```

---

## Running the Project

### Option 1 (Recommended)

Open the project in **Visual Studio Code** and use the **Live Server** extension.

1. Open the project.
2. Right-click `index.html`.
3. Select **Open with Live Server**.

The page will automatically refresh whenever files are saved.

### Option 2

Simply open `index.html` in your preferred web browser.

---

## Workshop Overview

Students will build an interactive profile card that changes based on button clicks.

### Initial State

- Character is chilling.
- Default image is displayed.
- Card uses the `sleeping` style.

### Wake Up Button

Students will learn to:

- Listen for click events
- Update text
- Change CSS classes
- Change an image

### Go to Sleep Button

Students will reinforce the same concepts by returning the page to its original state.

---

## JavaScript Concepts Covered

- Variables
- `document`
- `getElementById()`
- `querySelector()`
- `addEventListener()`
- Functions
- `textContent`
- `classList.add()`
- `classList.remove()`
- Updating image `src`

---

## Future Extensions

This workshop is intended to serve as a foundation for future JavaScript lessons.

Possible extensions include:

- Theme switcher
- Counter app
- To-do list
- Random quote generator
- Image carousel
- Form validation
- Weather dashboard
- API requests
- Local storage

---

## Suggested Lesson Flow

1. Review HTML structure.
2. Review CSS styling.
3. Introduce the DOM.
4. Demonstrate selecting elements.
5. Add event listeners.
6. Update text.
7. Update classes.
8. Update images.
9. Refactor using functions.
10. Complete a small challenge independently.

---

## Challenge

Without looking at the solution, add a new button that changes:

- The character's mood
- The card color
- The displayed image
- The status text

---

## Repository Purpose

This repository is intended to be a reusable teaching resource for introducing the DOM. Future workshops can build upon the patterns established here, making this project a reference point throughout an introductory JavaScript course.

Happy coding! 🚀