// Projects data
const projects = [
    {
        title: "Portfolio Website",
        tech: "HTML5 • CSS3 • JavaScript • Tailwind CSS",
        description: "A modern, responsive portfolio website showcasing my skills and projects. Built with vanilla HTML, CSS, and JavaScript using Tailwind CSS for styling.",
        features: [
            "Responsive design for all devices",
            "Interactive skill section",
            "Contact modal functionality",
            "Multi-page navigation"
        ],
        repoUrl: "https://github.com/octocat/Hello-World",
        demoUrl: "https://example.com/portfolio",
        iframeSrc: "https://github.com/octocat/Hello-World"
    },
    {
        title: "E-Commerce Platform",
        tech: "React • Node.js • MongoDB • Express",
        description: "A full-stack e-commerce platform with user authentication, product management, and payment integration. Features include shopping cart, order tracking, and admin dashboard.",
        features: [
            "User authentication & authorization",
            "Product catalog with search",
            "Shopping cart functionality",
            "Payment processing integration"
        ],
        repoUrl: "https://github.com/octocat/Hello-World",
        demoUrl: "https://example.com/ecommerce",
        iframeSrc: "https://github.com/octocat/Hello-World"
    },
    {
        title: "Task Management App",
        tech: "React • TypeScript • Firebase • Material-UI",
        description: "A collaborative task management application with real-time updates, drag-and-drop functionality, and team collaboration features. Built with React and Firebase.",
        features: [
            "Real-time collaboration",
            "Drag-and-drop interface",
            "Task categorization",
            "Progress tracking"
        ],
        repoUrl: "https://github.com/octocat/Hello-World",
        demoUrl: "https://example.com/taskapp",
        iframeSrc: "https://github.com/octocat/Hello-World"
    }
];

let currentProjectIndex = 0;

// Update project display
function updateProjectDisplay() {
    const project = projects[currentProjectIndex];
    
    // Update project info
    document.getElementById('projectTitle').textContent = project.title;
    document.getElementById('projectTech').textContent = project.tech;
    document.getElementById('projectDescription').textContent = project.description;
    
    // Update features list
    const featuresList = document.querySelector('ul');
    featuresList.innerHTML = project.features.map(feature => 
        `<li class="flex items-center space-x-2">
            <div class="w-2 h-2 bg-orange-500 rounded-full"></div>
            <span>${feature}</span>
        </li>`
    ).join('');
    
    // Update links
    document.getElementById('projectLink').href = project.repoUrl;
    document.getElementById('projectDemo').href = project.demoUrl;
    
    // Update iframe
    document.getElementById('projectFrame').src = project.iframeSrc;
    
    // Update counter
    document.getElementById('projectCounter').textContent = `Project ${currentProjectIndex + 1} of ${projects.length}`;
}

// Navigation functions
function nextProject() {
    currentProjectIndex = (currentProjectIndex + 1) % projects.length;
    updateProjectDisplay();
}

function previousProject() {
    currentProjectIndex = (currentProjectIndex - 1 + projects.length) % projects.length;
    updateProjectDisplay();
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    updateProjectDisplay();
    
    // Add keyboard navigation
    document.addEventListener('keydown', function(e) {
        if (e.key === 'ArrowLeft') {
            previousProject();
        } else if (e.key === 'ArrowRight') {
            nextProject();
        }
    });
}); 