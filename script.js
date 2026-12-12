const button = document.querySelector("#cheer");
const count = document.querySelector("#count");

const hideFacts = document.querySelector("#hidefact");
const facts = document.querySelector("#facts");
const hint = document.querySelector("#hint");

let cheers = 0;

button.addEventListener("click", () => {
    cheers = cheers + 1;
    count.textContent = cheers + " cheers";
});

hideFacts?.addEventListener("click", () => {
    if(facts.hidden === true) {
        facts.hidden = false;
        hideFacts.setAttribute("aria-expanded", "true")
        hint.textContent = "Click icon to hide"
    } else {
        facts.hidden = true;
        hideFacts.setAttribute("aria-expanded", "true")
        hint.textContent = "Click icon to see"
    }
});