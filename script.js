// Constants for DOM elements


// Function to get the current state of the UI
function getStateSnapshot() {
  return {
    status: status.textContent,
    classes: [...card.classList],
    imageSrc: image.getAttribute("src"),
  };
}

console.log("[DEBUG] Script started");
console.log("[DEBUG] DOM references", {
  hasStatus: status !== null,
  hasCard: card !== null,
  hasImage: image !== null,
  hasWakeUpBtn: wakeUpBtn !== null,
  hasSleepBtn: sleepBtn !== null,
});
console.log("[DEBUG] Initial UI state", getStateSnapshot());

// Function to handle click actions



// Event listeners



console.log("[DEBUG] Event listeners attached");
