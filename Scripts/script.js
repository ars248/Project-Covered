/* DEVELOPER: Aditya Sharma, IS117-003, Fall 2026 */

/* DEVELOPER: Aditya Sharma, IS117-003, Fall 2026 */
document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("#contact-form");
  const status = document.querySelector("#form-status");
  if (form && status) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      status.textContent = "Thank you for reaching out. This student-project form is a demonstration and does not send your message to a server.";
      status.classList.remove("d-none");
      form.reset();
    });
  }
  document.querySelectorAll("[data-current-year]").forEach((el) => {
    el.textContent = new Date().getFullYear();
  });
});
