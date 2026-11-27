
const ACCESS_KEY = "YOUR_WEB3FORMS_ACCESS_KEY"; // get one free at https://web3forms.com
const API_URL = "https://api.web3forms.com/submit";

const form = document.getElementById("signup-form");

if (form) {
    const submitButton = form.querySelector("button[type='submit'], button:not([type])");
    const originalButtonHTML = submitButton ? submitButton.innerHTML : "";

   
    let successMessage = document.getElementById("success-message");
    if (!successMessage) {
        successMessage = document.createElement("p");
        successMessage.id = "success-message";
        form.insertAdjacentElement("afterend", successMessage);
    }

    let errorMessage = document.getElementById("error-message");
    if (!errorMessage) {
        errorMessage = document.createElement("p");
        errorMessage.id = "error-message";
        successMessage.insertAdjacentElement("afterend", errorMessage);
    }

 
    const honeypot = document.createElement("input");
    honeypot.type = "checkbox";
    honeypot.name = "botcheck";
    honeypot.tabIndex = -1;
    honeypot.setAttribute("aria-hidden", "true");
    honeypot.setAttribute("autocomplete", "off");
    honeypot.style.display = "none";
    form.appendChild(honeypot);

    form.addEventListener("submit", async (event) => {
        event.preventDefault();

        successMessage.textContent = "";
        errorMessage.textContent = "";

      
        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        if (honeypot.checked) {
            successMessage.textContent = "Thank you! You're on the list.";
            form.reset();
            return;
        }

        const data = {
            access_key: ACCESS_KEY,
            subject: "New Flora Restore early access sign-up",
            from_name: "Flora Restore Website"
        };

        Array.from(form.elements).forEach((el) => {
            const key = el.name || el.id;
            if (!key || el === honeypot || el.type === "submit" || el.tagName === "BUTTON") return;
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

            if (response.ok && result.success) {
                successMessage.textContent = "Thank you! You're on the list. We'll be in touch soon.";
                form.reset();
            } else {
                throw new Error(result.message || "Submission failed");
            }
        } catch (error) {
            errorMessage.textContent = "Something went wrong. Please try again in a moment.";
            console.error("Form submission error:", error);
        } finally {
            if (submitButton) {
                submitButton.disabled = false;
                submitButton.innerHTML = originalButtonHTML;
            }
        }
    });
}
