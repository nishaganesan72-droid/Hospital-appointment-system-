
// REGISTER FORM
const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const fields = registerForm.querySelectorAll("input");

        const user = {
            name: fields[0].value,
            email: fields[1].value.trim().toLowerCase(),
            phone: fields[2].value,
            password: fields[3].value
        };

        const confirmPassword = fields[4].value;

        if (user.password !== confirmPassword) {
            alert("Passwords do not match!");
            return;
        }

        const existingUser = JSON.parse(
            localStorage.getItem("registeredUser")
        );

        if (existingUser && existingUser.email === user.email) {
            alert("Email already registered!");
            return;
        }

        localStorage.setItem(
            "registeredUser",
            JSON.stringify(user)
        );

        alert("Registration Successful!");
document.querySelector(".register-container").style.display = "none";
registerForm.reset();

document.querySelector(".register-container").style.display = "none";
document.querySelector(".login-container").style.display = "block";
    });
}

// LOGIN FORM
const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const fields = loginForm.querySelectorAll("input");

        const savedUser = JSON.parse(
            localStorage.getItem("registeredUser")
        );

        if (!savedUser) {
            alert("Please register first!");
            return;
        }

        if (
            fields[0].value === savedUser.email &&
            fields[1].value === savedUser.password
        ) {
            alert("Login Successful!");
            loginForm.reset();
            document.querySelector(".login-container").style.display = "none";
document.getElementById("homePage").style.display = "block";
        } else {
            alert("Invalid Email or Password!");
        }
    });
}

// APPOINTMENT FORM
const appointmentForm = document.getElementById("appointmentForm");
const appointmentDetails = document.getElementById("appointmentDetails");

function showAppointments() {
    const saved = JSON.parse(localStorage.getItem("appointments")) || [];

    if (!appointmentDetails) return;

    if (saved.length === 0) {
        appointmentDetails.innerHTML =
            "<p>No appointments booked yet.</p>";
        return;
    }

    appointmentDetails.innerHTML = saved.map((a, index) => `
        <div class="appointment-card">
            <h3>Appointment ${index + 1}</h3>
            <p>Patient: ${a.name}</p>
            <p>Doctor: ${a.doctor}</p>
            <p>Date: ${a.date}</p>
            <p>Time: ${a.time}</p>
            <p>Status: Pending</p>
            <button onclick="cancelAppointment(${index})">
                Cancel Appointment
            </button>
        </div>
    `).join("");
}

if (appointmentForm) {
    appointmentForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const fields = appointmentForm.querySelectorAll("input, select");

        const appointment = {
            name: fields[0].value,
            doctor: fields[1].value,
            date: fields[2].value,
            time: fields[3].value
        };

        const saved = JSON.parse(localStorage.getItem("appointments")) || [];

        saved.push(appointment);

        localStorage.setItem("appointments", JSON.stringify(saved));

        alert("Appointment Booked Successfully!");

        appointmentForm.reset();
        showAppointments();
    });
}

// CANCEL APPOINTMENT
function cancelAppointment(index) {
    const saved = JSON.parse(localStorage.getItem("appointments")) || [];

    saved.splice(index, 1);

    localStorage.setItem("appointments", JSON.stringify(saved));

    alert("Appointment Cancelled Successfully!");

    showAppointments();
}

// DOCTOR SEARCH
function searchDoctors() {
    const searchInput = document.getElementById("doctorSearch").value.toLowerCase();

    const doctors = document.querySelectorAll(".doctor-card");

    doctors.forEach(function(doctor) {
        const doctorName = doctor.innerText.toLowerCase();

        doctor.style.display = doctorName.includes(searchInput)
            ? "block"
            : "none";
    });
}

// LOAD APPOINTMENTS
showAppointments();
// LOGOUT
function logout() {
    homePage.style.display = "none";
    registerContainer.style.display = "block";

    alert("Logged Out Successfully!");
}