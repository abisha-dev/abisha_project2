const correctUser = "abisha@gmail.com";
const correctPass = "12345";


function togglePassword() {
    let pass = document.getElementById("password");
    pass.type = pass.type === "password" ? "text" : "password";
}


document.getElementById("loginForm").addEventListener("submit", function (e) {
    e.preventDefault();

    let user = document.getElementById("Email").value.trim();
    let pass = document.getElementById("password").value.trim();

    if (user === correctUser && pass === correctPass) {
        alert("Login Successful! ");
    } else {
        alert("Login Failed ! Wrong Email or Password");
    }
});
