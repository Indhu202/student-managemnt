function login() {
    let studentID = document.getElementById("studentID").value;
    let password = document.getElementById("password").value;

    if (studentID === "student123" && password === "12345") {
        window.location.href = "dashboard.html";
    } else {
        alert("Invalid Student ID or Password");
    }
}