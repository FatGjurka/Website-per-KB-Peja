document.addEventListener("DOMContentLoaded", ()=>{
    function setAuthMessage(form, message, isError=true){
        let box = form.querySelector(".auth-feedback");
        if(!box){
            box=document.createElement("p");
            box.className = "auth-feedback";
            box.style.marginTop="12px";
            box.style.fontSize="0.9rem";
            box.style.textAlign="center";
            const submitBtn = form.querySelector(".auth-button");
            form.insertBefore(box, submitBtn);
        }
        box.textContent = message;
        box.style.color = isError ? "#ff5c5c" : "#f5c400";
    }

    function isValidEmail(value){
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    }

    const fullnameInput = document.getElementById("fullname");
    const registerEmailInput = document.getElementById("register-email");
    const usernameInput = document.getElementById("username");
    const registerPasswordInput = document.getElementById("register-password");
    const confirmPasswordInput = document.getElementById("confirm-password");

    if(fullnameInput && registerEmailInput && registerPasswordInput && confirmPasswordInput){
        const registerForm = fullnameInput.closest("form");
        const termsCheckBox = registerForm.querySelector('input[name="terms"]');

        registerForm.addEventListener("submit", (e)=>{
            e.preventDefault();

            const fullname = fullnameInput.value.trim();
            const email = registerEmailInput.value.trim().toLowerCase();
            const username = usernameInput ? usernameInput.value.trim() : "";
            const password = registerPasswordInput.value;
            const confirmPassword = confirmPasswordInput.value;

            if (fullname.length < 3) {
                return setAuthMessage(registerForm, "Full name must be at least 3 characters.");
            }
            if (!isValidEmail(email)) {
                return setAuthMessage(registerForm, "Please enter a valid email address.");
            }
            if (username && !/^[a-zA-Z0-9._-]{3,20}$/.test(username)) {
                return setAuthMessage(registerForm, "Username must be 3–20 characters (letters, numbers, ., _, - only).");
            }
            if (password.length < 8 || !/[A-Z]/.test(password) || !/[0-9]/.test(password)) {
                return setAuthMessage(registerForm,"Password must be 8+ characters with at least 1 uppercase letter and 1 number.");
            }
            if (password !== confirmPassword) {
                return setAuthMessage(registerForm, "Passwords do not match.");
            }
            if (termsCheckBox && !termsCheckbox.checked) {
                return setAuthMessage(registerForm, "You must agree to the Terms and Conditions.");
            }
            const users = JSON.parse(localStorage.getItem("kbPejaUsers")) || [];

            if (users.some((u) => u.email === email)) {
                return setAuthMessage(registerForm, "An account with this email already exists.");
            }
            if (username && users.some((u) => u.username && u.username.toLowerCase() === username.toLowerCase())) {
                return setAuthMessage(registerForm, "That username is already taken.");
            }

            users.push({ fullname, email, username, password });
            localStorage.setItem("kbPejaUsers", JSON.stringify(users));

            setAuthMessage(registerForm, "Account created! Redirecting to login...", false);
            setTimeout(() => {
                window.location.href = "login.html";
            }, 1100);
        });
    }

    const loginEmailInput = document.getElementById("email");
    const loginPasswordInput = document.getElementById("password");

    if (loginEmailInput && loginPasswordInput && !fullnameInput) {
        const loginForm = loginEmailInput.closest("form");
        const rememberCheckbox = loginForm.querySelector('input[name="remember"]');
        const forgotLink = loginForm.querySelector(".forgot-password");
        let failedAttempts = 0;

        if (forgotLink) {
      forgotLink.addEventListener("click", (e) => {
        e.preventDefault();
        const enteredEmail = loginEmailInput.value.trim().toLowerCase();
        if (!enteredEmail) {
          return setAuthMessage(loginForm, "Enter your email above first to check your account.");
        }
        const users = JSON.parse(localStorage.getItem("kbPejaUsers")) || [];
        const exists = users.some((u) => u.email === enteredEmail);
        setAuthMessage(
          loginForm,
          exists
            ? "Account found. Password reset links require a backend server; register again if testing locally."
            : "No local account found with that email.",
          !exists
        );
      });
    }
      loginForm.addEventListener("submit", (e) => {
      e.preventDefault();

      if (failedAttempts >= 3) {
        return setAuthMessage(
          loginForm,
          "Too many failed login attempts. Refresh the page to try again."
        );
      }
       const email = loginEmailInput.value.trim().toLowerCase();
      const password = loginPasswordInput.value;

      if (!isValidEmail(email) || !password) {
        return setAuthMessage(loginForm, "Please enter a valid email and password.");
      }

      const users = JSON.parse(localStorage.getItem("kbPejaUsers")) || [];
      const user = users.find((u) => u.email === email && u.password === password);
        if (!user) {
        failedAttempts++;
        const left = 3 - failedAttempts;
        return setAuthMessage(
          loginForm,
          `Invalid email or password. ${left} attempt(s) remaining.`
        );
      }

      const sessionData = {
        fullname: user.fullname,
        username: user.username,
        email: user.email
      };
          if (rememberCheckbox && rememberCheckbox.checked) {
        localStorage.setItem("kbPejaSession", JSON.stringify(sessionData));
        sessionStorage.removeItem("kbPejaSession");
      } else {
        sessionStorage.setItem("kbPejaSession", JSON.stringify(sessionData));
        localStorage.removeItem("kbPejaSession");
      }

      setAuthMessage(loginForm, `Welcome back, ${user.fullname}! Redirecting...`, false);
      setTimeout(() => {
        window.location.href = "index.html";
      }, 1000);
    });
  }
  const activeSession =
    JSON.parse(localStorage.getItem("kbPejaSession")) ||
    JSON.parse(sessionStorage.getItem("kbPejaSession"));
  const loginButton = document.getElementById("loginButton");

  if (activeSession && loginButton) {
    const displayName = activeSession.username || activeSession.fullname.split(" ")[0];
    loginButton.textContent = `${displayName} (Log Out)`;
    loginButton.href = "#";
    loginButton.addEventListener("click", (e) => {
      e.preventDefault();
      localStorage.removeItem("kbPejaSession");
      sessionStorage.removeItem("kbPejaSession");
      window.location.reload();
    });
  }
});