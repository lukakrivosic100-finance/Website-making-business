(function () {
  "use strict";
  const form = document.getElementById("loginForm");
  const button = document.getElementById("loginButton");
  const error = document.getElementById("loginError");
  const username = document.getElementById("username");
  const pin = document.getElementById("pin");

  if (!form || !button || !error || !username || !pin) return;

  let busy = false;
  async function signIn(event) {
    if (event) event.preventDefault();
    if (busy) return;
    error.textContent = "";
    if (!/^\\d{6,12}$/.test(pin.value)) {
      error.textContent = "Please enter your 6–12 digit PIN.";
      pin.focus();
      return;
    }

    busy = true;
    button.disabled = true;
    button.textContent = "Signing in…";
    try {
      const response = await fetch("https://gquuoabsmfjroswckzka.supabase.co/functions/v1/admin-api", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "apikey": "sb_publishable_yjZ1fDtVIWfwjJazteKWsQ_Yxl2-bGK"
        },
        body: JSON.stringify({
          action: "login",
          username: username.value.trim(),
          pin: pin.value
        })
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || !result.session) {
        throw new Error(result.error || "Sign-in failed. Please check your details and try again.");
      }
      sessionStorage.setItem("pex_admin_session", result.session);
      error.textContent = "Signed in. Opening your dashboard…";
      window.location.reload();
    } catch (err) {
      error.textContent = err && err.message
        ? err.message
        : "Could not connect to the admin service. Please try again.";
      busy = false;
      button.disabled = false;
      button.textContent = "Sign in";
    }
  }

  form.addEventListener("submit", signIn);
  button.addEventListener("click", signIn);
})();