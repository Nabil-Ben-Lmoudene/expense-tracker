
# Expense Tracker

A simple expense tracker built with HTML, CSS, and JavaScript.

## About this project

This is my first JavaScript project. I built it after one year of learning front-end development. During the development process, I made many mistakes and faced many bugs, but solving those problems helped me understand JavaScript better.


## Features

- Add income and expenses
- Edit transactions
- Delete transactions
- Filter transactions by:
  - All
  - Income
  - Expenses
- Calculate total income
- Calculate total expenses
- Calculate current balance
- Save transactions using localStorage
- Form validation
- Responsive design

## Technologies

- HTML5
- CSS3
- JavaScript
- LocalStorage

## What I Learned

While building this project, I practiced:

- DOM manipulation
- Event handling
- Event delegation
- Form validation
- Array methods such as `find()`, `filter()`, and `reduce()`
- Managing application state
- Working with `localStorage`
- Creating unique IDs for transactions
- CRUD operations
- Rendering dynamic elements

## How It Works

The application stores transactions inside a JavaScript array.

Each transaction contains:

```js
{
  id: 123456,
  title: "Coffee",
  amount: 5,
  type: "spend"
}