
const form = document.getElementById("userForm");
const nameInput = document.getElementById("name");
const birthdayInput = document.getElementById("birthday");
const result = document.getElementById("result");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = nameInput.value.trim();
    const birthday = birthdayInput.value;

    if (name === "" || birthday === "") {
        result.textContent = "Please enter your name and birthday.";
        return;
    }

    result.innerHTML = `
        <p>Name: ${name}</p>
        <p>Birthday: ${birthday}</p>
    `;
});


