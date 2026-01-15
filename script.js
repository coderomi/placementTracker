const cardContainer = document.getElementById("companyCards");

const collegeContainer = document.getElementById("collegeCards");
// This is for Job
const jobrolesContainer = document.getElementById("jobrolesCards");
const searchInput = document.getElementById("searchInput");


const studentContainer = document.getElementById("studentCards");



let companies = [];

let colleges = [];
let jobRoles = []; // array to store data
let student = [];

async function loadCompanies() {
    const response = await fetch("https://placementstracker-4.onrender.com/api/companies");
    const data = await response.json();

    companies = data;
    console.log(companies);

    cardContainer.innerHTML = ""; // clear previous cards

    companies.forEach(company => {
        const card = document.createElement("div");
        card.className = "card";

        card.innerHTML = `
            <h3>${company.name}</h3>
           
            ${company.industry ? `<span class="badge">${company.industry}</span>` : ""}
        `;

        cardContainer.appendChild(card);
    });
}




async function loadCollege() {
    const response = await fetch("https://placementstracker-4.onrender.com/api/colleges");
    const colleges = await response.json();

    collegeContainer.innerHTML = "";

    if (colleges.length === 0) {
        const message = document.createElement("p");
        message.textContent = "No college data available.";
        message.style.textAlign = "center";
        message.style.fontSize = "18px";
        message.style.color = "#333";
        collegeContainer.appendChild(message);
        return;
    }

    colleges.map(college => {
        const card = document.createElement("div");
        card.className = "card";

        // Departments as comma separated
        const departments = college.departments ? college.departments.join(", ") : "N/A";

        // Create a badge for type
        const typeBadge = `<span class="badge-type">${college.type}</span>`;

        card.innerHTML = `
            <h3>${college.name}</h3>
            ${typeBadge}
            <p><strong>Affiliated to:</strong> ${college.affiliated_to}</p>
            <p><strong>Established:</strong> ${college.established_year}</p>
            <p><strong>City:</strong> ${college.location.city}</p>
            <p><strong>Total Students:</strong> ${college.total_students}</p>
            <p><strong>Departments:</strong> ${departments}</p>
        `;

        collegeContainer.appendChild(card);
    });
}




async function loadJobRoles() {
    // Sample data
    jobRoles = [
        { "role_id": "ROLE001", "title": "Software Engineer" },
        { "role_id": "ROLE002", "title": "System Engineer" },
        { "role_id": "ROLE003", "title": "Associate Developer" },
        { "role_id": "ROLE004", "title": "Data Analyst" }
    ];

    displayJobs(jobRoles); // show all jobs initially
}

// Function to render cards
function displayJobs(data) {
    jobrolesContainer.innerHTML = "";

    data.forEach(job => {
        const card = document.createElement("div");
        card.className = "card";

        card.innerHTML = `
            <h3>${job.title}</h3>
            <p><strong>Role ID:</strong> ${job.role_id}</p>
        `;

        jobrolesContainer.appendChild(card);
    });
}

// Search functionality
searchInput.addEventListener("keyup", () => {
    const searchValue = searchInput.value.toLowerCase();

    const filteredJobs = jobRoles.filter(job =>
        job.title.toLowerCase().includes(searchValue) ||
        job.role_id.toLowerCase().includes(searchValue)
    );

    displayJobs(filteredJobs); // ✅ correct call
});

// Load data when page loads
loadJobRoles();


// Load jobs on page load




async function loadStudent() {
    const response = await fetch("https://placementstracker-4.onrender.com/api/students");
    students = await response.json();

    displayStudents(students);
}
function displayStudents(data) {
    studentContainer.innerHTML = "";

    data.forEach(student => {
        const card = document.createElement("div");
        card.className = "card student-card";

        const programmingSkills = student.skills?.programming?.join(", ") || "N/A";
        const databaseSkills = student.skills?.databases?.join(", ") || "N/A";
        const toolSkills = student.skills?.tools?.join(", ") || "N/A";

        const placementBadge =
            student.placement_status === "Placed"
                ? '<span class="badge-success">Placed</span>'
                : '<span class="badge-warning">Not Placed</span>';

        card.innerHTML = `
            <div class="student-image">
                <img src="${student.personal_info.profile_image}" 
                     alt="${student.personal_info.full_name}">
            </div>

            <h3>${student.personal_info.full_name}</h3>

            <p><strong>Gender:</strong> ${student.personal_info.gender}</p>
            <p><strong>DOB:</strong> ${student.personal_info.date_of_birth}</p>
            <p><strong>College ID:</strong> ${student.academic_info.college_id}</p>
            <p><strong>Department:</strong> ${student.academic_info.department}</p>
            <p><strong>Degree:</strong> ${student.academic_info.degree}</p>
            <p><strong>Graduation Year:</strong> ${student.academic_info.graduation_year}</p>
            <p><strong>CGPA:</strong> ${student.academic_info.cgpa}</p>
            <p><strong>Backlogs:</strong> ${student.academic_info.backlogs}</p>
            <p><strong>Programming:</strong> ${programmingSkills}</p>
            <p><strong>Databases:</strong> ${databaseSkills}</p>
            <p><strong>Tools:</strong> ${toolSkills}</p>
            <p><strong>Status:</strong> ${placementBadge}</p>
        `;

        studentContainer.appendChild(card);
    });
}
searchInput.addEventListener("keyup", () => {
    const value = searchInput.value.toLowerCase();

    const filteredStudents = students.filter(student =>
        student.personal_info.full_name.toLowerCase().includes(value) ||
        student.academic_info.department.toLowerCase().includes(value) ||
        student.academic_info.college_id.toLowerCase().includes(value) ||
        student.placement_status.toLowerCase().includes(value)
    );

    displayStudents(filteredStudents);
});








loadCompanies();
loadCollege();
loadJobRoles();
loadStudent();
