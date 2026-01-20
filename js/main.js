// Portfolio Website JavaScript

// ===========================
// Mobile Navigation Toggle
// ===========================

/**
 * Initialize mobile navigation toggle functionality
 * Sets up event listener for hamburger menu to toggle mobile navigation visibility
 * and manages ARIA attributes for accessibility compliance
 */
document.addEventListener('DOMContentLoaded', () => {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';

            // Toggle menu visibility
            navMenu.classList.toggle('active');

            // Update ARIA attribute for accessibility
            navToggle.setAttribute('aria-expanded', !isExpanded);
        });
    }
});

// ===========================
// Contact Form Validation
// ===========================

const contactForm = document.getElementById('contactForm');

if (contactForm) {
    // Email validation regex pattern
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    /**
     * Validates and handles contact form submission
     * Performs client-side validation on all required fields including:
     * - Name field (required, non-empty)
     * - Email field (required, valid email format)
     * - Subject field (required, non-empty)
     * - Message field (required, non-empty)
     *
     * Displays error messages for invalid fields and success message on valid submission
     *
     * @param {Event} e - The form submit event
     */
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Clear previous error messages and success message
        clearErrors();
        clearSuccess();

        // Get form field values
        const name = document.getElementById('name');
        const email = document.getElementById('email');
        const subject = document.getElementById('subject');
        const message = document.getElementById('message');

        // Validation flag
        let isValid = true;

        // Validate name field
        if (!name.value.trim()) {
            showError('name-error', 'Name is required');
            name.classList.add('error');
            isValid = false;
        } else {
            name.classList.remove('error');
        }

        // Validate email field
        if (!email.value.trim()) {
            showError('email-error', 'Email is required');
            email.classList.add('error');
            isValid = false;
        } else if (!emailPattern.test(email.value.trim())) {
            showError('email-error', 'Please enter a valid email address');
            email.classList.add('error');
            isValid = false;
        } else {
            email.classList.remove('error');
        }

        // Validate subject field
        if (!subject.value.trim()) {
            showError('subject-error', 'Subject is required');
            subject.classList.add('error');
            isValid = false;
        } else {
            subject.classList.remove('error');
        }

        // Validate message field
        if (!message.value.trim()) {
            showError('message-error', 'Message is required');
            message.classList.add('error');
            isValid = false;
        } else {
            message.classList.remove('error');
        }

        // If validation passes, show success message (simulated submission)
        if (isValid) {
            showSuccess('Thank you! Your message has been sent successfully.');
            contactForm.reset();
        }
    });

    // Clear errors when user starts typing in a field
    const formInputs = contactForm.querySelectorAll('input, textarea');
    formInputs.forEach(input => {
        input.addEventListener('input', () => {
            const errorId = input.getAttribute('aria-describedby');
            if (errorId) {
                clearError(errorId);
                input.classList.remove('error');
            }
        });
    });
}

// ===========================
// Helper Functions
// ===========================

/**
 * Display an error message below a form field
 * @param {string} errorId - The ID of the error message element
 * @param {string} message - The error message to display
 */
function showError(errorId, message) {
    const errorElement = document.getElementById(errorId);
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.style.display = 'block';
    }
}

/**
 * Clear a specific error message
 * @param {string} errorId - The ID of the error message element
 */
function clearError(errorId) {
    const errorElement = document.getElementById(errorId);
    if (errorElement) {
        errorElement.textContent = '';
        errorElement.style.display = 'none';
    }
}

/**
 * Clear all error messages in the form
 */
function clearErrors() {
    const errorMessages = document.querySelectorAll('.error-message');
    errorMessages.forEach(error => {
        error.textContent = '';
        error.style.display = 'none';
    });

    const errorInputs = document.querySelectorAll('.error');
    errorInputs.forEach(input => {
        input.classList.remove('error');
    });
}

/**
 * Display a success message after form submission
 * @param {string} message - The success message to display
 */
function showSuccess(message) {
    const successElement = document.getElementById('formSuccess');
    if (successElement) {
        successElement.textContent = message;
        successElement.style.display = 'block';

        // Scroll success message into view
        successElement.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
}

/**
 * Clear the success message
 */
function clearSuccess() {
    const successElement = document.getElementById('formSuccess');
    if (successElement) {
        successElement.textContent = '';
        successElement.style.display = 'none';
    }
}
