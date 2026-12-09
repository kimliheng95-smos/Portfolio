
// Skills
let skills = [
    "HTML5", "CSS3", "JavaScript", "Bootstrap",
    "Angular", "React", "Flutter", "Dart",
    "Java", "Spring Boot", "PHP", "Laravel",
    "MySQL", "PostgreSQL", "Firebase", "REST API"
];

let skillList = document.getElementById("skill-list");

skills.forEach(skill => {
    skillList.innerHTML += `
        <div class="col-6 col-md-3">
            <div class="skill-card">${skill}</div>
        </div>
    `;
});


// Projects
let projects = [
    {
        name: "LH Store",
        description: "E-Commerce website project.",
        tech: "HTML, CSS, JavaScript"
    },
    {
        name: "Cravingly",
        description: "Food ordering mobile application.",
        tech: "Flutter, Dart, Firebase"
    },
    {
        name: "Khmer Card Arena",
        description: "Online Cambodian card game.",
        tech: "Angular, Spring Boot"
    },
    {
        name: "Enterprise E-Commerce",
        description: "General store management system.",
        tech: "Angular, Spring Boot, PostgreSQL"
    }
];

let projectList = document.getElementById("project-list");

projects.forEach(project => {
    projectList.innerHTML += `
        <div class="col-md-6">
            <div class="project-card">
                <h4>${project.name}</h4>
                <p>${project.description}</p>
                <small>${project.tech}</small>
            </div>
        </div>
    `;
});


// Certificates
let certificates = [
    "Angular Developer",
    "JavaScript",
    "PHP & Laravel",
    "Spring Boot",
    "Backend Development",
    "REST API",
    "API Design & Integration",
    "Database Design",
    "MySQL",
    "MySQL Advanced",
    "PostgreSQL",
    "SQL",
    "HTML & CSS",
    "TypeScript",
    "Java",
    "Python",
    "React.js",
    "Next.js",
    "Node.js"
];

let certificateList = document.getElementById("certificate-list");

certificates.forEach(certificate => {
    certificateList.innerHTML += `
        <div class="col-6 col-md-4">
            <div class="certificate-card">
                <i class="bi bi-award"></i>
                <h6>${certificate}</h6>
            </div>
        </div>
    `;
});


// Contact Form

// Contact Form
let contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("message").value;

    let formStatus = document.getElementById("form-status");

    formStatus.innerText = "Sending message...";

    try {
        let response = await fetch("http://localhost:3000/api/contact", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name: name,
                email: email,
                message: message
            })
        });

        let result = await response.json();

        formStatus.innerText = result.message;

        if (response.ok) {
            contactForm.reset();
        }

    } catch (error) {
        formStatus.innerText = "Cannot connect to server. Please try again.";
    }
});
