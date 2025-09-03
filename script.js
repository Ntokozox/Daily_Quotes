// Array of quote-author pairs and their corresponding image file names
// Note: You must have these images in your 'images' folder.
const quotesData = [
    {
        quote: "The only way to do great work is to love what you do.",
        author: "Steve Jobs",
        image: "Steve_Jobs.jpg"
    },
    {
        quote: "Innovation distinguishes between a leader and a follower.",
        author: "Steve Jobs",
        image: "Steve_Jobs.jpg"
    },
    {
        quote: "The future belongs to those who believe in the beauty of their dreams.",
        author: "Eleanor Roosevelt",
        image: "Eleanor Roosevelt.jpeg"
    },
    {
        quote: "If you want to live a happy life, tie it to a goal, not to people or things.",
        author: "Albert Einstein",
        image: "Albert Einstein.jpeg"
    },
    {
        quote: "Life is what happens when you’re busy making other plans.",
        author: "John Lennon",
        image: "John Lennon.jpeg"
    },
    {
        quote: "The best way to predict the future is to create it.",
        author: "Peter Drucker",
        image: "Peter Drucker.jpeg"
    },
    {
        quote: "Strive not to be a success, but rather to be of value.",
        author: "Albert Einstein",
        image: "Albert Einstein.jpeg"
    }
];

// Get elements from the DOM
const quoteText = document.getElementById('quote-text');
const quoteAuthor = document.getElementById('quote-author');
const authorImg = document.getElementById('author-img');
const newQuoteBtn = document.getElementById('new-quote-btn');

// Function to get a random quote
function getRandomQuote() {
    // Get a random index from the quotesData array
    const randomIndex = Math.floor(Math.random() * quotesData.length);
    return quotesData[randomIndex];
}

// Function to update the page with a new quote
function displayNewQuote() {
    const randomQuote = getRandomQuote();

    // Update the HTML content
    quoteText.textContent = `"${randomQuote.quote}"`;
    quoteAuthor.textContent = randomQuote.author;
    authorImg.src = `images/${randomQuote.image}`;
    authorImg.alt = `Photo of ${randomQuote.author}`;
}

// Add event listener to the button
newQuoteBtn.addEventListener('click', displayNewQuote);

// Display a quote on page load
document.addEventListener('DOMContentLoaded', displayNewQuote);