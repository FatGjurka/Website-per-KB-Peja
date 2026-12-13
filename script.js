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