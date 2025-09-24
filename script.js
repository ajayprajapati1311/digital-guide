// Trivia click logic
document.addEventListener("DOMContentLoaded", function() {
    const triviaOptions = document.querySelectorAll("ul li");
    triviaOptions.forEach(option => {
        option.addEventListener("click", function() {
            if(this.textContent.includes("Victory")) {
                alert("Correct! 🎉 Goddess Durga's victory is celebrated.");
            } else {
                alert("Incorrect. Try again!");
            }
        });
    });
});
