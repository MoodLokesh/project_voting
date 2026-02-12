// -------- REGISTRATION PAGE --------
document.addEventListener("DOMContentLoaded", function () {

    const regForm = document.getElementById("registrationForm");

    if (regForm) {
        regForm.addEventListener("submit", function (e) {
            e.preventDefault();

            const voterData = {
                name: document.getElementById("fullName").value,
                voterId: document.getElementById("username").value,
                constituency: document.getElementById("constituency").value
            };

            localStorage.setItem("voterData", JSON.stringify(voterData));

            alert("Registration Successful");
            window.location.href = "login.html";
        });
    }

});


// -------- LOGIN PAGE --------
document.addEventListener("DOMContentLoaded", function () {

    /* ================= REGISTRATION LOGIC ================= */
    const registrationForm = document.getElementById("registrationForm");
    if (registrationForm) {
        registrationForm.addEventListener("submit", function (e) {
            e.preventDefault();

            // Example registration storage
            const voterData = {
                voterId: document.getElementById("regUsername").value,
                password: document.getElementById("regPassword").value
            };

            localStorage.setItem("voterData", JSON.stringify(voterData));

            alert("Registration successful!");
            window.location.href = "login.html";
        });
    }

    /* ================= LOGIN LOGIC (ADD HERE) ================= */
    const loginForm = document.getElementById("loginForm");

    if (loginForm) {
        loginForm.addEventListener("submit", function (e) {
            e.preventDefault();

            const username = document.getElementById("loginUsername").value.trim();
            const password = document.getElementById("loginPassword").value.trim();

            const storedUser = JSON.parse(localStorage.getItem("voterData"));

            if (!storedUser) {
                alert("You are not registered. Please register first.");
                return;
            }

            if (username !== storedUser.voterId || password !== storedUser.password) {
                alert("Invalid credentials. Please check your Voter ID or Password.");
                return;
            }

            alert("Login successful!");
            window.location.href = "voting.html";
        });
    }

    /* ================= VOTING LOGIC (OPTIONAL) ================= */
    const voteForm = document.getElementById("voteForm");
    if (voteForm) {
        voteForm.addEventListener("submit", function (e) {
            e.preventDefault();
            alert("Vote submitted successfully!");
        });
    }
});

    // -------- REGISTRATION REDIRECT --------
    const regForm = document.getElementById("registrationForm");
    if (regForm) {
        regForm.addEventListener("submit", function (e) {
            e.preventDefault();
            alert("Registration Successful (Demo)");
            window.location.href = "login.html";
        });
    }

    // -------- LOGIN REDIRECT --------
    const loginForm = document.getElementById("loginForm");
    if (loginForm) {
        loginForm.addEventListener("submit", function (e) {
            e.preventDefault();

            const otp = document.getElementById("otp").value;
            const captchaInput = document.getElementById("captchaInput").value;
            const captchaText = document.getElementById("captchaText").innerText;

            if (otp !== "123456") {
                alert("Invalid OTP");
                return;
            }

            if (captchaInput !== captchaText) {
                alert("Invalid Captcha");
                return;
            }

            alert("Login Successful");
            window.location.href = "voting.html"; // ✅ REDIRECT TO VOTING PAGE
        });
    }

// -------- VOTING PAGE --------
const voterData = JSON.parse(localStorage.getItem("voterData"));

if (voterData && document.getElementById("voterName")) {
    document.getElementById("voterName").textContent = voterData.name;
    document.getElementById("voterId").textContent = voterData.voterId;
    document.getElementById("voterConstituency").textContent = voterData.constituency;
}

// Optional: handle vote submit
const voteForm = document.getElementById("voteForm");
if (voteForm) {
    voteForm.addEventListener("submit", function (e) {
        e.preventDefault();
        alert("Vote Submitted Successfully (Demo)");
    });
}

