document.addEventListener("DOMContentLoaded", () => {
    const registerBtn = document.querySelector(".register-submit");
    const loginBtn = document.querySelector(".login-submit");
    const logoutBtn = document.querySelector(".logout-btn");
  
    // ✅ **Check if user is logged in**
    checkUserSession();
  
    // 📝 **Handle Registration**
    if (registerBtn) {
      registerBtn.addEventListener("click", () => {
        const name = document.getElementById("reg-name").value.trim();
        const email = document.getElementById("reg-email").value.trim();
        const password = document.getElementById("reg-password").value;
        const confirmPassword = document.getElementById("reg-confirm-password").value;
  
        if (!name || !email || !password || !confirmPassword) {
          alert("❌ Please fill all fields.");
          return;
        }
  
        if (password !== confirmPassword) {
          alert("❌ Passwords do not match!");
          return;
        }
  
        registerBtn.disabled = true; // Prevent multiple clicks
  
        fetch("http://localhost:3000/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, email, password }),
        })
          .then((response) => response.json())
          .then((data) => {
            alert(data.message);
            if (data.success) {
              window.location.href = "login.html"; // Redirect after successful registration
            }
          })
          .catch((error) => {
            console.error("❌ Registration Error:", error);
            alert("❌ Registration failed. Try again.");
          })
          .finally(() => {
            registerBtn.disabled = false; // Re-enable button
          });
      });
    }
  
    // 🔑 **Handle Login**
    if (loginBtn) {
      loginBtn.addEventListener("click", () => {
        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;
  
        if (!email || !password) {
          alert("❌ Please enter email and password.");
          return;
        }
  
        loginBtn.disabled = true; // Prevent multiple clicks
  
        fetch("http://localhost:3000/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password }),
        })
          .then((response) => response.json())
          .then((data) => {
            alert(data.message);
            if (data.success) {
              localStorage.setItem("user", JSON.stringify(data.user)); // Store user session
              window.location.href = "home.html"; // Redirect to home page
            }
          })
          .catch((error) => {
            console.error("❌ Login Error:", error);
            alert("❌ Login failed. Check credentials.");
          })
          .finally(() => {
            loginBtn.disabled = false; // Re-enable button
          });
      });
    }
  
    // 🚪 **Handle Logout**
    if (logoutBtn) {
      logoutBtn.addEventListener("click", () => {
        localStorage.removeItem("user"); // Remove session
        alert("✅ Logged out successfully!");
        window.location.href = "login.html"; // Redirect to login page
      });
    }
  });
  
  // 🔍 **Check User Session**
  function checkUserSession() {
    const user = localStorage.getItem("user");
    if (user) {
      console.log("✅ User logged in:", JSON.parse(user));
    } else {
      console.log("🔴 No user logged in.");
    }
  }
  
  // Function to open the login modal
function openLogin() {
    document.getElementById("loginModal").style.display = "block";
}

// Function to close the login modal
function closeLogin() {
    document.getElementById("loginModal").style.display = "none";
}

// Function to open the register modal
function openRegister() {
    document.getElementById("registerModal").style.display = "block";
}

// Function to close the register modal
function closeRegister() {
    document.getElementById("registerModal").style.display = "none";
}

// Function to switch between Login and Register modals
function switchToRegister() {
    closeLogin();
    openRegister();
}

function switchToLogin() {
    closeRegister();
    openLogin();
}

// 🔐 Restrict Access to Protected Pages (Prevent Flashing)
function restrictAccess() {
  const user = localStorage.getItem("user");
  const protectedPages = ["home.html", "resource.html", "tracking.html", "about.html"];

  // Get current page name
  const currentPage = window.location.pathname.split("/").pop();

  // If the user is NOT logged in and tries to access a protected page
  if (!user && protectedPages.includes(currentPage)) {
    // Stop rendering immediately before page loads
    document.body.innerHTML = ""; 

    // Show alert and redirect
    setTimeout(() => {
      alert("❌ Access Denied! Please log in first.");
      window.location.replace("main.html"); // Redirect to login page
    }, 0);
  }
}

// Run restriction check before page fully loads
restrictAccess();




// 🚪 Handle User Logout
function logoutUser() {
  localStorage.removeItem("user"); // Remove user session
  alert("✅ Logged out successfully!");
  window.location.href = "main.html"; // Redirect to login page
}

// Ensure logout button works (if exists)
document.addEventListener("DOMContentLoaded", () => {
  const logoutBtn = document.querySelector(".logout-btn");
  if (logoutBtn) {
      logoutBtn.addEventListener("click", logoutUser);
  }
});
