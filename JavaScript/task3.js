// Get the nested boxes and the stop button from the page.
const outer = document.getElementById('outer')
const middle = document.getElementById('middle')
const inner = document.getElementById('inner')
const stopBtn = document.getElementById('stopBtn')

// Log which box was clicked when an event reaches it.
function logClick(event) {
  console.log(`Clicked: ${event.currentTarget.id}`)
}

// Attach the same click handler to each nested box so bubbling can be seen clearly.
outer.addEventListener('click', logClick)
middle.addEventListener('click', logClick)
inner.addEventListener('click', logClick)

// Stop the button click event from moving upward through the parent elements.
stopBtn.addEventListener('click', (event) => {
  event.stopPropagation()
  console.log('Propagation stopped for the button click')
})

// stopPropagation() prevents the event from continuing to bubble up to parent elements,
// so only the clicked element's listener runs for that event.
