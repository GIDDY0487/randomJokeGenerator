const btn1El = document.querySelector("#box1")
const btn2El = document.querySelector("#box2")
const btn3El = document.querySelector("#box3")
const btn4El = document.querySelector("#box4")
const btn5El = document.querySelector("#box5")
const jokesEl = document.querySelector("#jokes")
// const apiKey = "adff91c1ab0346cbaf2800a845686fd1"
// const pop_upEl = document.querySelector("#pop-up")

btn1El.addEventListener("click", async function() {
    try {
        const res = await fetch(
            "https://v2.jokeapi.dev/joke/Any?format=json"
        );

        const data = await res.json();

        jokesEl.style.padding = "0rem 2rem"

        let extractData;

        if (data.type === "single") {
            extractData = data.joke;
        } else {
            extractData = `${data.setup}\n\n${data.delivery}`;
        }

        jokesEl.textContent = extractData;

    } catch (error) {
        console.log("Error fetching joke:", error);
    }
})
