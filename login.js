// ==================== Global State ====================
const authState = {
    isLoggedIn: false,
    currentUser: null,
    sessionStartTime: null,
    rememberMe: false,
};

// ==================== DOM Elements ====================
const loginForm = document.getElementById('loginForm');
const signupForm = document.getElementById('signupForm');
const dashboardForm = document.getElementById('dashboardForm');
const notification = document.getElementById('notification');
const loadingSpinner = document.getElementById('loadingSpinner');

// ==================== Initialize ====================
document.addEventListener('DOMContentLoaded', () => {
    checkStoredSession();
    updateSessionTime();
    addInputAnimations();
});

// ==================== Form Toggle ====================
function toggleForm(event) {
    event.preventDefault();
    
    const isLoginVisible = loginForm.classList.contains('active');
    
    // Remove active class
    loginForm.classList.remove('active');
    signupForm.classList.remove('active');
    
    // Add active class to opposite form
    if (isLoginVisible) {
        signupForm.classList.add('active');
    } else {
        loginForm.classList.add('active');
    }
}

// ==================== Input Animations ====================
function addInputAnimations() {
    const inputs = document.querySelectorAll('.form-group input');
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.style.transform = 'scale(1.02)';
        });
        
        input.addEventListener('blur', function() {
            this.parentElement.style.transform = 'scale(1)';
        });
    });
}

// ==================== Form Validation ====================
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function validatePassword(password) {
    re
    turn password.length >= 8;
}

function validatePasswordMatch(password, confirmPassword) {
    return password === confirmPassword;
}

// ==================== Password Strength Checker ====================
function checkPasswordStrength(password) {
    const strengthBar = document.getElementById('strengthBar');
    const strengthText = document.getElementById('strengthText');
    
    let strength = 0;
    let strengthLabel = 'Very Weak';
    let strengthColor = '#f56565';
    
    // Length
    if (password.length >= 8) strength += 20;
    if (password.length >= 12) strength += 10;
    if (password.length >= 16) strength += 10;
    
    // Lowercase
    if (/[a-z]/.test(password)) strength += 15;
    
    // Uppercase
    if (/[A-Z]/.test(password)) strength += 15;
    
    // Numbers
    if (/[0-9]/.test(password)) strength += 15;
    
    // Special characters
    if (/[!@#$%^&*]/.test(password)) strength += 15;
    
    // Determine label and color
    if (strength < 30) {
        strengthLabel = 'Very Weak';
        strengthColor = '#f56565';
    } else if (strength < 50) {
        strengthLabel = 'Weak';
        strengthColor = '#ed8936';
    } else if (strength < 70) {
        strengthLabel = 'Fair';
        strengthColor = '#ecc94b';
    } else if (strength < 85) {
        strengthLabel = 'Good';
        strengthColor = '#48bb78';
    } else {
        strengthLabel = 'Strong';
        strengthColor = '#38a169';
    }
    
    strengthBar.style.width = strength + '%';
    strengthBar.style.background = strengthColor;
    strengthText.textContent = strengthLabel;
    strengthText.style.color = strengthColor;
}

// ==================== Login Handler ====================
function handleLogin(event) {
    event.preventDefault();
    
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;
    const rememberMe = document.getElementById('rememberMe').checked;
    
    // Validation
    if (!email || !password) {
        showNotification('Please fill in all fields', 'error');
        return;
    }
    
    if (!validateEmail(email)) {
        showNotification('Please enter a valid email address', 'error');
        return;
    }
    
    if (!validatePassword(password)) {
        showNotification('Password must be at least 8 characters', 'error');
        return;
    }
    
    // Show loading
    showLoading(true);
    
    // Simulate API call
    setTimeout(() => {
        showLoading(false);
        
        // Mock authentication - replace with real API call
        const user = {
            name: email.split('@')[0],
            email: email,
            loginTime: new Date().toLocaleTimeString()
        };
        
        // Set session
        authState.isLoggedIn = true;
        authState.currentUser = user;
        authState.sessionStartTime = Date.now();
        authState.rememberMe = rememberMe;
        
        // Save to localStorage if remember me is checked
        if (rememberMe) {
            localStorage.setItem('authUser', JSON.stringify(user));
            localStorage.setItem('sessionStartTime', authState.sessionStartTime);
        }
        
        // Reset form
        document.querySelector('.auth-form').reset();
        document.getElementById('rememberMe').checked = false;
        
        // Show notification
        showNotification(`Welcome back, ${user.name}! 👋`, 'success');
        
        // Show dashboard
        setTimeout(() => {
            switchToDashboard();
        }, 1000);
        
    }, 2000);
}

// ==================== Signup Handler ====================
function handleSignup(event) {
    event.preventDefault();
    
    const name = document.getElementById('signupName').value.trim();
    const email = document.getElementById('signupEmail').value.trim();
    const password = document.getElementById('signupPassword').value;
    const confirmPassword = document.getElementById('signupConfirm').value;
    const termsAgree = document.querySelector('.terms-check input').checked;
    
    // Validation
    if (!name || !email || !password || !confirmPassword) {
        showNotification('Please fill in all fields', 'error');
        return;
    }
    
    if (name.length < 3) {
        showNotification('Name must be at least 3 characters', 'error');
        return;
    }
    
    if (!validateEmail(email)) {
        showNotification('Please enter a valid email address', 'error');
        return;
    }
    
    if (!validatePassword(password)) {
        showNotification('Password must be at least 8 characters', 'error');
        return;
    }
    
    if (!validatePasswordMatch(password, confirmPassword)) {
        showNotification('Passwords do not match', 'error');
        return;
    }
    
    if (!termsAgree) {
        showNotification('You must agree to the Terms & Conditions', 'error');
        return;
    }
    
    // Show loading
    showLoading(true);
    
    // Simulate API call
    setTimeout(() => {
        showLoading(false);
        
        // Mock user registration
        const user = {
            name: name,
            email: email,
            loginTime: new Date().toLocaleTimeString()
        };
        
        // Set session
        authState.isLoggedIn = true;
        authState.currentUser = user;
        authState.sessionStartTime = Date.now();
        
        // Reset form
        signupForm.querySelector('.auth-form').reset();
        document.getElementById('strengthBar').style.width = '0%';
        document.getElementById('strengthText').textContent = '';
        
        // Show notification
        showNotification(`Account created successfully! Welcome, ${name}! 🎉`, 'success');
        
        // Show dashboard
        setTimeout(() => {
            switchToDashboard();
        }, 1000);
        
    }, 2000);
}

// ==================== Dashboard Functions ====================
function switchToDashboard() {
    // Hide forms and show dashboard
    loginForm.classList.remove('active');
    signupForm.classList.remove('active');
    dashboardForm.classList.add('active');
    
    // Update user info
    updateDashboard();
}

function updateDashboard() {
    if (!authState.currentUser) return;
    
    const user = authState.currentUser;
    const firstLetter = user.name.charAt(0).toUpperCase();
    
    // Update user info
    document.getElementById('userName').textContent = user.name;
    document.getElementById('userEmail').textContent = user.email;
    document.getElementById('userAvatar').textContent = firstLetter;
    document.getElementById('lastLogin').textContent = user.loginTime;
}

function editProfile() {
    showNotification('Edit profile feature coming soon! ✏️', 'warning');
}

function changePassword() {
    showNotification('Change password feature coming soon! 🔐', 'warning');
}

function viewSettings() {
    showNotification('Settings page coming soon! ⚙️', 'warning');
}

// ==================== Session Management ====================
function updateSessionTime() {
    setInterval(() => {
        if (!authState.isLoggedIn || !authState.sessionStartTime) return;
        
        const elapsedMs = Date.now() - authState.sessionStartTime;
        const seconds = Math.floor((elapsedMs / 1000) % 60);
        const minutes = Math.floor((elapsedMs / (1000 * 60)) % 60);
        const hours = Math.floor((elapsedMs / (1000 * 60 * 60)) % 24);
        
        const timeString = `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
        
        const sessionTimeElement = document.getElementById('sessionTime');
        if (sessionTimeElement) {
            sessionTimeElement.textContent = timeString;
        }
    }, 1000);
}

function checkStoredSession() {
    const storedUser = localStorage.getItem('authUser');
    const storedSessionTime = localStorage.getItem('sessionStartTime');
    
    if (storedUser && storedSessionTime) {
        try {
            authState.currentUser = JSON.parse(storedUser);
            authState.sessionStartTime = parseInt(storedSessionTime);
            authState.isLoggedIn = true;
            
            switchToDashboard();
            showNotification(`Welcome back, ${authState.currentUser.name}! 👋`, 'success');
        } catch (error) {
            console.error('Error restoring session:', error);
            clearSession();
        }
    }
}

// ==================== Logout Handler ====================
function handleLogout() {
    const confirmLogout = confirm('Are you sure you want to logout?');
    
    if (!confirmLogout) return;
    
    showLoading(true);
    
    setTimeout(() => {
        showLoading(false);
        clearSession();
        
        // Show login form
        dashboardForm.classList.remove('active');
        loginForm.classList.add('active');
        
        showNotification('You have been logged out. Goodbye! 👋', 'success');
    }, 1000);
}

// ==================== Signout Handler ====================
function handleSignout() {
    const confirmSignout = confirm('Are you sure you want to sign out? This will clear your session data.');
    
    if (!confirmSignout) return;
    
    showLoading(true);
    
    setTimeout(() => {
        showLoading(false);
        clearSession(true);
        
        // Reset forms
        loginForm.querySelector('.auth-form').reset();
        signupForm.querySelector('.auth-form').reset();
        
        // Show login form
        dashboardForm.classList.remove('active');
        loginForm.classList.add('active');
        
        showNotification('Session cleared. See you next time! 👋', 'success');
    }, 1000);
}

// ==================== Clear Session ====================
function clearSession(clearRememberMe = false) {
    authState.isLoggedIn = false;
    authState.currentUser = null;
    authState.sessionStartTime = null;
    
    if (clearRememberMe) {
        authState.rememberMe = false;
        localStorage.removeItem('authUser');
        localStorage.removeItem('sessionStartTime');
    }
}

// ==================== Social Login ====================
function socialLogin(provider) {
    showNotification(`${provider.charAt(0).toUpperCase() + provider.slice(1)} login coming soon! 🔗`, 'warning');
    
    // Here you would integrate with OAuth providers
    // Examples:
    // - Google OAuth 2.0
    // - GitHub OAuth
    // - Facebook Login
    // - Microsoft Sign-In
}

// ==================== Notification System ====================
function showNotification(message, type = 'info') {
    // Remove previous notification if exists
    notification.classList.remove('show', 'success', 'error', 'warning');
    
    // Set content and type
    notification.textContent = message;
    notification.classList.add('show', type);
    
    // Auto hide after 4 seconds
    setTimeout(() => {
        notification.classList.remove('show');
    }, 4000);
}

// ==================== Loading Spinner ====================
function showLoading(show = true) {
    if (show) {
        loadingSpinner.classList.add('show');
    } else {
        loadingSpinner.classList.remove('show');
    }
}

// ==================== Forgot Password ====================
document.addEventListener('DOMContentLoaded', () => {
    const forgotPasswordLinks = document.querySelectorAll('.forgot-password');
    forgotPasswordLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const email = document.getElementById('loginEmail').value;
            
            if (!email) {
                showNotification('Please enter your email address first', 'warning');
                return;
            }
            
            if (!validateEmail(email)) {
                showNotification('Please enter a valid email address', 'error');
                return;
            }
            
            showNotification(`Password reset link sent to ${email}! 📧`, 'success');
        });
    });
});

// ==================== Form Input Events ====================
document.addEventListener('DOMContentLoaded', () => {
    // Add real-time validation feedback
    const loginEmail = document.getElementById('loginEmail');
    if (loginEmail) {
        loginEmail.addEventListener('blur', function() {
            if (this.value && !validateEmail(this.value)) {
                this.style.borderColor = '#f56565';
                this.title = 'Invalid email format';
            } else {
                this.style.borderColor = '';
                this.title = '';
            }
        });
    }
    
    const signupEmail = document.getElementById('signupEmail');
    if (signupEmail) {
        signupEmail.addEventListener('blur', function() {
            if (this.value && !validateEmail(this.value)) {
                this.style.borderColor = '#f56565';
                this.title = 'Invalid email format';
            } else {
                this.style.borderColor = '';
                this.title = '';
            }
        });
    }
    
    // Password match checker
    const signupConfirm = document.getElementById('signupConfirm');
    const signupPassword = document.getElementById('signupPassword');
    
    if (signupConfirm && signupPassword) {
        signupConfirm.addEventListener('blur', function() {
            if (this.value && signupPassword.value && !validatePasswordMatch(signupPassword.value, this.value)) {
                this.style.borderColor = '#f56565';
                this.title = 'Passwords do not match';
            } else {
                this.style.borderColor = '';
                this.title = '';
            }
        });
    }
});

// ==================== Keyboard Shortcuts ====================
document.addEventListener('keydown', (e) => {
    // Press 'L' to toggle between login and signup
    if (e.key === 'l' || e.key === 'L') {
        if (!authState.isLoggedIn) {
            toggleForm(new Event('click'));
        }
    }
    
    // Press 'Escape' to logout
    if (e.key === 'Escape') {
        if (authState.isLoggedIn) {
            handleLogout();
        }
    }
});

// ==================== Session Timeout (Optional) ====================
const SESSION_TIMEOUT = 30 * 60 * 1000; // 30 minutes

let sessionTimeout;

function resetSessionTimeout() {
    clearTimeout(sessionTimeout);
    
    if (authState.isLoggedIn) {
        sessionTimeout = setTimeout(() => {
            showNotification('Your session has expired. Please login again.', 'warning');
            handleLogout();
        }, SESSION_TIMEOUT);
    }
}

document.addEventListener('click', resetSessionTimeout);
document.addEventListener('keypress', resetSessionTimeout);
document.addEventListener('mousemove', resetSessionTimeout);

// ==================== Theme Toggle (Optional Enhancement) ====================
function toggleTheme() {
    const html = document.documentElement;
    const isDark = html.getAttribute('data-theme') === 'dark';
    
    if (isDark) {
        html.removeAttribute('data-theme');
        localStorage.setItem('theme', 'light');
    } else {
        html.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
    }
}

// Load saved theme
if (localStorage.getItem('theme') === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
}

console.log('✅ Login/Signup system initialized successfully!');
console.log('Keyboard Shortcuts:');
console.log('  Press "L" - Toggle between Login and Signup');
console.log('  Press "Escape" - Logout (when logged in)');
