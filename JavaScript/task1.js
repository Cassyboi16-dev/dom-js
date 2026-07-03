// Get the main page elements from the HTML so they can be used in the script.
const heading = document.getElementById('heading')
console.log(heading)

const paragraph1 = document.getElementById('p-graph')
console.log(paragraph1)

const paragraph2 = document.getElementById('p-graph2')
console.log(paragraph2)

const button = document.getElementById('btn')
console.log(button)

// Wait until the page content is fully loaded before changing the heading text.
document.addEventListener('DOMContentLoaded', () => {
  heading.textContent = 'You Feel The Vibe Yet'
})

// Add a click listener to the button so a new paragraph is created and shown on the page.
button.addEventListener('click', () => {
  const newParagraph = document.createElement('p')
  newParagraph.textContent = 'This is a new paragraph'
  document.body.appendChild(newParagraph)
})