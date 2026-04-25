"use strict";

const $ = selector => document.querySelector(selector);

const clearErrors = () => {
    $("#name_error").textContent = "*";
    $("#email_error").textContent = "*";
    $("#phone_error").textContent = "*";
    $("#zip_error").textContent = "*";
    $("#dob_error").textContent = "*";
};

const validateForm = evt => {
    clearErrors();

    let isValid = true;

    const name = $("#name").value.trim();
    const email = $("#email").value.trim();
    const phone = $("#phone").value.trim();
    const zip = $("#zip").value.trim();
    const dobValue = $("#dob").value;

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phonePattern = /^\d{3}-\d{3}-\d{4}$/;
    const zipPattern = /^\d{5}$/;

    if (name === "") {
        $("#name_error").textContent = "Name is required.";
        isValid = false;
    }

    if (email === "" && phone === "") {
        $("#email_error").textContent = "Enter either an email or phone number.";
        $("#phone_error").textContent = "Enter either an email or phone number.";
        isValid = false;
    }

    if (email !== "" && !emailPattern.test(email)) {
        $("#email_error").textContent = "Enter a valid email address.";
        isValid = false;
    }

    if (phone !== "" && !phonePattern.test(phone)) {
        $("#phone_error").textContent = "Enter phone as nnn-nnn-nnnn.";
        isValid = false;
    }

    if (!zipPattern.test(zip)) {
        $("#zip_error").textContent = "Enter a valid 5-digit ZIP code.";
        isValid = false;
    }

    if (dobValue === "") {
        $("#dob_error").textContent = "Date of birth is required.";
        isValid = false;
    } else {
        const dob = new Date(dobValue + "T00:00:00");
        const today = new Date();

        dob.setHours(0, 0, 0, 0);
        today.setHours(0, 0, 0, 0);

        if (dob >= today) {
            $("#dob_error").textContent = "Date of birth must be in the past.";
            isValid = false;
        }
    }

    if (!isValid) {
        evt.preventDefault();
    }
};

document.addEventListener("DOMContentLoaded", () => {
    $("#contact_form").addEventListener("submit", validateForm);

    $("#reset").addEventListener("click", () => {
        setTimeout(clearErrors, 0);
    });
});
