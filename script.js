document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("customerForm");

  const hearSelect = document.getElementById("hearAbout");
  const otherGroup = document.getElementById("otherTextGroup");
  const otherInput = document.getElementById("otherText");

  const modal = document.getElementById("successModal");
  const modalOkBtn = document.getElementById("modalOkBtn");

  // helper: clear error state
  function clearErrors() {
    document.querySelectorAll(".form-group").forEach((group) => {
      group.classList.remove("has-error");
      const msg = group.querySelector(".error-message");
      if (msg) msg.textContent = "";
    });
  }

  function setError(groupEl, message) {
    if (!groupEl) return;
    groupEl.classList.add("has-error");
    const msg = groupEl.querySelector(".error-message");
    if (msg) msg.textContent = message;
  }

  // show / hide "Other" field
  hearSelect.addEventListener("change", () => {
    if (hearSelect.value === "other") {
      otherGroup.classList.remove("hidden");
    } else {
      otherGroup.classList.add("hidden");
      otherInput.value = "";
      // remove potential old error
      otherGroup.classList.remove("has-error");
      const msg = otherGroup.querySelector(".error-message");
      if (msg) msg.textContent = "";
    }
  });

  // modal controls
  function openModal() {
    modal.classList.add("show");
  }

  function closeModal() {
    modal.classList.remove("show");
  }

  modalOkBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    clearErrors();

    let firstErrorGroup = null;

    // 1. Get values
    const firstName = document.getElementById("firstName").value.trim();
    const lastName = document.getElementById("lastName").value.trim();

    const street1 = document.getElementById("street1").value.trim();
    const street2 = document.getElementById("street2").value.trim();
    const city = document.getElementById("city").value.trim();
    const state = document.getElementById("state").value.trim();
    const postalCode = document.getElementById("postalCode").value.trim();

    const phone = document.getElementById("phoneNumber").value.trim();
    const email = document.getElementById("email").value.trim();
    const hearAbout = hearSelect.value;

    const otherVal = otherInput.value.trim();
    const feedback = document.getElementById("feedback").value.trim();
    const suggestions = document.getElementById("suggestions").value.trim();

    // 2. Validation

    // Full name required (both)
    if (!firstName || !lastName) {
      const group = document.getElementById("fullNameGroup");
      setError(group, "This field is required.");
      firstErrorGroup = firstErrorGroup || group;
    }

    // Address – all required
    if (!street1 || !street2 || !city || !state || !postalCode) {
      const group = document.getElementById("addressGroup");
      setError(group, "This field is required.");
      firstErrorGroup = firstErrorGroup || group;
    }

    // Phone number – required & digits only
    const phoneGroup = document.getElementById("phoneGroup");
    if (!phone) {
      setError(phoneGroup, "This field is required.");
      firstErrorGroup = firstErrorGroup || phoneGroup;
    } else if (!/^\d+$/.test(phone)) {
      setError(phoneGroup, "Phone number must contain numbers only.");
      firstErrorGroup = firstErrorGroup || phoneGroup;
    }

    // Email – optional but must be valid if provided
    if (email) {
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(email)) {
        const group = document.getElementById("emailGroup");
        setError(group, "Enter a valid e-mail address.");
        firstErrorGroup = firstErrorGroup || group;
      }
    }

    // How did you hear – required
    if (!hearAbout) {
      const group = document.getElementById("hearGroup");
      setError(group, "This field is required.");
      firstErrorGroup = firstErrorGroup || group;
    }

    // If "Other" is chosen – text is required
    if (hearAbout === "other" && !otherVal) {
      const group = otherGroup;
      setError(group, "This field is required.");
      firstErrorGroup = firstErrorGroup || group;
    }

    // 3. If there are errors, scroll to the first one and stop
    if (firstErrorGroup) {
      firstErrorGroup.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    // 4. Build references array (optional)
    const references = [];

    for (let i = 1; i <= 2; i++) {
      const name = document.getElementById(`ref${i}Name`).value.trim();
      const address = document.getElementById(`ref${i}Address`).value.trim();
      const contact = document.getElementById(`ref${i}Contact`).value.trim();

      if (name || address || contact) {
        references.push({
          fullName: name,
          address: address,
          contactNumber: contact,
        });
      }
    }

    // 5. Recommendations (checkboxes)
    const recommendValues = Array.from(
      document.querySelectorAll('input[name="recommend"]:checked')
    ).map((el) => el.value);

    // 6. Build final data object
    const formData = {
      fullName: {
        firstName,
        lastName,
      },
      address: {
        street1,
        street2,
        city,
        state,
        postalCode,
      },
      phoneNumber: phone,
      email: email || null,
      hearAbout,
      otherText: hearAbout === "other" ? otherVal : null,
      feedback: feedback || null,
      suggestions: suggestions || null,
      recommendUs: recommendValues, // array of strings
      references, // array of objects
    };

    // 7. Print to console
    console.log("Form submitted:", formData);

    // 8. Show success modal
    openModal();

    // 9. Clear form
    form.reset();
    otherGroup.classList.add("hidden");
  });
});
