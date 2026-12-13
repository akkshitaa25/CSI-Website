(() => {
  const form = document.getElementById("contact-form");
  if (!form) return;
  const status = document.getElementById("contact-status");
  const submit = document.getElementById("contact-submit");
  const originalButton = submit ? submit.innerHTML : "";
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    if (submit) { submit.disabled = true; submit.innerHTML = "Sending… <span aria-hidden=\"true\">↗</span>"; }
    if (status) { status.className = "form-note"; status.textContent = "Sending your message securely…"; }
    try {
      const response = await fetch(form.action, { method: "POST", body: new FormData(form), headers: { "Accept": "application/json" } });
      let result = {}; try { result = await response.json(); } catch (_) {}
      if (!response.ok || result.success === false || result.success === "false" || result.success === 0) throw new Error(result.message || "The form service could not accept the message.");
      form.reset();
      if (status) { status.className = "form-note form-status-success"; status.textContent = "Thanks! Your message has been submitted to CSI VIT Chennai."; }
      if (submit) { submit.innerHTML = "Message sent <span aria-hidden=\"true\">✓</span>"; submit.disabled = false; }
    } catch (error) {
      if (status) { status.className = "form-note form-status-error"; status.textContent = "Sorry, your message could not be sent right now. Please try again, or email csi.vitc@gmail.com directly."; }
      if (submit) { submit.disabled = false; submit.innerHTML = originalButton; }
    }
  });
})();
