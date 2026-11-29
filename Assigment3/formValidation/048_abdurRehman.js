document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("abdur-partner-form");
    const brandInput = document.getElementById("brandName");
    const emailInput = document.getElementById("contactEmail");
    const postalInput = document.getElementById("postalCode");
    const postsInput = document.getElementById("postsCount");
    const nicheSelect = document.getElementById("nicheSelect");

   
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const postalRegex = /^[0-9]{5}$/;

    function showError(el, errId, msg) {
        if (el) {
            el.classList.remove("input-valid");
            el.classList.add("input-error");
        }
        document.getElementById(errId).textContent = msg;
    }

    function showValid(el, errId) {
        if (el) {
            el.classList.remove("input-error");
            el.classList.add("input-valid");
        }
        document.getElementById(errId).textContent = "";
    }

    const inputs = [brandInput, emailInput, postalInput, postsInput];
    inputs.forEach(function (inp) {
        inp.addEventListener("focus", function () {
            inp.classList.add("input-focus");
        });

        inp.addEventListener("blur", function () {
            inp.classList.remove("input-focus");
            if (inp.value.trim() === "") {
                inp.classList.add("input-error");
            }
        });
    });

    nicheSelect.addEventListener("change", function () {
        if (nicheSelect.value === "") {
            showError(nicheSelect, "nicheError", "Please select an industry niche.");
        } else {
            showValid(nicheSelect, "nicheError");
        }
    });

    form.addEventListener("submit", function (e) {
        e.preventDefault();
        let valid = true;

        if (brandInput.value.trim().length < 2) {
            showError(brandInput, "brandError", "Brand name must be at least 2 characters.");
            valid = false;
        } else {
            showValid(brandInput, "brandError");
        }

        if (!emailRegex.test(emailInput.value.trim())) {
            showError(emailInput, "contactEmailError", "Please enter a valid email address.");
            valid = false;
        } else {
            showValid(emailInput, "contactEmailError");
        }

        if (!postalRegex.test(postalInput.value.trim())) {
            showError(postalInput, "postalError", "Postal code must be exactly 5 digits (e.g., 46000).");
            valid = false;
        } else {
            showValid(postalInput, "postalError");
        }

        const postsNum = Number(postsInput.value);
        if (postsInput.value.trim() === "" || isNaN(postsNum) || postsNum < 4 || postsNum > 100) {
            showError(postsInput, "postsError", "Posts per month must be between 4 and 100.");
            valid = false;
        } else {
            showValid(postsInput, "postsError");
        }

        if (nicheSelect.value === "") {
            showError(nicheSelect, "nicheError", "Please choose your industry niche.");
            valid = false;
        } else {
            showValid(nicheSelect, "nicheError");
        }

        const checkedAddons = document.querySelectorAll('input[name="addon"]:checked');
        if (checkedAddons.length === 0) {
            showError(null, "addonError", "Please select at least one AI Add-On.");
            valid = false;
        } else {
            showValid(null, "addonError");
        }

        if (!valid) {
            alert("Validation Error! Please correct the red highlighted fields.");
            return;
        }

        alert("Success! Abdur Rehman's Partnership Form has been submitted.");
        form.reset();
        inputs.forEach(i => i.classList.remove("input-valid"));
        nicheSelect.classList.remove("input-valid");
    });
});
