document.addEventListener("DOMContentLoaded",()=>{
    const USERS_KEY="kbPejaUsers";
    const SESSION_KEY="kbPejaSession";
    const LOCKOUT_KEY="kbPejaLoginLockout";
    const MAX_ATTEMPTS=3;
    const LOCKOUT_SECONDS=30;

    function getUsers(){
        try{
            return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
        } catch{
            return [];
        }
    }

    function saveUsers(users){
        localStorage.setItem(USERS_KEY, JSON.stringify(users));
    }

    function isValidEmail(value){
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    }
})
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