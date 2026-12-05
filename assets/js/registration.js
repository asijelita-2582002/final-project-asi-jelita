"use strict";

const form = document.getElementById("registrationForm");
const firstNameInput = document.getElementById("firstName");
const lastNameInput = document.getElementById("lastName");
const nimInput = document.getElementById("nim");
const phoneInput = document.getElementById("phone");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");

function validateName(value, label) {
    const text = value.trim();
    if (text === "") {
        return label + " is required.";
    }
    if (text.length > 40) {
        return label + " must be at most 40 characters.";
    }
    return "";
}

function validateNIM(value) {
    const text = value.trim();
    if (text === "") {
        return "NIM is required.";
    }
    if (!/^\d+$/.test(text)) {
        return "NIM must contain digits only.";
    }
    if (text.length > 7) {
        return "NIM must be at most 7 digits.";
    }
    return "";
}

function validatePhone(value) {
    const text = value.trim();
    if (text === "") {
        return "Phone number is required.";
    }
    if (!/^\d+$/.test(text)) {
        return "Phone number must contain digits only.";
    }
    if (text.length > 15) {
        return "Phone number must be at most 15 digits.";
    }
    return "";
}

function validateEmail(value) {
    const text = value.trim();
    if (text === "") {
        return "Email is required.";
    }
    if (!/^[A-Za-z0-9]+(\.[A-Za-z0-9]+)*@unai\.edu$/.test(text)) {
        return "Email must use the @unai.edu domain, with letters, numbers, and periods before the @.";
    }
    return "";
}

function validatePassword(value) {
    if (value === "") {
        return "Password is required.";
    }
    if (value.length < 8 || value.length > 16) {
        return "Password must be 8-16 characters.";
    }
    if (!/^[A-Za-z0-9]+$/.test(value)) {
        return "Password may contain only letters and numbers (no symbols or spaces).";
    }
    if (!/[A-Z]/.test(value)) {
        return "Password must contain at least one uppercase letter.";
    }
    if (!/[a-z]/.test(value)) {
        return "Password must contain at least one lowercase letter.";
    }
    if (!/[0-9]/.test(value)) {
        return "Password must contain at least one number.";
    }
    return "";
}

function setError(input, message) {
    const errorBox = document.getElementById(input.id + "Error");
    errorBox.textContent = message;

    if (message !== "") {
        input.classList.remove("border-gray-300");
        input.classList.add("border-red-500");
    } else {
        input.classList.remove("border-red-500");
        input.classList.add("border-gray-300");
    }
}

const fields = [
    { input: firstNameInput, validate: function (v) { return validateName(v, "First name"); } },
    { input: lastNameInput, validate: function (v) { return validateName(v, "Last name"); } },
    { input: nimInput, validate: validateNIM },
    { input: phoneInput, validate: validatePhone },
    { input: emailInput, validate: validateEmail },
    { input: passwordInput, validate: validatePassword }
];

form.addEventListener("submit", function (event) {
    event.preventDefault();   // cegah halaman memuat ulang

    let firstInvalid = null;

    fields.forEach(function (field) {
        const message = field.validate(field.input.value);
        setError(field.input, message);
        if (message !== "" && firstInvalid === null) {
            firstInvalid = field.input;
        }
    });

    if (firstInvalid !== null) {
        firstInvalid.focus();
        return;
    }

    alert("Registration Successful");
});

form.addEventListener("reset", function () {
    fields.forEach(function (field) {
        setError(field.input, "");
    });
});