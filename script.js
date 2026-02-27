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
