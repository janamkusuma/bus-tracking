document.addEventListener("DOMContentLoaded", () => {
  const texts = [
    "Welcome to Our Website",
    "Your Trusted Companion",
    "Explore the World with Us",
    "Comfortable and Reliable Services",
  ];

  const animatedText = document.getElementById("animated-text");
  let index = 0;

  function updateText() {
    // Update the text content
    animatedText.textContent = texts[index];
    // Restart animation by removing and re-adding the class
    animatedText.classList.remove("fade");
    void animatedText.offsetWidth; // Trigger reflow
    animatedText.classList.add("fade");

    // Move to the next text
    index = (index + 1) % texts.length; // Loop back to the start
  }

  // Initial text and animation
  updateText();

  // Update the text every 4 seconds
  setInterval(updateText, 4000);
});
