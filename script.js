const RECEIVER_EMAIL = "vikonici@gmail.com";
const API_URL = "https://formsubmit.co/ajax/" + RECEIVER_EMAIL;

const form = document.getElementById("signup-form");

if (form) {
    const submitButton = form.querySelector("button[type='submit']");
    const originalButtonHTML = submitButton ? submitButton.innerHTML : "";
    const successMessage = document.getElementById("success-message");

    const errorMessage = document.createElement("p");
    errorMessage.id = "error-message";
    errorMessage.hidden = true;
    form.insertAdjacentElement("afterend", errorMessage);

    const honeypot = document.createElement("input");
    honeypot.type = "checkbox";
    honeypot.name = "botcheck";
    honeypot.tabIndex = -1;
    honeypot.setAttribute("aria-hidden", "true");
    honeypot.setAttribute("autocomplete", "off");
    honeypot.style.display = "none";
    form.appendChild(honeypot);

    function showSuccess() {
        form.reset();
        form.style.display = "none";
        if (successMessage) successMessage.hidden = false;
    }

    form.addEventListener("submit", async (event) => {
        event.preventDefault();

        errorMessage.hidden = true;
        errorMessage.textContent = "";

        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        if (honeypot.checked) {
            showSuccess();
            return;
        }

        const data = {
            _subject: "New Flora Restore early access sign-up",
            _template: "table"
        };

        Array.from(form.elements).forEach((el) => {
            const key = el.name || el.id;
            if (!key || el === honeypot || el.tagName === "BUTTON") return;
            data[key] = el.value.trim();
        });

        if (submitButton) {
            submitButton.disabled = true;
            submitButton.textContent = "Sending...";
        }

        try {
            const response = await fetch(API_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json"
                },
                body: JSON.stringify(data)
            });

            const result = await response.json();

            if (response.ok && (result.success === true || result.success === "true")) {
                showSuccess();
            } else {
                throw new Error(result.message || "Submission failed");
            }
        } catch (error) {
            errorMessage.textContent = "Something went wrong. Please try again in a moment.";
            errorMessage.hidden = false;
            console.error("Form submission error:", error);
        } finally {
            if (submitButton) {
                submitButton.disabled = false;
                submitButton.innerHTML = originalButtonHTML;
            }
        }
    });
}
