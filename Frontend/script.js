function login(){

    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;
    let role = document.getElementById("role").value;

    if(email === "" || password === ""){
        document.getElementById("message").innerText =
        "Please fill all fields";
        return;
    }

    document.getElementById("message").style.color = "lightgreen";

    document.getElementById("message").innerText =
    `Logging in as ${role}...`;

}