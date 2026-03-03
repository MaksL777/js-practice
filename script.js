'use strict';

// Destructuring Arrays

// In JavaScript, an Object (everything inside those curly braces { })
//  is considered a single value, no matter how much data is inside it.

//The 1st name you type inside the brackets automatically maps to index 0.
//The 2nd name you type automatically maps to index 1.

// EXAMPLE

const [firstBook, secondBook] = books;
console.log(firstBook);
// Skiping 2 values by using coma;
const [, , thirdBook] = books;
console.log(thirdBook);

//Destructuring
// Go one level deeper into the data structure by using double [[]];
const ratings = [
  ['rating', 4.19],
  ['ratingsCount', 144584],
];
const [[, rating], [, ratingCount]] = ratings;
console.log(rating, ratingCount);

// Assigning default value of 0 to a variable;
const ratingStars = [63405, 1808];
const [fiveStarRatingss, oneStarRatings, threeStarRatings = 0] = ratingStars;
console.log(fiveStarRatingss, oneStarRatings, threeStarRatings);

// Destructuring Objects
// Instead of [] we use {} with objects

// Examples
const { title, author, ISBN } = books[0];
console.log(title, author, ISBN);

const { keywords: tags } = books[0];
console.log(tags);

//The key on the left of the colon is the "Source," and the name on the right is the "Target."

// The simplest rule to remember is this: You only need () when you are NOT using const, let, or var.
// If you start a line of code with {, JavaScript gets confused.
// It thinks you are writing a "block" of code (like an if statement or a for loop)
// rather than a data operation. The parentheses () force JavaScript
// to treat the line as an expression (a calculation or assignment).

let bookTitle = 'unknown';
let bookAuthor = 'unknown';

({ title: bookTitle, author: bookAuthor } = books[0]);
console.log(bookTitle, bookAuthor);

// To go deeper into the array you need to use : and {} like this
const {
  thirdParty: {
    goodreads: { rating: bookRating },
  },
} = books[0];
console.log(bookRating);

// Example of function

function printBookInfo(bookIndex) {
  const { title, author, publicationDate = 'year unknown' } = books[bookIndex];
  const year = publicationDate.split('-')[0];
  const authorString = author.join(', ');
  return console.log(`${title} by ${authorString}. Published: ${year}`);
}

printBookInfo(0);

// Spread Operator (...) Example
// You cannot spread an object into an array.
// Incorrect: const arr = [...{ name: 'Alex' }]; // Error: Object is not iterable

const bookAuthors = [...books[0].author, ...books[1].author];
console.log(bookAuthors);
//
//
function spreadWord(singleString) {
  return console.log(...singleString);
}
spreadWord('I love studying JavaScript');

//
// SPREAD, becasue on Right side of = operator
const arrSpread = [1, 2, ...[3, 4]];
// REST, becasue on Left side of = operator
const [a, b, ...others] = [1, 2, 3, 4, 5];
const [mainKeyword, ...rest] = books[0].keywords;
console.log(mainKeyword, ...rest);

const add = function (...numbers) {
  console.log(numbers);
};

add(1, 2, 3, 4, 5, 6);
add(1, 3);
add(22, 44, 55, 22, 5534, 3332435, 44);

//And operator && and || or operator

if (restaurant.orderPizza) {
  restaurant.orderPizza('mushrooms', 'spinach');
}
// the same
restaurant.orderPizza && restaurant.orderPizza('mushrooms', 'spinach');

// Nulish coalescing operator ??
// Nullish: null and undefined (not 0 or '')
const guestCorrect = restaurant.numGuests ?? 10;

// 1. The OR Assignment (||=)
// Logic: "Assign the value only if the variable is currently falsy."
let pages = 0;
pages ||= 100;
console.log(pages); // 100

// 2. The Nullish Assignment (??=)
// Logic: "Assign the value only if the variable is null or undefined."
let pages1 = 0;
pages1 ??= 100;
console.log(pages1); // 0

// 3. The AND Assignment (&&=)
// Logic: "Assign the value only if the variable is currently truthy."
let title1 = 'Algorithms';
title1 &&= 'ALGORITHMS (Upper Case)';
console.log(title1); // "ALGORITHMS (Upper Case)"
