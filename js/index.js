// Modal functionality
function openModal() {
    const modal = document.getElementById('projectModal');
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    const modal = document.getElementById('projectModal');
    modal.classList.add('hidden');
    document.body.style.overflow = 'auto';
}

// Skill section swapping
const skillContent = {
    'HTML5': {
        title: 'HTML5 Development',
        description: 'Expert in semantic HTML5 markup, accessibility standards, and modern web structure. Specialized in creating responsive, SEO-friendly layouts with clean, maintainable code.',
        images: [
            'https://via.placeholder.com/300x200/1f2937/ffffff?text=HTML5+Project+1',
            'https://via.placeholder.com/300x200/1f2937/ffffff?text=HTML5+Project+2',
            'https://via.placeholder.com/300x200/1f2937/ffffff?text=HTML5+Project+3'
        ]
    },
    'CSS': {
        title: 'CSS & Styling',
        description: 'Advanced CSS3 techniques including Flexbox, Grid, animations, and responsive design. Experience with preprocessors like Sass and modern CSS frameworks.',
        images: [
            'https://via.placeholder.com/300x200/1f2937/ffffff?text=CSS+Project+1',
            'https://via.placeholder.com/300x200/1f2937/ffffff?text=CSS+Project+2',
            'https://via.placeholder.com/300x200/1f2937/ffffff?text=CSS+Project+3'
        ]
    },
    'JavaScript': {
        title: 'JavaScript Development',
        description: 'Full-stack JavaScript expertise including ES6+, DOM manipulation, async programming, and modern frameworks. Building interactive web applications and APIs.',
        images: [
            'https://via.placeholder.com/300x200/1f2937/ffffff?text=JS+Project+1',
            'https://via.placeholder.com/300x200/1f2937/ffffff?text=JS+Project+2',
            'https://via.placeholder.com/300x200/1f2937/ffffff?text=JS+Project+3'
        ]
    },
    'Node.js': {
        title: 'Node.js Backend',
        description: 'Server-side JavaScript development with Node.js, Express, and MongoDB. Building scalable APIs, microservices, and full-stack applications.',
        images: [
            'https://via.placeholder.com/300x200/1f2937/ffffff?text=Node+Project+1',
            'https://via.placeholder.com/300x200/1f2937/ffffff?text=Node+Project+2',
            'https://via.placeholder.com/300x200/1f2937/ffffff?text=Node+Project+3'
        ]
    },
    'React': {
        title: 'React Development',
        description: 'Modern React development with hooks, context, and functional components. Experience with Redux, React Router, and building component libraries.',
        images: [
            'https://via.placeholder.com/300x200/1f2937/ffffff?text=React+Project+1',
            'https://via.placeholder.com/300x200/1f2937/ffffff?text=React+Project+2',
            'https://via.placeholder.com/300x200/1f2937/ffffff?text=React+Project+3'
        ]
    },
    'Git': {
        title: 'Version Control',
        description: 'Expert Git workflow including branching strategies, code reviews, and collaborative development. Experience with Git hooks and CI/CD pipelines.',
        images: [
            'https://via.placeholder.com/300x200/1f2937/ffffff?text=Git+Project+1',
            'https://via.placeholder.com/300x200/1f2937/ffffff?text=Git+Project+2',
            'https://via.placeholder.com/300x200/1f2937/ffffff?text=Git+Project+3'
        ]
    },
    'Github': {
        title: 'GitHub & Collaboration',
        description: 'GitHub workflow mastery including pull requests, issue tracking, and project management. Open source contributions and team collaboration.',
        images: [
            'https://via.placeholder.com/300x200/1f2937/ffffff?text=GitHub+Project+1',
            'https://via.placeholder.com/300x200/1f2937/ffffff?text=GitHub+Project+2',
            'https://via.placeholder.com/300x200/1f2937/ffffff?text=GitHub+Project+3'
        ]
    }
};

function showSkillContent(skill) {
    const content = skillContent[skill];
    const skillDetail = document.getElementById('skillDetail');
    
    if (content && skillDetail) {
        skillDetail.innerHTML = `
            <h3 class="text-2xl font-bold text-orange-500">${content.title}</h3>
            <p class="text-gray-300 leading-relaxed">
                ${content.description}
            </p>
            <div class="flex flex-wrap gap-8 text-center mt-6">
                <div>
                    <p class="text-2xl font-bold text-orange-500">5+</p>
                    <p class="text-sm text-gray-400">Years Experience</p>
                </div>
                <div>
                    <p class="text-2xl font-bold text-orange-500">50+</p>
                    <p class="text-sm text-gray-400">Projects Completed</p>
                </div>
                <div>
                    <p class="text-2xl font-bold text-orange-500">95%</p>
                    <p class="text-sm text-gray-400">Success Rate</p>
                </div>
            </div>
            <div class="space-y-4 mt-8">
                <h4 class="text-lg font-semibold text-white">Sample Projects</h4>
                <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                    ${content.images.map(img => `
                        <div class="bg-gray-800 rounded-lg overflow-hidden hover:scale-105 transition duration-300">
                            <img src="${img}" alt="Project" class="w-full h-32 object-cover" />
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    }
}

// Initialize event listeners when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Add click handlers to skill buttons
    const skillButtons = document.querySelectorAll('.skill-btn');
    skillButtons.forEach(button => {
        button.addEventListener('click', function() {
            const skill = this.textContent.trim();
            showSkillContent(skill);
            // Update active state
            skillButtons.forEach(btn => btn.classList.remove('bg-orange-500'));
            this.classList.add('bg-orange-500');
        });
    });
    // Set default active skill (optional: HTML5)
    if (skillButtons.length > 0) {
        skillButtons[0].click();
    }

    // Modal event listeners
    const modal = document.getElementById('projectModal');
    if (modal) {
        // Close modal when clicking outside
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                closeModal();
            }
        });

        // Close modal with escape key
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
                closeModal();
            }
        });
    }
}); 