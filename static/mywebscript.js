const form = document.getElementById("emotion-form");
const input = document.getElementById("textToAnalyze");
const output = document.getElementById("system_response");

async function runEmotionAnalysis(event) {
    event.preventDefault();
    const text = input.value;
    output.textContent = "Analyzing...";

    try {
        const url = `/emotionDetector?textToAnalyze=${encodeURIComponent(text)}`;
        const response = await fetch(url);
        output.textContent = await response.text();
    } catch (err) {
        output.textContent = "Could not reach the server.";
    }
}

form.addEventListener("submit", runEmotionAnalysis);
