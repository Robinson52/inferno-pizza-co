const recommendations = {
    mild: "Try Cheese Please ($12.99)! It has three cheeses and a garlic butter crust.",
    medium: "Try Buffalo Blaze ($16.99)! It has grilled chicken, buffalo sauce, mozzarella, and ranch drizzle.",
    "extra-hot": "Try The Inferno ($15.99)! Jalapeños and buffalo drizzle double up on the heat."
};

const result = document.querySelector("#heat-result");
const questionForm = document.querySelector("#heat-question-form");
const questionInput = document.querySelector("#heat-question");

document.querySelectorAll("#find-your-heat button[data-heat]").forEach((button) => {
    button.addEventListener("click", () => {
        result.textContent = recommendations[button.dataset.heat];
    });
});

questionForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const question = questionInput.value.trim().toLowerCase();
    if (!question) return;

    if (/\b(vegetarian|meatless|mild|not spicy|isn['’]t spicy|no heat)\b/.test(question)) {
        result.textContent = recommendations.mild;
    } else if (/\b(chicken|ranch|buffalo blaze|(no|without)\s+pepperoni)\b/.test(question)) {
        result.textContent = recommendations.medium;
    } else if (/\b(extra hot|extra-hot|hottest|spiciest|jalapeños?|the inferno)\b/.test(question)) {
        result.textContent = recommendations["extra-hot"];
    } else {
        result.textContent = "Try asking for a mild pizza, a chicken pizza with ranch, or our hottest pizza.";
    }
});