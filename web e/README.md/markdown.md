# Assignment 3 - Interactive Web Page
Student: Maximus 525921

## Project Overview
This is a two-page interactive website built for Assignment 3 of Information Technology Fundamentals.
It demonstrates how HTML, CSS and JavaScript work together to create a functional user experience.

# Assignment 3 - Interactive Web Page
Student: Maximus 525921  
Course: Information Technology Fundamentals, Eynesbury College

## Project Overview
This is a multi-page interactive website built for Assignment 3.
It demonstrates HTML structure, CSS theming and JavaScript interactivity with localStorage.

## Features

### 1. Multi-page Navigation
- Home page: course introduction and username input
- Australian Animals page: interactive image gallery
- Study Goals page: password-protected todo list
- All pages share the same CSS and JavaScript files

### 2. Light / Dark Theme Toggle
- Two colour palettes defined with CSS custom properties
- `:root` for light theme, `[data-theme="dark"]` for dark theme
- Theme choice saved in `localStorage` and restored on page load
- Works consistently across all pages

### 3. Dynamic Username
- Text input for user name
- Heading updates to show "Hello, [name]!"
- Name saved with `localStorage`
- Loaded automatically using `window.onload`

### 4. Animal Image Gallery
- Two buttons: Kangaroo and Koala
- Each button updates:
  - the `<img>` element source
  - the `<p>` element caption text
  - the source hyperlink URL
- Default image shown on page load

### 5. Current Date and Time
- Displayed in the footer of every page
- Updated when the page loads

### 6. Password Protected Todo List
- Password required to access the list
- Add and delete items
- Save list to localStorage
- Load list from localStorage

## File Structure

