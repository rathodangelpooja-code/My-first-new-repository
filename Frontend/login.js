console.log("JS Connected 🚀");
document.addEventListener("DOMContentLoaded", () => {

    console.log("JS Loaded Successfully");

    const loginBtn = document.getElementById("loginBtn");

    if (!loginBtn) {
        console.error("Button with ID 'loginBtn' NOT FOUND");
        return;
    }

    loginBtn.addEventListener("click", async () => {

        console.log("Login button clicked");

        const email = document.getElementById("email")?.value;
        const password = document.getElementById("password")?.value;
        const role = document.getElementById("role")?.value;

        console.log(email, password, role);

        try {

            const response = await fetch("http://localhost:5000/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    email,
                    password,
                    role
                })
            });

            console.log("Response received");

            const data = await response.json();

            console.log("SERVER DATA:", data);

            if (data.success === true) {

                alert("Login Success");

                window.location.href =
                    "http://127.0.0.1:5500/CampusBridgee/Frontend/dashboard.html";

            } else {

                alert(data.message || "Login Failed");

            }

        } catch (error) {

            console.error("FULL ERROR:", error);

            alert("Backend connection failed");

        }

    });

});