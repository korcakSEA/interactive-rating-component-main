# Frontend Mentor - Interactive rating component solution

This is a solution to the [Interactive rating component challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/interactive-rating-component-koxpeBUmI). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
- [Author](#author)
- [Acknowledgments](#acknowledgments)

**Note: Delete this note and update the table of contents based on what sections you keep.**

## Overview

### The challenge

Users should be able to:

- View the optimal layout for the app depending on their device's screen size
- See hover states for all interactive elements on the page
- Select and submit a number rating
- See the "Thank you" card state after submitting a rating

### Screenshot

![](./![alt text](image.png))

### Links

- Solution URL: (https://github.com/korcakSEA/interactive-rating-component-main.git)
- Live Site URL: (https://korcaksea.github.io/interactive-rating-component-main)

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- Flexbox
- Mobile-first workflow


### What I learned

In this project I learned several things;

- Why "submit" is better than "click", like how to prevent accidental selection and when to trust user
- The correct validation pattern:
  * First check if something exists
  * Then read its value

```JavaScript
  // :checked is a CSS pseudo-class that matches the selected radio input
  const selectedOption = document.querySelector('input[name="rating"]:checked');

  // we checks existence BEFORE accessing .value
  if (!selectedOption) {
    alert("Please choose a rating");
    return;
  }
```
## Author

- Website - (https://korcaksea.github.io/myPortfolio)
- Frontend Mentor - (https://www.frontendmentor.io/profile/korcakSEA)
