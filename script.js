const body = document.body
const darkMode = document.getElementById("darkMode")
const lightMode = document.getElementById("lightMode")
const nav = document.querySelectorAll(".right ul")
const applyBtn = document.getElementById('apply')
const lightLogo = document.querySelector('.lightModeLogo')
const darkLogo = document.querySelector('.darkModeLogo')

let isDark = false

nav.forEach(e => {
    e.addEventListener('mouseover', () => {
        e.style.color = "#1b99d4"
    })
    e.addEventListener('mouseout', () => {
        e.style.color = isDark ? "#ffffff" : "#424352"
    })
});


applyBtn.addEventListener('mouseover', () => {
    applyBtn.style.color = isDark ? "#1b99d4" : "#000000"
})
applyBtn.addEventListener('mouseout', () => {
    applyBtn.style.color = "#ffffff"
})

darkMode.addEventListener('click', () => {
    isDark = true

    lightMode.style.display = "block"
    darkMode.style.display = "none"

    body.style.backgroundColor = "#333333"
    body.style.color = "#ffffff"

    applyBtn.style.backgroundColor = "#1e0220"

    lightLogo.style.display = 'none'
    darkLogo.style.display = 'block'

    nav.forEach(e => {
        e.style.color = "#ffffff";
    });
})
lightMode.addEventListener('click', () => {
    isDark = false

    darkMode.style.display = "block"
    lightMode.style.display = "none"

    body.style.backgroundColor = "#ffffff"
    body.style.color = "#000000"

    applyBtn.style.backgroundColor = "#1b99d4"
    applyBtn.style.color = "#ffffff"

    lightLogo.style.display = 'block'
    darkLogo.style.display = 'none'

    nav.forEach(e => {
        e.style.color = "#424352";
    });

})



const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const phoneInput = document.querySelector("#phone");
const submitBtn = document.querySelector(".submit");
const options = document.querySelector("#courses")
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRegex = /^\d{10}$/;

function checkInputs() {

    if (
        nameInput.value.trim() === "" ||
        emailInput.value.trim() === "" ||
        phoneInput.value.trim() === "" ||
        options.value === ""

    ) {
        submitBtn.disabled = true;
        submitBtn.style.backgroundColor = "#73bee0"
        submitBtn.style.cursor = "no-drop"
    }

    else {
        submitBtn.disabled = false;
        submitBtn.style.backgroundColor = "#035a83"
        submitBtn.style.cursor = "pointer"

    }
}


nameInput.addEventListener("input", checkInputs);
emailInput.addEventListener("input", checkInputs);
phoneInput.addEventListener("input", () => {
    phoneInput.value = phoneInput.value.replace(/\D/g, "").slice(0, 10);
    checkInputs();
});
options.addEventListener("change", checkInputs);

checkInputs();


submitBtn.addEventListener("click", (e) => {
    e.preventDefault();


    if (!emailRegex.test(emailInput.value)) {
        alert("Email is invalid");
        return;
    }

    if (!phoneRegex.test(phoneInput.value)) {
        alert("Phone must be exactly 10 digits");
        return;
    }

    alert("Form submitted successfully!");
    nameInput.value = ""
    emailInput.value = ""
    phoneInput.value = ""
    options.value = ""
})