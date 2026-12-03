document.documentElement.classList.add("js");

document.querySelectorAll('[data-bs-toggle="collapse"]').forEach((toggle) => {
  const target = document.getElementById(toggle.getAttribute("aria-controls"));
  if (!target) return;
  toggle.addEventListener("click", (event) => {
    event.preventDefault();
    const expanded = target.classList.toggle("show");
    toggle.setAttribute("aria-expanded", String(expanded));
  });
});

document.querySelectorAll("[data-copy]").forEach((button) => {
  button.addEventListener("click", async () => {
    const code = document.getElementById(button.dataset.copy);
    const status = document.getElementById("copy-status");
    try {
      await navigator.clipboard.writeText(code.textContent);
      button.textContent = "Copied";
      status.textContent = `${button.getAttribute("aria-label")} done.`;
      setTimeout(() => { button.textContent = "Copy"; }, 2000);
    } catch {
      status.textContent = "Select and copy the commands.";
      const range = document.createRange();
      range.selectNodeContents(code);
      window.getSelection().removeAllRanges();
      window.getSelection().addRange(range);
    }
  });
});
