// Helper to get users from localStorage
function getUsers() {
    return JSON.parse(localStorage.getItem("users")) || [];
}

// Helper to save users
function saveUsers(users) {
    localStorage.setItem("users", JSON.stringify(users));
}

// Signup
const signupForm = document.getElementById("signupForm");
if (signupForm) {
    signupForm.addEventListener("submit", e => {
        e.preventDefault();
        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;

        let users = getUsers();
        let existingUser = users.find(u => u.email === email);

        if (existingUser) {
            document.getElementById("signupMsg").innerText = "Email already exists!";
        } else {
            users.push({ name, email, password });
            saveUsers(users);
            document.getElementById("signupMsg").innerText = "Signup successful! Redirecting...";
            setTimeout(() => {
                window.location.href = "login.html";
            }, 1500);
        }
    });
}

// Login
const loginForm = document.getElementById("loginForm");
if (loginForm) {
    loginForm.addEventListener("submit", e => {
        e.preventDefault();
        const email = document.getElementById("loginEmail").value;
        const password = document.getElementById("loginPassword").value;

        let users = getUsers();
        let user = users.find(u => u.email === email && u.password === password);

        if (user) {
            localStorage.setItem("loggedInUser", JSON.stringify(user));
            document.getElementById("loginMsg").innerText = "Login successful! Redirecting...";
            setTimeout(() => {
                window.location.href = "index.html";
            }, 1500);
        } else {
            document.getElementById("loginMsg").innerText = "Invalid email or password!";       
        }      
    });
}

// Utility to protect orders page (if used there)
function requireAuthOrRedirect() {
    const user = JSON.parse(localStorage.getItem("loggedInUser"));
    if (!user) window.location.href = "login.html";
    return user;
}