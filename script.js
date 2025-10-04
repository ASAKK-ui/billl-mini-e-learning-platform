// Sample course data
const coursesData = [
    {
        id: 1,
        title: "JavaScript Fundamentals",
        description: "Learn the basics of JavaScript programming language including variables, functions, loops, and objects. Perfect for beginners who want to start their programming journey.",
        duration: "4 weeks",
        lessons: [
            {
                id: 1,
                title: "Introduction to JavaScript",
                content: "Overview of JavaScript, its history, and basic syntax.",
                completed: false
            },
            {
                id: 2,
                title: "Variables and Data Types",
                content: "Understanding variables, let, const, var, and different data types.",
                completed: false
            },
            {
                id: 3,
                title: "Functions",
                content: "How to create and use functions, parameters, and return values.",
                completed: false
            },
            {
                id: 4,
                title: "Loops and Conditionals",
                content: "Working with if/else statements, for loops, while loops, and switch cases.",
                completed: false
            },
            {
                id: 5,
                title: "Objects and Arrays",
                content: "Creating objects, accessing properties, and working with arrays.",
                completed: false
            }
        ],
        completed: false
    },
    {
        id: 2,
        title: "HTML & CSS Basics",
        description: "Master the fundamentals of web development with HTML structure and CSS styling. Learn to build responsive and beautiful websites from scratch.",
        duration: "3 weeks",
        lessons: [
            {
                id: 1,
                title: "HTML Structure",
                content: "Understanding HTML tags, elements, and semantic HTML.",
                completed: false
            },
            {
                id: 2,
                title: "CSS Styling",
                content: "Introduction to CSS, selectors, and basic styling properties.",
                completed: false
            },
            {
                id: 3,
                title: "Flexbox Layout",
                content: "Master the CSS Flexbox model for modern layouts.",
                completed: false
            },
            {
                id: 4,
                title: "CSS Grid",
                content: "Learn CSS Grid for complex two-dimensional layouts.",
                completed: false
            }
        ],
        completed: false
    },
    {
        id: 3,
        title: "React Development",
        description: "Build modern web applications with React. Learn components, state management, hooks, and best practices for React development.",
        duration: "6 weeks",
        lessons: [
            {
                id: 1,
                title: "Getting Started with React",
                content: "Setting up React, understanding JSX, and creating your first component.",
                completed: false
            },
            {
                id: 2,
                title: "Components and Props",
                content: "Creating reusable components and passing data with props.",
                completed: false
            },
            {
                id: 3,
                title: "State and Lifecycle",
                content: "Managing component state and understanding component lifecycle.",
                completed: false
            },
            {
                id: 4,
                title: "React Hooks",
                content: "Using useState, useEffect, and custom hooks.",
                completed: false
            },
            {
                id: 5,
                title: "Routing",
                content: "Implementing navigation with React Router.",
                completed: false
            },
            {
                id: 6,
                title: "State Management",
                content: "Managing global state with Context API and Redux.",
                completed: false
            }
        ],
        completed: false
    },
    {
        id: 4,
        title: "Python Programming",
        description: "Learn Python programming from basics to advanced concepts. Perfect for data science, web development, and automation tasks.",
        duration: "5 weeks",
        lessons: [
            {
                id: 1,
                title: "Python Basics",
                content: "Installing Python, syntax, variables, and basic data types.",
                completed: false
            },
            {
                id: 2,
                title: "Control Structures",
                content: "Working with if statements, loops, and error handling.",
                completed: false
            },
            {
                id: 3,
                title: "Functions and Modules",
                content: "Creating functions, modules, and understanding scope.",
                completed: false
            },
            {
                id: 4,
                title: "File Operations",
                content: "Reading from and writing to files, working with CSV and JSON.",
                completed: false
            },
            {
                id: 5,
                title: "Object-Oriented Programming",
                content: "Classes, objects, inheritance, and polymorphism.",
                completed: false
            }
        ],
        completed: false
    }
];

// Global state
let currentCourseId = null;
let courses = [...coursesData]; // Working copy

// Utility functions
function getCourseById(id) {
    return courses.find(course => course.id === id);
}

function calculateCourseProgress(courseId) {
    const course = getCourseById(courseId);
    if (!course) return 0;
    
    const completedLessons = course.lessons.filter(lesson => lesson.completed);
    return Math.round((completedLessons.length / course.lessons.length) * 100);
}

function isCourseCompleted(courseId) {
    const course = getCourseById(courseId);
    if (!course) return false;
    
    return course.lessons.every(lesson => lesson.completed);
}

// Navigation functions
function showPage(pageId) {
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    document.getElementById(pageId).classList.add('active');
}

function showHomePage() {
    showPage('homePage');
    renderCourses();
}

function showCoursesPage() {
    showPage('homePage');
    renderCourses();
}

function showCourseDetail(courseId) {
    currentCourseId = courseId;
    showPage('courseDetailPage');
    renderCourseDetails(courseId);
}

function toggleNav() {
    const navMenu = document.getElementById('navMenu');
    navMenu.classList.toggle('active');
}

// Rendering functions
function renderCourses() {
    const coursesGrid = document.getElementById('coursesGrid');
    
    coursesGrid.innerHTML = courses.map(course => `
        <div class="course-card ${course.completed ? 'completed' : ''}" onclick="showCourseDetail(${course.id})">
            <h3>${course.title}</h3>
            <p>${course.description}</p>
            <div class="course-meta">
                <span>Duration: ${course.duration}</span>
                <span class="course-status ${course.completed ? 'completed' : 'incomplete'}">
                    ${course.completed ? 'Completed' : 'In Progress'}
                </span>
            </div>
        </div>
    `).join('');
}

function renderCourseDetails(courseId) {
    const course = getCourseById(courseId);
    if (!course) return;
    
    // Render course header
    const courseHeader = document.getElementById('courseHeader');
    courseHeader.innerHTML = `
        <h2>${course.title}</h2>
        <p>${course.description}</p>
    `;
    
    // Render progress
    updateProgressBar();
    
    // Render lessons
    const lessonsList = document.getElementById('lessonsList');
    lessonsList.innerHTML = course.lessons.map(lesson => `
        <div class="lesson-item ${lesson.completed ? 'completed' : ''}" onclick="toggleLessonCompletion(${lesson.id})">
            <h4>${lesson.title}</h4>
            <p>${lesson.content}</p>
        </div>
    `).join('');
    
    // Update complete button state
    updateCompleteButton();
}

function updateProgressBar() {
    const progress = calculateCourseProgress(currentCourseId);
    const progressFill = document.getElementById('progressFill');
    const progressText = document.getElementById('progressText');
    
    progressFill.style.width = `${progress}%`;
    progressText.textContent = `${progress}% Complete`;
}

function updateCompleteButton() {
    const completeBtn = document.getElementById('completeBtn');
    const course = getCourseById(currentCourseId);
    
    if (course && course.completed) {
        completeBtn.textContent = 'Course Completed ✓';
        completeBtn.disabled = true;
        completeBtn.style.background = '#95a5a6';
    } else {
        completeBtn.textContent = 'Mark Course as Complete';
        completeBtn.disabled = false;
        completeBtn.style.background = 'linear-gradient(135deg, #28a745 0%, #20c997 100%)';
    }
}

// Course interaction functions
function toggleLessonCompletion(lessonId) {
    const course = getCourseById(currentCourseId);
    if (!course) return;
    
    const lesson = course.lessons.find(l => l.id === lessonId);
    if (!lesson) return;
    
    lesson.completed = !lesson.completed;
    
    // Re-render the course details to reflect changes
    renderCourseDetails(currentCourseId);
    
    // Check if all lessons are completed
    if (isCourseCompleted(currentCourseId)) {
        setTimeout(() => {
            if (confirm('Congratulations! You\'ve completed all lessons. Would you like to mark this course as complete?')) {
                markCourseComplete();
            }
        }, 500);
    }
}

function markCourseComplete() {
    const course = getCourseById(currentCourseId);
    if (!course) return;
    
    // Mark all lessons as completed
    course.lessons.forEach(lesson => {
        lesson.completed = true;
    });
    
    // Mark course as completed
    course.completed = true;
    
    // Update UI
    updateProgressBar();
    updateCompleteButton();
    
    // Show success message
    alert('Congratulations! You have successfully completed this course!');
    
    // Return to home page after a short delay
    setTimeout(() => {
        showHomePage();
    }, 1500);
}

// Keyboard navigation
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        // Close mobile nav if open
        const navMenu = document.getElementById('navMenu');
        if (navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
        }
        
        // Go back to home if on course detail page
        if (!document.getElementById('homePage').classList.contains('active')) {
            showHomePage();
        }
    }
});

// Initialize the app
document.addEventListener('DOMContentLoaded', function() {
    renderCourses();
    
    // Close mobile nav when clicking on links
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            const navMenu = document.getElementById('navMenu');
            if (navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
            }
        });
    });
});

// Add smooth scrolling for better UX
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Add loading animation for better perceived performance
function showLoading(element) {
    element.innerHTML = '<div class="loading">Loading...</div>';
}

// Store progress in localStorage (optional enhancement)
function saveProgress() {
    localStorage.setItem('coursesProgress', JSON.stringify(courses));
}

function loadProgress() {
    const saved = localStorage.getItem('coursesProgress');
    if (saved) {
        try {
            courses = JSON.parse(saved);
        } catch (e) {
            console.error('Error loading progress:', e);
        }
    }
}

// Auto-save progress when lessons are completed
const originalToggleLessonCompletion = toggleLessonCompletion;
toggleLessonCompletion = function(lessonId) {
    originalToggleLessonCompletion(lessonId);
    saveProgress();
};

// Load saved progress on page init
document.addEventListener('DOMContentLoaded', function() {
    loadProgress();
    renderCourses();
});
