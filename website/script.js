// ===== Smooth Scroll for Links and Buttons =====
document.querySelectorAll('a[href^="#"], .enroll-btn').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
});

// ===== Navigation Active State on Scroll =====
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 70;
        if (pageYOffset >= sectionTop) current = section.getAttribute('id');
    });
    navLinks.forEach(link => {
        link.classList.remove('nav-active');
        if (link.getAttribute('href') === `#${current}`) link.classList.add('nav-active');
    });
});

// ===== Contact Form Validation =====
// Removed old form handler - now using API handler below

// ===== Enrollment Form Validation =====
// Removed old form handler - now using API handler below

// ===== Hero Chart Animation =====
function animateBars() {
    const bars = document.querySelectorAll('.bar');
    bars.forEach(bar => {
        const height = bar.classList.contains('bar-1') ? 60 :
                       bar.classList.contains('bar-2') ? 80 :
                       bar.classList.contains('bar-3') ? 45 : 70;
        bar.style.height = '0%';
        setTimeout(() => {
            bar.style.transition = 'height 1s ease';
            bar.style.height = height + '%';
        }, 500);
    });
}

// Enroll Now Button Navigation
const enrollBtn = document.querySelector('.enroll-btn');
if(enrollBtn) {
    enrollBtn.addEventListener('click', () => {
        window.location.href = 'enroll.html';
    });
}

// ===== Custom Notification System =====
function showNotification(type, title, message) {
    // Remove any existing notifications
    const existingNotification = document.querySelector('.custom-notification');
    if (existingNotification) {
        existingNotification.remove();
    }

    // Create notification container
    const notification = document.createElement('div');
    notification.className = 'custom-notification';
    
    // Set colors based on type
    const colors = {
        success: {
            background: 'linear-gradient(135deg, #4CAF50, #45a049)',
            border: '#4CAF50',
            icon: '✅'
        },
        error: {
            background: 'linear-gradient(135deg, #f44336, #d32f2f)',
            border: '#f44336',
            icon: '❌'
        }
    };

    const colorScheme = colors[type] || colors.success;

    // Create notification HTML
    notification.innerHTML = `
        <div class="notification-content">
            <div class="notification-icon">${colorScheme.icon}</div>
            <div class="notification-text">
                <div class="notification-title">${title}</div>
                <div class="notification-message">${message}</div>
            </div>
            <button class="notification-close" onclick="this.parentElement.parentElement.remove()">×</button>
        </div>
    `;

    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${colorScheme.background};
        color: white;
        padding: 0;
        border-radius: 12px;
        box-shadow: 0 8px 32px rgba(0,0,0,0.3);
        z-index: 10000;
        min-width: 350px;
        max-width: 450px;
        animation: slideInRight 0.5s ease-out;
        border: 2px solid ${colorScheme.border};
        font-family: 'Open Sans', sans-serif;
    `;

    // Add CSS for animation and content
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        @keyframes slideOutRight {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(100%);
                opacity: 0;
            }
        }
        
        .notification-content {
            display: flex;
            align-items: center;
            padding: 16px 20px;
            gap: 12px;
        }
        
        .notification-icon {
            font-size: 24px;
            flex-shrink: 0;
        }
        
        .notification-text {
            flex: 1;
        }
        
        .notification-title {
            font-weight: 600;
            font-size: 16px;
            margin-bottom: 4px;
            text-shadow: 0 1px 2px rgba(0,0,0,0.2);
        }
        
        .notification-message {
            font-size: 14px;
            opacity: 0.9;
            line-height: 1.4;
        }
        
        .notification-close {
            background: none;
            border: none;
            color: white;
            font-size: 20px;
            font-weight: bold;
            cursor: pointer;
            padding: 4px 8px;
            border-radius: 4px;
            transition: background-color 0.2s;
            flex-shrink: 0;
        }
        
        .notification-close:hover {
            background-color: rgba(255,255,255,0.2);
        }
    `;
    
    // Add styles to head if not already added
    if (!document.querySelector('#notification-styles')) {
        style.id = 'notification-styles';
        document.head.appendChild(style);
    }

    // Add to page
    document.body.appendChild(notification);

    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.style.animation = 'slideOutRight 0.5s ease-in';
            setTimeout(() => {
                if (notification.parentElement) {
                    notification.remove();
                }
            }, 500);
        }
    }, 5000);
}

// ===== API Form Submissions =====
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM loaded, initializing...');
    
    // Test form elements immediately
    setTimeout(() => {
        const nameEl = document.getElementById('name');
        const emailEl = document.getElementById('email');
        const subjectEl = document.getElementById('subject');
        const messageEl = document.getElementById('message');
        
        console.log('Form elements test:', {
            name: nameEl,
            email: emailEl,
            subject: subjectEl,
            message: messageEl
        });
        
        if (nameEl) {
            console.log('Name element value:', nameEl.value);
        }
        
        // Add a test button to check form values
        const testButton = document.createElement('button');
        testButton.textContent = 'Test Form Values';
        testButton.style.cssText = 'position: fixed; top: 10px; right: 10px; z-index: 9999; background: red; color: white; padding: 10px;';
        testButton.onclick = () => {
            console.log('Manual test - Form values:', {
                name: nameEl ? nameEl.value : 'NO ELEMENT',
                email: emailEl ? emailEl.value : 'NO ELEMENT',
                subject: subjectEl ? subjectEl.value : 'NO ELEMENT',
                message: messageEl ? messageEl.value : 'NO ELEMENT'
            });
        };
        document.body.appendChild(testButton);
    }, 1000);
    
    // Contact Form API Submission
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        console.log('Contact form found, adding event listener');
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            // Debug: Check if elements exist
            const nameEl = document.getElementById('name');
            const emailEl = document.getElementById('email');
            const subjectEl = document.getElementById('subject');
            const messageEl = document.getElementById('message');
            
            console.log('Form elements found:', {
                name: !!nameEl,
                email: !!emailEl,
                subject: !!subjectEl,
                message: !!messageEl
            });
            
            // Debug: Check actual values
            console.log('Actual values:', {
                name: nameEl ? nameEl.value : 'NO ELEMENT',
                email: emailEl ? emailEl.value : 'NO ELEMENT',
                subject: subjectEl ? subjectEl.value : 'NO ELEMENT',
                message: messageEl ? messageEl.value : 'NO ELEMENT'
            });
            
            // Debug: Check if elements have values
            if (nameEl) {
                console.log('Name element details:', {
                    value: nameEl.value,
                    type: nameEl.type,
                    id: nameEl.id,
                    name: nameEl.name
                });
            }
            
            const data = {
                name: nameEl ? nameEl.value : '',
                email: emailEl ? emailEl.value : '',
                subject: subjectEl ? subjectEl.value : '',
                message: messageEl ? messageEl.value : ''
            };
            
            console.log('Form data being sent:', data);

            try {
                const res = await fetch('http://localhost:5000/api/contact', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(data)
                });

                const result = await res.json();
                if (result.success) {
                    showNotification('success', '✅ Contact form submitted successfully!', 'Thank you for your message. We will get back to you soon.');
                    contactForm.reset();
                } else {
                    showNotification('error', '❌ Error', result.error || 'Something went wrong. Please try again.');
                }
            } catch (error) {
                console.error('Error:', error);
                showNotification('error', '❌ Network Error', 'Please check if the server is running and try again.');
            }
        });
    } else {
        console.log('Contact form not found');
    }
    
    // Enrollment Form API Submission
    const enrollmentForm = document.getElementById('enrollmentForm');
    if (enrollmentForm) {
        console.log('Enrollment form found, adding event listener');
        enrollmentForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const data = {
                fullName: document.getElementById('fullName').value,
                email: document.getElementById('email').value,
                phone: document.getElementById('phone').value,
                courseId: document.getElementById('course').value
            };
            
            console.log('Enrollment form data being sent:', data);

            try {
                const res = await fetch('http://localhost:5000/api/enroll', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(data)
                });

                const result = await res.json();
                if (result.success) {
                    showNotification('success', '🎉 Enrollment successful!', 'Welcome to our Digital Marketing Masterclass! Check your email for course details.');
                    enrollmentForm.reset();
                } else {
                    showNotification('error', '❌ Error', result.error || 'Something went wrong. Please try again.');
                }
            } catch (error) {
                console.error('Error:', error);
                showNotification('error', '❌ Network Error', 'Please check if the server is running and try again.');
            }
        });
    } else {
        console.log('Enrollment form not found');
    }
    
    // Load courses and animate bars
    animateBars();
    loadCourses();
});

// Load courses dynamically
async function loadCourses() {
    try {
        const response = await fetch('http://localhost:5000/api/courses');
        const courses = await response.json();
        
        const courseSelect = document.getElementById('course');
        if (courseSelect) {
            courseSelect.innerHTML = '<option value="">Select a course</option>';
            courses.forEach(course => {
                const option = document.createElement('option');
                option.value = course.id;
                option.textContent = course.course_name;
                courseSelect.appendChild(option);
            });
        }
    } catch (error) {
        console.error('Error loading courses:', error);
        const courseSelect = document.getElementById('course');
        if (courseSelect) {
            courseSelect.innerHTML = '<option value="">Error loading courses</option>';
        }
    }
}