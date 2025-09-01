/**
 * AI TRENDS HUB - JavaScript Functionality
 * A comprehensive interactive website showcasing AI and Machine Learning trends
 * 
 * Features:
 * - Responsive navigation with mobile menu
 * - Dark/Light theme toggle
 * - Interactive AI demonstrations
 * - Smooth scrolling and animations
 * - Loading screen with neural network animation
 * - Contact form with validation
 * - Real-time analytics simulations
 * - Cookie consent management
 * 
 * @author AI Trends Hub Team
 * @version 1.0.0
 * @license MIT
 */

'use strict';

// ===================================
// GLOBAL VARIABLES & CONSTANTS
// ===================================

const CONFIG = {
    animationDuration: 300,
    loadingDuration: 3000,
    scrollOffset: 100,
    mobileBreakpoint: 768,
    typingSpeed: 100,
    counterSpeed: 50
};

// DOM Elements
const elements = {
    // Navigation
    header: document.getElementById('header'),
    hamburger: document.getElementById('hamburger'),
    navMenu: document.getElementById('nav-menu'),
    navLinks: document.querySelectorAll('.nav-link'),
    themeToggle: document.getElementById('theme-toggle'),
    
    // Loading screen
    loadingScreen: document.getElementById('loading-screen'),
    loadingProgress: document.querySelector('.loading-progress'),
    
    // Hero section
    exploreBtn: document.getElementById('explore-btn'),
    learnMoreBtn: document.getElementById('learn-more-btn'),
    statNumbers: document.querySelectorAll('.stat-number'),
    
    // Showcase demos
    tabBtns: document.querySelectorAll('.tab-btn'),
    demoPanels: document.querySelectorAll('.demo-panel'),
    imageUpload: document.getElementById('image-upload'),
    imageInput: document.getElementById('image-input'),
    imageResults: document.getElementById('image-results'),
    textInput: document.getElementById('text-input'),
    analyzeTextBtn: document.getElementById('analyze-text'),
    textResults: document.getElementById('text-results'),
    predictionControls: document.querySelector('.prediction-controls'),
    chartCanvas: document.getElementById('chart-canvas'),
    
    // Contact form
    contactForm: document.getElementById('contact-form'),
    submitBtn: document.querySelector('.submit-btn'),
    
    // Utilities
    backToTop: document.getElementById('back-to-top'),
    cookieBanner: document.getElementById('cookie-banner'),
    cookieAccept: document.getElementById('cookie-accept'),
    cookieDecline: document.getElementById('cookie-decline')
};

// Application state
const state = {
    currentTheme: localStorage.getItem('theme') || 'light',
    mobileMenuOpen: false,
    currentDemo: 'image-recognition',
    loadingComplete: false,
    cookieConsent: localStorage.getItem('cookieConsent'),
    chartInstance: null
};

// ===================================
// INITIALIZATION
// ===================================

/**
 * Initialize the application when DOM is loaded
 */
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 AI Trends Hub - Initializing...');
    
    // Set initial theme
    setTheme(state.currentTheme);
    
    // Initialize all modules
    initializeLoading();
    initializeNavigation();
    initializeTheme();
    initializeHero();
    initializeShowcase();
    initializeInsights();
    initializeContact();
    initializeScrollEffects();
    initializeUtilities();
    initializeCookies();
    
    console.log('✅ AI Trends Hub - Initialization complete!');
});

// ===================================
// LOADING SCREEN MODULE
// ===================================

/**
 * Initialize loading screen with neural network animation
 */
function initializeLoading() {
    if (!elements.loadingScreen) return;
    
    // Animate loading progress
    setTimeout(() => {
        if (elements.loadingProgress) {
            elements.loadingProgress.style.width = '100%';
        }
    }, 500);
    
    // Hide loading screen after animation completes
    setTimeout(() => {
        elements.loadingScreen.classList.add('fade-out');
        
        setTimeout(() => {
            elements.loadingScreen.style.display = 'none';
            state.loadingComplete = true;
            
            // Trigger hero animations
            triggerHeroAnimations();
        }, 500);
    }, CONFIG.loadingDuration);
}

/**
 * Trigger hero section animations after loading
 */
function triggerHeroAnimations() {
    // Animate stat counters
    if (elements.statNumbers.length > 0) {
        setTimeout(() => {
            animateCounters();
        }, 1000);
    }
    
    // Start neural network animation
    startNeuralNetworkAnimation();
}

/**
 * Animate the neural network in hero section
 */
function startNeuralNetworkAnimation() {
    const neurons = document.querySelectorAll('.neuron');
    const dataParticles = document.querySelectorAll('.data-particle');
    
    // Activate neurons in sequence
    neurons.forEach((neuron, index) => {
        setTimeout(() => {
            neuron.classList.add('active');
        }, index * 200);
    });
    
    // Animate data particles
    dataParticles.forEach((particle, index) => {
        setTimeout(() => {
            particle.style.animationPlayState = 'running';
        }, index * 500);
    });
}

// ===================================
// NAVIGATION MODULE
// ===================================

/**
 * Initialize navigation functionality
 */
function initializeNavigation() {
    // Mobile menu toggle
    if (elements.hamburger) {
        elements.hamburger.addEventListener('click', toggleMobileMenu);
    }
    
    // Smooth scrolling for navigation links
    elements.navLinks.forEach(link => {
        link.addEventListener('click', handleNavClick);
    });
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', handleOutsideClick);
    
    // Header scroll effect
    window.addEventListener('scroll', handleHeaderScroll);
}

/**
 * Toggle mobile navigation menu
 */
function toggleMobileMenu() {
    state.mobileMenuOpen = !state.mobileMenuOpen;
    
    elements.hamburger.classList.toggle('active', state.mobileMenuOpen);
    elements.navMenu.classList.toggle('active', state.mobileMenuOpen);
    
    // Prevent body scroll when menu is open
    document.body.style.overflow = state.mobileMenuOpen ? 'hidden' : '';
}

/**
 * Handle navigation link clicks
 * @param {Event} e - Click event
 */
function handleNavClick(e) {
    e.preventDefault();
    
    const targetId = e.target.getAttribute('href');
    const targetSection = document.querySelector(targetId);
    
    if (targetSection) {
        // Close mobile menu if open
        if (state.mobileMenuOpen) {
            toggleMobileMenu();
        }
        
        // Smooth scroll to section
        smoothScrollTo(targetSection.offsetTop - CONFIG.scrollOffset);
        
        // Update active nav link
        updateActiveNavLink(e.target);
    }
}

/**
 * Update active navigation link
 * @param {Element} activeLink - The clicked navigation link
 */
function updateActiveNavLink(activeLink) {
    elements.navLinks.forEach(link => link.classList.remove('active'));
    activeLink.classList.add('active');
}

/**
 * Handle clicks outside mobile menu
 * @param {Event} e - Click event
 */
function handleOutsideClick(e) {
    if (state.mobileMenuOpen && 
        !elements.navMenu.contains(e.target) && 
        !elements.hamburger.contains(e.target)) {
        toggleMobileMenu();
    }
}

/**
 * Handle header scroll effects
 */
function handleHeaderScroll() {
    const scrolled = window.scrollY > 50;
    elements.header.classList.toggle('scrolled', scrolled);
}

// ===================================
// THEME MODULE
// ===================================

/**
 * Initialize theme functionality
 */
function initializeTheme() {
    if (elements.themeToggle) {
        elements.themeToggle.addEventListener('click', toggleTheme);
    }
}

/**
 * Toggle between light and dark themes
 */
function toggleTheme() {
    state.currentTheme = state.currentTheme === 'light' ? 'dark' : 'light';
    setTheme(state.currentTheme);
    localStorage.setItem('theme', state.currentTheme);
    
    // Update theme toggle icon
    const icon = elements.themeToggle.querySelector('i');
    if (icon) {
        icon.className = state.currentTheme === 'light' ? 'fas fa-moon' : 'fas fa-sun';
    }
}

/**
 * Set the application theme
 * @param {string} theme - Theme name ('light' or 'dark')
 */
function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    
    // Update theme toggle icon
    const icon = elements.themeToggle?.querySelector('i');
    if (icon) {
        icon.className = theme === 'light' ? 'fas fa-moon' : 'fas fa-sun';
    }
}

// ===================================
// HERO SECTION MODULE
// ===================================

/**
 * Initialize hero section functionality
 */
function initializeHero() {
    // Hero button animations
    if (elements.exploreBtn) {
        elements.exploreBtn.addEventListener('click', () => {
            smoothScrollTo(document.querySelector('#trends').offsetTop - CONFIG.scrollOffset);
        });
    }
    
    if (elements.learnMoreBtn) {
        elements.learnMoreBtn.addEventListener('click', () => {
            showModal('AI Demo Video coming soon!');
        });
    }
}

/**
 * Animate counter numbers
 */
function animateCounters() {
    elements.statNumbers.forEach(counter => {
        const target = parseInt(counter.dataset.target);
        const current = parseInt(counter.textContent);
        const increment = Math.ceil(target / (2000 / CONFIG.counterSpeed));
        
        if (current < target) {
            counter.textContent = Math.min(current + increment, target);
            setTimeout(() => animateCounters(), CONFIG.counterSpeed);
        }
    });
}

// ===================================
// SHOWCASE MODULE
// ===================================

/**
 * Initialize interactive showcase functionality
 */
function initializeShowcase() {
    // Demo tab switching
    elements.tabBtns.forEach(btn => {
        btn.addEventListener('click', handleTabClick);
    });
    
    // Initialize individual demos
    initializeImageRecognition();
    initializeTextAnalysis();
    initializePredictionDemo();
}

/**
 * Handle demo tab clicks
 * @param {Event} e - Click event
 */
function handleTabClick(e) {
    const targetTab = e.target.dataset.tab;
    
    if (targetTab && targetTab !== state.currentDemo) {
        switchDemo(targetTab);
    }
}

/**
 * Switch between demo panels
 * @param {string} targetDemo - Target demo identifier
 */
function switchDemo(targetDemo) {
    // Update tab buttons
    elements.tabBtns.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.tab === targetDemo);
    });
    
    // Update demo panels with fade effect
    elements.demoPanels.forEach(panel => {
        if (panel.id === targetDemo) {
            panel.classList.add('active');
            panel.style.display = 'block';
        } else {
            panel.classList.remove('active');
            panel.style.display = 'none';
        }
    });
    
    state.currentDemo = targetDemo;
}

/**
 * Initialize image recognition demo
 */
function initializeImageRecognition() {
    if (elements.imageUpload && elements.imageInput) {
        elements.imageUpload.addEventListener('click', () => {
            elements.imageInput.click();
        });
        
        elements.imageInput.addEventListener('change', handleImageUpload);
        
        // Drag and drop functionality
        elements.imageUpload.addEventListener('dragover', handleDragOver);
        elements.imageUpload.addEventListener('drop', handleImageDrop);
        elements.imageUpload.addEventListener('dragleave', handleDragLeave);
    }
}

/**
 * Handle image upload
 * @param {Event} e - Change event
 */
function handleImageUpload(e) {
    const file = e.target.files[0];
    if (file && file.type.startsWith('image/')) {
        processImage(file);
    }
}

/**
 * Handle drag over event
 * @param {Event} e - Drag event
 */
function handleDragOver(e) {
    e.preventDefault();
    elements.imageUpload.classList.add('drag-over');
}

/**
 * Handle image drop
 * @param {Event} e - Drop event
 */
function handleImageDrop(e) {
    e.preventDefault();
    elements.imageUpload.classList.remove('drag-over');
    
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
        processImage(file);
    }
}

/**
 * Handle drag leave event
 */
function handleDragLeave() {
    elements.imageUpload.classList.remove('drag-over');
}

/**
 * Process uploaded image (simulated AI recognition)
 * @param {File} file - Uploaded image file
 */
function processImage(file) {
    // Simulate AI processing
    const objects = ['Person', 'Car', 'Building', 'Tree', 'Animal', 'Computer', 'Phone'];
    const randomObject = objects[Math.floor(Math.random() * objects.length)];
    const confidence = Math.floor(Math.random() * 30) + 70; // 70-99%
    
    // Update results
    setTimeout(() => {
        document.getElementById('detected-object').textContent = randomObject;
        document.getElementById('confidence-score').textContent = `${confidence}%`;
        
        const confidenceFill = document.getElementById('confidence-fill');
        if (confidenceFill) {
            confidenceFill.style.width = `${confidence}%`;
        }
        
        showToast(`Object detected: ${randomObject} (${confidence}% confidence)`);
    }, 1500);
}

/**
 * Initialize text analysis demo
 */
function initializeTextAnalysis() {
    if (elements.analyzeTextBtn && elements.textInput) {
        elements.analyzeTextBtn.addEventListener('click', analyzeText);
    }
}

/**
 * Analyze text sentiment (simulated)
 */
function analyzeText() {
    const text = elements.textInput.value.trim();
    
    if (!text) {
        showToast('Please enter some text to analyze', 'warning');
        return;
    }
    
    // Simulate sentiment analysis
    const sentiments = {
        positive: Math.random() * 100,
        negative: Math.random() * 100,
        neutral: Math.random() * 100
    };
    
    // Normalize percentages
    const total = sentiments.positive + sentiments.negative + sentiments.neutral;
    Object.keys(sentiments).forEach(key => {
        sentiments[key] = Math.round((sentiments[key] / total) * 100);
    });
    
    // Determine primary sentiment
    const primarySentiment = Object.keys(sentiments).reduce((a, b) => 
        sentiments[a] > sentiments[b] ? a : b
    );
    
    // Update UI
    setTimeout(() => {
        updateSentimentResults(sentiments, primarySentiment);
        showToast(`Text analyzed! Primary sentiment: ${primarySentiment}`);
    }, 1000);
}

/**
 * Update sentiment analysis results
 * @param {Object} sentiments - Sentiment percentages
 * @param {string} primary - Primary sentiment
 */
function updateSentimentResults(sentiments, primary) {
    // Update emoji and label
    const emojiMap = {
        positive: '😊',
        negative: '😔',
        neutral: '😐'
    };
    
    const labelMap = {
        positive: 'Positive',
        negative: 'Negative',
        neutral: 'Neutral'
    };
    
    document.getElementById('sentiment-emoji').textContent = emojiMap[primary];
    document.getElementById('sentiment-label').textContent = labelMap[primary];
    
    // Update progress bars
    Object.keys(sentiments).forEach(sentiment => {
        const fill = document.getElementById(`${sentiment}-fill`);
        const value = document.getElementById(`${sentiment}-value`);
        
        if (fill && value) {
            fill.style.width = `${sentiments[sentiment]}%`;
            value.textContent = `${sentiments[sentiment]}%`;
        }
    });
}

/**
 * Initialize prediction demo
 */
function initializePredictionDemo() {
    const generateBtn = document.getElementById('generate-prediction');
    const dataPointsSlider = document.getElementById('data-points');
    const dataPointsValue = document.getElementById('data-points-value');
    
    if (generateBtn) {
        generateBtn.addEventListener('click', generatePrediction);
    }
    
    if (dataPointsSlider && dataPointsValue) {
        dataPointsSlider.addEventListener('input', (e) => {
            dataPointsValue.textContent = e.target.value;
        });
    }
}

/**
 * Generate prediction chart (simulated)
 */
function generatePrediction() {
    const dataPoints = parseInt(document.getElementById('data-points').value);
    const model = document.getElementById('prediction-model').value;
    
    // Simulate chart generation
    if (elements.chartCanvas) {
        drawPredictionChart(dataPoints, model);
    }
    
    showToast(`Generated prediction using ${model} model with ${dataPoints} data points`);
}

/**
 * Draw prediction chart on canvas
 * @param {number} dataPoints - Number of data points
 * @param {string} model - Model type
 */
function drawPredictionChart(dataPoints, model) {
    const canvas = elements.chartCanvas;
    const ctx = canvas.getContext('2d');
    
    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Set up chart
    const padding = 40;
    const chartWidth = canvas.width - (padding * 2);
    const chartHeight = canvas.height - (padding * 2);
    
    // Generate data points
    const data = [];
    for (let i = 0; i < dataPoints; i++) {
        const x = i / (dataPoints - 1);
        let y;
        
        switch (model) {
            case 'linear':
                y = 0.3 + (x * 0.4) + (Math.random() * 0.2 - 0.1);
                break;
            case 'polynomial':
                y = 0.1 + (x * x * 0.8) + (Math.random() * 0.15 - 0.075);
                break;
            case 'neural':
                y = 0.2 + Math.sin(x * Math.PI * 2) * 0.2 + x * 0.3 + (Math.random() * 0.1 - 0.05);
                break;
            default:
                y = Math.random();
        }
        
        data.push({ x, y: Math.max(0, Math.min(1, y)) });
    }
    
    // Draw axes
    ctx.strokeStyle = '#e5e7eb';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(padding, padding);
    ctx.lineTo(padding, canvas.height - padding);
    ctx.lineTo(canvas.width - padding, canvas.height - padding);
    ctx.stroke();
    
    // Draw data points and line
    ctx.strokeStyle = '#6366f1';
    ctx.fillStyle = '#6366f1';
    ctx.lineWidth = 2;
    
    ctx.beginPath();
    data.forEach((point, index) => {
        const x = padding + (point.x * chartWidth);
        const y = padding + ((1 - point.y) * chartHeight);
        
        if (index === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
        
        // Draw point
        ctx.fillRect(x - 2, y - 2, 4, 4);
    });
    ctx.stroke();
    
    // Add labels
    ctx.fillStyle = '#6b7280';
    ctx.font = '12px Inter';
    ctx.fillText('Time', canvas.width / 2, canvas.height - 10);
    
    ctx.save();
    ctx.translate(15, canvas.height / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.fillText('Value', 0, 0);
    ctx.restore();
}

// ===================================
// INSIGHTS MODULE
// ===================================

/**
 * Initialize insights and analytics
 */
function initializeInsights() {
    // Time filter buttons
    const timeFilters = document.querySelectorAll('.time-filter');
    timeFilters.forEach(filter => {
        filter.addEventListener('click', handleTimeFilterClick);
    });
    
    // Start real-time updates
    startRealTimeUpdates();
    
    // Initialize growth chart
    initializeGrowthChart();
}

/**
 * Handle time filter clicks
 * @param {Event} e - Click event
 */
function handleTimeFilterClick(e) {
    const filters = document.querySelectorAll('.time-filter');
    filters.forEach(f => f.classList.remove('active'));
    e.target.classList.add('active');
    
    // Update chart based on selected period
    updateGrowthChart(e.target.dataset.period);
}

/**
 * Start real-time activity updates
 */
function startRealTimeUpdates() {
    const activities = [
        { icon: 'fa-brain', text: 'New AI model trained', type: 'training' },
        { icon: 'fa-chart-line', text: 'Prediction accuracy improved', type: 'prediction' },
        { icon: 'fa-users', text: 'User milestone reached', type: 'users' },
        { icon: 'fa-database', text: 'Data processing completed', type: 'data' },
        { icon: 'fa-rocket', text: 'Model deployment successful', type: 'deployment' },
        { icon: 'fa-shield-alt', text: 'Security scan completed', type: 'security' }
    ];
    
    setInterval(() => {
        addNewActivity(activities[Math.floor(Math.random() * activities.length)]);
    }, 10000); // New activity every 10 seconds
}

/**
 * Add new activity to the feed
 * @param {Object} activity - Activity object
 */
function addNewActivity(activity) {
    const activityFeed = document.querySelector('.activity-feed');
    if (!activityFeed) return;
    
    const activityItem = document.createElement('div');
    activityItem.className = 'activity-item';
    activityItem.style.opacity = '0';
    activityItem.style.transform = 'translateX(100%)';
    
    const randomValue = Math.floor(Math.random() * 1000) + 100;
    const timeAgo = 'Just now';
    
    activityItem.innerHTML = `
        <div class="activity-icon">
            <i class="fas ${activity.icon}"></i>
        </div>
        <div class="activity-content">
            <span class="activity-text">${activity.text}: ${randomValue}</span>
            <span class="activity-time">${timeAgo}</span>
        </div>
    `;
    
    // Remove oldest activity if more than 4
    const existingActivities = activityFeed.querySelectorAll('.activity-item');
    if (existingActivities.length >= 4) {
        existingActivities[existingActivities.length - 1].remove();
    }
    
    // Add new activity at the top
    activityFeed.insertBefore(activityItem, activityFeed.firstChild);
    
    // Animate in
    setTimeout(() => {
        activityItem.style.opacity = '1';
        activityItem.style.transform = 'translateX(0)';
    }, 100);
}

/**
 * Initialize growth chart
 */
function initializeGrowthChart() {
    const canvas = document.getElementById('growth-chart');
    if (canvas) {
        drawGrowthChart(canvas, '1y');
    }
}

/**
 * Update growth chart
 * @param {string} period - Time period
 */
function updateGrowthChart(period) {
    const canvas = document.getElementById('growth-chart');
    if (canvas) {
        drawGrowthChart(canvas, period);
    }
}

/**
 * Draw growth chart
 * @param {HTMLCanvasElement} canvas - Canvas element
 * @param {string} period - Time period
 */
function drawGrowthChart(canvas, period) {
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Generate sample data based on period
    const dataPoints = period === '1y' ? 12 : period === '5y' ? 60 : 120;
    const data = [];
    
    for (let i = 0; i < dataPoints; i++) {
        const growth = Math.pow(1.15, i / 12) * 50 + (Math.random() * 20 - 10);
        data.push(Math.max(0, growth));
    }
    
    // Chart settings
    const padding = 40;
    const chartWidth = canvas.width - (padding * 2);
    const chartHeight = canvas.height - (padding * 2);
    const maxValue = Math.max(...data);
    
    // Draw grid
    ctx.strokeStyle = '#f3f4f6';
    ctx.lineWidth = 1;
    
    for (let i = 0; i <= 5; i++) {
        const y = padding + (i / 5) * chartHeight;
        ctx.beginPath();
        ctx.moveTo(padding, y);
        ctx.lineTo(canvas.width - padding, y);
        ctx.stroke();
    }
    
    // Draw data line
    ctx.strokeStyle = '#6366f1';
    ctx.lineWidth = 3;
    ctx.beginPath();
    
    data.forEach((value, index) => {
        const x = padding + (index / (data.length - 1)) * chartWidth;
        const y = padding + ((maxValue - value) / maxValue) * chartHeight;
        
        if (index === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
    });
    
    ctx.stroke();
    
    // Add gradient fill
    const gradient = ctx.createLinearGradient(0, padding, 0, canvas.height - padding);
    gradient.addColorStop(0, 'rgba(99, 102, 241, 0.3)');
    gradient.addColorStop(1, 'rgba(99, 102, 241, 0)');
    
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.moveTo(padding, canvas.height - padding);
    
    data.forEach((value, index) => {
        const x = padding + (index / (data.length - 1)) * chartWidth;
        const y = padding + ((maxValue - value) / maxValue) * chartHeight;
        ctx.lineTo(x, y);
    });
    
    ctx.lineTo(canvas.width - padding, canvas.height - padding);
    ctx.closePath();
    ctx.fill();
}

// ===================================
// CONTACT FORM MODULE
// ===================================

/**
 * Initialize contact form functionality
 */
function initializeContact() {
    if (elements.contactForm) {
        elements.contactForm.addEventListener('submit', handleContactSubmit);
    }
    
    // Add floating label animation
    const formInputs = document.querySelectorAll('.form-group input, .form-group textarea');
    formInputs.forEach(input => {
        input.addEventListener('focus', handleInputFocus);
        input.addEventListener('blur', handleInputBlur);
    });
}

/**
 * Handle contact form submission
 * @param {Event} e - Submit event
 */
function handleContactSubmit(e) {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(elements.contactForm);
    const data = Object.fromEntries(formData);
    
    // Validate form
    if (!validateContactForm(data)) {
        return;
    }
    
    // Show loading state
    setSubmitButtonLoading(true);
    
    // Simulate form submission
    setTimeout(() => {
        setSubmitButtonLoading(false);
        setSubmitButtonSuccess(true);
        
        showToast('Message sent successfully! We\'ll get back to you soon.', 'success');
        elements.contactForm.reset();
        
        // Reset success state after 3 seconds
        setTimeout(() => {
            setSubmitButtonSuccess(false);
        }, 3000);
    }, 2000);
}

/**
 * Validate contact form
 * @param {Object} data - Form data
 * @returns {boolean} - Validation result
 */
function validateContactForm(data) {
    const errors = [];
    
    // Required fields
    if (!data.name || data.name.trim().length < 2) {
        errors.push('Please enter a valid name (minimum 2 characters)');
    }
    
    if (!data.email || !isValidEmail(data.email)) {
        errors.push('Please enter a valid email address');
    }
    
    if (!data.subject) {
        errors.push('Please select a subject');
    }
    
    if (!data.message || data.message.trim().length < 10) {
        errors.push('Please enter a message (minimum 10 characters)');
    }
    
    // Show errors if any
    if (errors.length > 0) {
        showToast(errors.join('<br>'), 'error');
        return false;
    }
    
    return true;
}

/**
 * Validate email format
 * @param {string} email - Email address
 * @returns {boolean} - Validation result
 */
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Set submit button loading state
 * @param {boolean} loading - Loading state
 */
function setSubmitButtonLoading(loading) {
    if (!elements.submitBtn) return;
    
    elements.submitBtn.classList.toggle('loading', loading);
    elements.submitBtn.disabled = loading;
    
    const btnText = elements.submitBtn.querySelector('.btn-text');
    const btnLoading = elements.submitBtn.querySelector('.btn-loading');
    
    if (btnText && btnLoading) {
        btnText.style.display = loading ? 'none' : 'flex';
        btnLoading.style.display = loading ? 'flex' : 'none';
    }
}

/**
 * Set submit button success state
 * @param {boolean} success - Success state
 */
function setSubmitButtonSuccess(success) {
    if (!elements.submitBtn) return;
    
    elements.submitBtn.classList.toggle('success', success);
    
    const btnText = elements.submitBtn.querySelector('.btn-text');
    if (btnText) {
        btnText.innerHTML = success ? 
            '<i class="fas fa-check"></i> Message Sent!' : 
            '<i class="fas fa-paper-plane"></i> Send Message';
    }
}

/**
 * Handle input focus
 * @param {Event} e - Focus event
 */
function handleInputFocus(e) {
    e.target.parentElement.classList.add('focused');
}

/**
 * Handle input blur
 * @param {Event} e - Blur event
 */
function handleInputBlur(e) {
    if (!e.target.value) {
        e.target.parentElement.classList.remove('focused');
    }
}

// ===================================
// SCROLL EFFECTS MODULE
// ===================================

/**
 * Initialize scroll-based effects
 */
function initializeScrollEffects() {
    window.addEventListener('scroll', handleScroll);
    
    // Initialize intersection observer for animations
    initializeScrollAnimations();
}

/**
 * Handle scroll events
 */
function handleScroll() {
    const scrollTop = window.pageYOffset;
    
    // Update active navigation link based on scroll position
    updateActiveNavOnScroll();
    
    // Show/hide back to top button
    if (elements.backToTop) {
        elements.backToTop.classList.toggle('visible', scrollTop > 500);
    }
    
    // Parallax effect for hero section
    const hero = document.querySelector('.hero');
    if (hero && scrollTop < window.innerHeight) {
        const parallaxSpeed = 0.5;
        hero.style.transform = `translateY(${scrollTop * parallaxSpeed}px)`;
    }
}

/**
 * Update active navigation link based on scroll position
 */
function updateActiveNavOnScroll() {
    const sections = document.querySelectorAll('section[id]');
    const scrollPos = window.scrollY + CONFIG.scrollOffset;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        
        if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
            elements.navLinks.forEach(link => {
                link.classList.toggle('active', link.getAttribute('href') === `#${sectionId}`);
            });
        }
    });
}

/**
 * Initialize scroll-triggered animations
 */
function initializeScrollAnimations() {
    // Check if Intersection Observer is supported
    if ('IntersectionObserver' in window) {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                }
            });
        }, observerOptions);
        
        // Observe elements with animation classes
        const animatedElements = document.querySelectorAll('[data-aos]');
        animatedElements.forEach(el => observer.observe(el));
    }
}

// ===================================
// UTILITY FUNCTIONS MODULE
// ===================================

/**
 * Initialize utility functions
 */
function initializeUtilities() {
    // Back to top button
    if (elements.backToTop) {
        elements.backToTop.addEventListener('click', () => {
            smoothScrollTo(0);
        });
    }
    
    // Initialize performance monitoring
    initializePerformanceMonitoring();
}

/**
 * Smooth scroll to position
 * @param {number} targetY - Target Y position
 */
function smoothScrollTo(targetY) {
    const startY = window.pageYOffset;
    const distance = targetY - startY;
    const duration = Math.min(Math.abs(distance) / 2, 800);
    let startTime = null;
    
    function animation(currentTime) {
        if (startTime === null) startTime = currentTime;
        const timeElapsed = currentTime - startTime;
        const progress = Math.min(timeElapsed / duration, 1);
        
        // Easing function (ease-out)
        const easeOut = 1 - Math.pow(1 - progress, 3);
        
        window.scrollTo(0, startY + (distance * easeOut));
        
        if (timeElapsed < duration) {
            requestAnimationFrame(animation);
        }
    }
    
    requestAnimationFrame(animation);
}

/**
 * Show toast notification
 * @param {string} message - Toast message
 * @param {string} type - Toast type ('success', 'error', 'warning', 'info')
 */
function showToast(message, type = 'info') {
    // Create toast element
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
        <div class="toast-content">
            <i class="toast-icon fas ${getToastIcon(type)}"></i>
            <span class="toast-message">${message}</span>
            <button class="toast-close" onclick="this.parentElement.parentElement.remove()">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `;
    
    // Add toast styles if not already present
    if (!document.querySelector('#toast-styles')) {
        const toastStyles = document.createElement('style');
        toastStyles.id = 'toast-styles';
        toastStyles.textContent = `
            .toast {
                position: fixed;
                top: 20px;
                right: 20px;
                background: var(--bg-primary);
                border: 1px solid var(--border-color);
                border-radius: var(--radius-lg);
                box-shadow: var(--shadow-xl);
                padding: var(--space-4);
                max-width: 400px;
                z-index: var(--z-toast);
                animation: slideInFromRight 0.3s ease-out;
            }
            
            .toast-content {
                display: flex;
                align-items: center;
                gap: var(--space-3);
            }
            
            .toast-icon {
                flex-shrink: 0;
            }
            
            .toast-message {
                flex: 1;
                color: var(--text-primary);
            }
            
            .toast-close {
                background: none;
                border: none;
                color: var(--text-secondary);
                cursor: pointer;
                padding: var(--space-1);
            }
            
            .toast-success .toast-icon { color: var(--success-color); }
            .toast-error .toast-icon { color: var(--error-color); }
            .toast-warning .toast-icon { color: var(--warning-color); }
            .toast-info .toast-icon { color: var(--primary-color); }
        `;
        document.head.appendChild(toastStyles);
    }
    
    // Add to page
    document.body.appendChild(toast);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (toast.parentElement) {
            toast.style.animation = 'slideInFromRight 0.3s ease-out reverse';
            setTimeout(() => toast.remove(), 300);
        }
    }, 5000);
}

/**
 * Get toast icon based on type
 * @param {string} type - Toast type
 * @returns {string} - Icon class
 */
function getToastIcon(type) {
    const icons = {
        success: 'fa-check-circle',
        error: 'fa-exclamation-circle',
        warning: 'fa-exclamation-triangle',
        info: 'fa-info-circle'
    };
    return icons[type] || icons.info;
}

/**
 * Show modal dialog
 * @param {string} content - Modal content
 */
function showModal(content) {
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3>Information</h3>
                <button class="modal-close" onclick="this.closest('.modal-overlay').remove()">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            <div class="modal-body">
                <p>${content}</p>
            </div>
            <div class="modal-footer">
                <button class="btn btn-primary" onclick="this.closest('.modal-overlay').remove()">
                    Close
                </button>
            </div>
        </div>
    `;
    
    // Add modal styles if not already present
    if (!document.querySelector('#modal-styles')) {
        const modalStyles = document.createElement('style');
        modalStyles.id = 'modal-styles';
        modalStyles.textContent = `
            .modal-overlay {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.5);
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: var(--z-modal);
                animation: fadeIn 0.3s ease-out;
            }
            
            .modal-content {
                background: var(--bg-primary);
                border-radius: var(--radius-xl);
                box-shadow: var(--shadow-2xl);
                max-width: 500px;
                width: 90%;
                max-height: 80vh;
                overflow: auto;
                animation: scaleIn 0.3s ease-out;
            }
            
            .modal-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                padding: var(--space-6);
                border-bottom: 1px solid var(--border-color);
            }
            
            .modal-header h3 {
                margin: 0;
                color: var(--text-primary);
            }
            
            .modal-close {
                background: none;
                border: none;
                color: var(--text-secondary);
                cursor: pointer;
                padding: var(--space-2);
                border-radius: var(--radius-md);
            }
            
            .modal-body {
                padding: var(--space-6);
            }
            
            .modal-footer {
                padding: var(--space-6);
                border-top: 1px solid var(--border-color);
                text-align: right;
            }
            
            @keyframes fadeIn {
                from { opacity: 0; }
                to { opacity: 1; }
            }
        `;
        document.head.appendChild(modalStyles);
    }
    
    document.body.appendChild(modal);
    
    // Close on overlay click
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.remove();
        }
    });
}

/**
 * Initialize performance monitoring
 */
function initializePerformanceMonitoring() {
    // Monitor page load time
    window.addEventListener('load', () => {
        const loadTime = performance.now();
        console.log(`🚀 Page loaded in ${Math.round(loadTime)}ms`);
        
        // Send analytics (if implemented)
        if (typeof gtag !== 'undefined') {
            gtag('event', 'timing_complete', {
                name: 'load',
                value: Math.round(loadTime)
            });
        }
    });
    
    // Monitor memory usage (if available)
    if (performance.memory) {
        setInterval(() => {
            const memory = performance.memory;
            if (memory.usedJSHeapSize > memory.jsHeapSizeLimit * 0.9) {
                console.warn('High memory usage detected');
            }
        }, 30000);
    }
}

// ===================================
// COOKIE CONSENT MODULE
// ===================================

/**
 * Initialize cookie consent functionality
 */
function initializeCookies() {
    // Show cookie banner if consent not given
    if (!state.cookieConsent) {
        setTimeout(() => {
            if (elements.cookieBanner) {
                elements.cookieBanner.classList.add('show');
            }
        }, 2000);
    }
    
    // Cookie consent handlers
    if (elements.cookieAccept) {
        elements.cookieAccept.addEventListener('click', acceptCookies);
    }
    
    if (elements.cookieDecline) {
        elements.cookieDecline.addEventListener('click', declineCookies);
    }
}

/**
 * Accept cookies
 */
function acceptCookies() {
    localStorage.setItem('cookieConsent', 'accepted');
    state.cookieConsent = 'accepted';
    hideCookieBanner();
    
    // Initialize analytics (if implemented)
    initializeAnalytics();
    
    showToast('Cookie preferences saved', 'success');
}

/**
 * Decline cookies
 */
function declineCookies() {
    localStorage.setItem('cookieConsent', 'declined');
    state.cookieConsent = 'declined';
    hideCookieBanner();
    
    showToast('Cookie preferences saved', 'info');
}

/**
 * Hide cookie banner
 */
function hideCookieBanner() {
    if (elements.cookieBanner) {
        elements.cookieBanner.classList.remove('show');
    }
}

/**
 * Initialize analytics (placeholder)
 */
function initializeAnalytics() {
    // Initialize Google Analytics, Facebook Pixel, etc.
    console.log('📊 Analytics initialized');
}

// ===================================
// ERROR HANDLING & DEBUGGING
// ===================================

/**
 * Global error handler
 */
window.addEventListener('error', (e) => {
    console.error('JavaScript Error:', e.error);
    
    // Show user-friendly error message in development
    if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
        showToast(`Error: ${e.error.message}`, 'error');
    }
});

/**
 * Unhandled promise rejection handler
 */
window.addEventListener('unhandledrejection', (e) => {
    console.error('Unhandled Promise Rejection:', e.reason);
    
    // Prevent the default browser behavior
    e.preventDefault();
});

// ===================================
// SERVICE WORKER REGISTRATION
// ===================================

/**
 * Register service worker for PWA functionality
 */
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('🔧 Service Worker registered:', registration);
            })
            .catch(error => {
                console.log('Service Worker registration failed:', error);
            });
    });
}

// ===================================
// EXPORT FOR TESTING (if using modules)
// ===================================

// Uncomment if using ES6 modules
// export {
//     initializeNavigation,
//     initializeTheme,
//     initializeShowcase,
//     smoothScrollTo,
//     showToast,
//     validateContactForm
// };

console.log('🎯 AI Trends Hub JavaScript loaded successfully!');