// Project details data
const projectDetails = {
    "project1": {
        title: "Personal Blog",
        description: "A responsive blog website built with HTML, CSS, and JavaScript. Features include post creation, editing, and interactive comments.",
        link: "#"
    },
    "project2": {
        title: "Weather App",
        description: "Weather forecast app using open weather API and JavaScript. Displays current conditions and 5-day forecast for any city.",
        link: "#"
    }
};

// Show project details in modal
function showProjectDetails(projectId) {
    const details = projectDetails[projectId];
    if (details) {
        document.getElementById('modal-body').innerHTML = `
            <h3>${details.title}</h3>
            <p>${details.description}</p>
            <a href="${details.link}" target="_blank">See more</a>
        `;
        document.getElementById('project-details').style.display = "block";
    }
}

// Close modal
function closeModal() {
    document.getElementById('project-details').style.display = "none";
}

// Contact form handler
document.getElementById('contactForm').addEventListener('submit', function(e){
    e.preventDefault();
    document.getElementById('formMessage').textContent = "Thank you for contacting me!";
    this.reset();
});

// Close modal when clicking outside the modal content
window.onclick = function(event) {
    const modal = document.getElementById('project-details');
    if (event.target == modal) {
        closeModal();
    }
}