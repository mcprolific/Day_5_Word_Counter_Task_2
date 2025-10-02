function wordCounter() {
  let txt = document.getElementById("txtArea").value;

  // Count characters
  let charCount = txt.length;

  // Removes any spaces at the beginning or end of the text.
  // Splits the string into an array of words based on spaces
  // Removes empty strings ("") from the array (caused by extra spaces).
  let words = txt.trim().split(" ").filter(i => i !== "");
  let wordCount = words.length;

  // Update counter text
  let counter = document.getElementById("showCount");
  counter.textContent = "Characters: " + charCount + " | Words: " + wordCount;

  // Change to red 
  if (charCount > 200) {
    counter.classList.add("warning");
  } else {
    counter.classList.remove("warning");
  }
}
