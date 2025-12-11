// ===========================
// 1. DOM Ready and Loading Screen
// ===========================
document.addEventListener('DOMContentLoaded', function() {
    const loader = document.getElementById('loader');
    
    // Simulate loading
    setTimeout(() => {
        loader.style.opacity = '0';
        loader.style.visibility = 'hidden';
        setTimeout(() => {
            loader.style.display = 'none';
        }, 300);
    }, 1000);
    
    // Initialize all components
    initThemeToggle();
    initMobileNavigation();
    initSlider();
    initForm();
    initFAQ();
    initModal();
    initScrollToTop();
    initSmoothScrolling();
    initializeRealTimeValidation();  // TAMBAHKAN INI
    initializeAllButtons();           // TAMBAHKAN INI
    
    // Set min date for event date
    const today = new Date().toISOString().split('T')[0];
    const eventDateInput = document.getElementById('event_date');
    if (eventDateInput) {
        eventDateInput.min = today;
    }
    
    // Initialize form with first step active
    const formSteps = document.querySelectorAll('.form-step');
    if (formSteps.length > 0) {
        formSteps.forEach(step => step.classList.remove('active'));
        formSteps[0].classList.add('active');
    }
    
    console.log('The Curator Event website initialized successfully!');
});

// ===========================
// 2. Dark Mode Toggle
// ===========================
function initThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    const body = document.body;
    
    if (!themeToggle) return;
    
    // Check for saved theme preference or default to light
    const savedTheme = localStorage.getItem('theme') || 'light';
    
    // Apply saved theme
    if (savedTheme === 'dark') {
        body.classList.add('dark-mode');
    }
    
    themeToggle.addEventListener('click', () => {
        body.classList.toggle('dark-mode');
        
        // Save theme preference
        const isDarkMode = body.classList.contains('dark-mode');
        localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
        
        // Add animation effect
        themeToggle.style.transform = 'scale(0.9)';
        setTimeout(() => {
            themeToggle.style.transform = '';
        }, 200);
    });
}

// ===========================
// 3. Mobile Navigation
// ===========================
function initMobileNavigation() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    
    if (!hamburger || !navMenu) return;
    
    hamburger.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        const icon = hamburger.querySelector('i');
        if (navMenu.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
            hamburger.setAttribute('aria-expanded', 'true');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
            hamburger.setAttribute('aria-expanded', 'false');
        }
    });
    
    // Close menu when clicking on a link
    document.querySelectorAll('#navMenu a').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            const icon = hamburger.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
            hamburger.setAttribute('aria-expanded', 'false');
        });
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', function(event) {
        if (!navMenu.contains(event.target) && !hamburger.contains(event.target) && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            const icon = hamburger.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
            hamburger.setAttribute('aria-expanded', 'false');
        }
    });
}

// ===========================
// 4. Image Slider
// ===========================
function initSlider() {
    const slides = document.querySelectorAll('.slide');
    if (slides.length === 0) return;
    
    let currentSlide = 0;
    let slideInterval;
    
    function nextSlide() {
        slides[currentSlide].classList.remove('active');
        currentSlide = (currentSlide + 1) % slides.length;
        slides[currentSlide].classList.add('active');
    }
    
    function prevSlide() {
        slides[currentSlide].classList.remove('active');
        currentSlide = (currentSlide - 1 + slides.length) % slides.length;
        slides[currentSlide].classList.add('active');
    }
    
    function startSlider() {
        slideInterval = setInterval(nextSlide, 5000);
    }
    
    function stopSlider() {
        clearInterval(slideInterval);
    }
    
    // Start slider
    startSlider();
    
    // Pause on hover
    const sliderWrapper = document.querySelector('.slider-wrapper');
    if (sliderWrapper) {
        sliderWrapper.addEventListener('mouseenter', stopSlider);
        sliderWrapper.addEventListener('mouseleave', startSlider);
        
        // Touch events for mobile swipe
        let touchStartX = 0;
        let touchEndX = 0;
        
        sliderWrapper.addEventListener('touchstart', function(e) {
            touchStartX = e.changedTouches[0].screenX;
            stopSlider();
        }, { passive: true });
        
        sliderWrapper.addEventListener('touchend', function(e) {
            touchEndX = e.changedTouches[0].screenX;
            handleSwipe();
            startSlider();
        }, { passive: true });
        
        function handleSwipe() {
            const swipeThreshold = 50;
            const diff = touchStartX - touchEndX;
            
            if (Math.abs(diff) > swipeThreshold) {
                if (diff > 0) {
                    // Swipe left - next slide
                    nextSlide();
                } else {
                    // Swipe right - previous slide
                    prevSlide();
                }
            }
        }
    }
}

// ===========================
// 5. Multi-Step Form
// ===========================
function initForm() {
    const formSteps = document.querySelectorAll('.form-step');
    const progressSteps = document.querySelectorAll('.progress-step');
    const consultationForm = document.getElementById('consultation-form');
    
    if (formSteps.length === 0 || !consultationForm) return;
    
    let currentStep = 0;
    
    // Form data object
    const formData = {
        event_type: '',
        budget_range: '',
        event_date: '',
        guest_count: '',
        nama: '',
        email: '',
        phone: ''
    };
    
    // Show specific step
    function showStep(stepIndex) {
        // Validate step index
        if (stepIndex < 0 || stepIndex >= formSteps.length) return;
        
        // Hide all steps
        formSteps.forEach(step => {
            step.classList.remove('active');
        });
        
        // Show current step
        formSteps[stepIndex].classList.add('active');
        
        // Update progress bar
        updateProgressBar(stepIndex);
        
        // Update current step
        currentStep = stepIndex;
        
        // Scroll to form on desktop
        if (window.innerWidth > 768) {
            consultationForm.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
    }
    
    // Update progress bar
    function updateProgressBar(stepIndex) {
        progressSteps.forEach((step, index) => {
            step.classList.remove('active', 'completed');
            if (index < stepIndex) {
                step.classList.add('completed');
            } else if (index === stepIndex) {
                step.classList.add('active');
            }
        });
    }
    
    // Validate individual input
    function validateInput(input) {
        const errorElement = document.getElementById(`error-${input.id}`);
        if (!errorElement) return true;
        
        let isValid = true;
        let errorMessage = '';
        
        // Check required
        if (input.hasAttribute('required') && !input.value.trim()) {
            isValid = false;
            errorMessage = `${input.previousElementSibling?.textContent || 'Field ini'} wajib diisi.`;
        }
        
        // Email validation
        else if (input.type === 'email' && input.value.trim()) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(input.value.trim())) {
                isValid = false;
                errorMessage = 'Format email tidak valid.';
            }
        }
        
        // Phone validation
        else if (input.type === 'tel' && input.value.trim()) {
            const phoneRegex = /^[0-9]{10,15}$/;
            const cleanedPhone = input.value.trim().replace(/\D/g, '');
            if (!phoneRegex.test(cleanedPhone)) {
                isValid = false;
                errorMessage = 'Nomor telepon harus 10-15 digit angka.';
            }
        }
        
        // Date validation
        else if (input.type === 'date' && input.value) {
            const selectedDate = new Date(input.value);
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            
            if (selectedDate < today) {
                isValid = false;
                errorMessage = 'Tanggal harus di masa depan.';
            }
        }
        
        // Name validation
        else if (input.id === 'nama' && input.value.trim()) {
            if (input.value.trim().length < 3) {
                isValid = false;
                errorMessage = 'Nama minimal 3 karakter.';
            }
        }
        
        // Select validation
        else if (input.tagName === 'SELECT' && input.hasAttribute('required') && input.value === '') {
            isValid = false;
            errorMessage = `${input.previousElementSibling?.textContent || 'Pilihan ini'} wajib dipilih.`;
        }
        
        if (!isValid) {
            errorElement.textContent = errorMessage;
            errorElement.style.display = 'block';
            input.classList.add('error');
            // Add shake animation
            input.style.animation = 'shake 0.5s';
            setTimeout(() => {
                input.style.animation = '';
            }, 500);
        } else {
            errorElement.style.display = 'none';
            input.classList.remove('error');
        }
        
        return isValid;
    }
    
    // Validate entire step
    function validateStep(stepIndex) {
        const stepElement = formSteps[stepIndex];
        const requiredInputs = stepElement.querySelectorAll('[required]');
        let isValid = true;
        let firstInvalidInput = null;
        
        requiredInputs.forEach(input => {
            if (!validateInput(input)) {
                isValid = false;
                if (!firstInvalidInput) {
                    firstInvalidInput = input;
                }
            }
        });
        
        if (firstInvalidInput) {
            firstInvalidInput.focus();
        }
        
        return isValid;
    }
    
    // Save step data
    function saveStepData(stepIndex) {
        const stepElement = formSteps[stepIndex];
        const inputs = stepElement.querySelectorAll('input, select, textarea');
        
        inputs.forEach(input => {
            if (input.name) {
                formData[input.name] = input.value;
            }
        });
    }
    
    // Next buttons
    document.querySelectorAll('.btn-next').forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            
            // Check if this is the final submit button
            if (button.classList.contains('btn-submit-form')) {
                return; // Let form submit handle it
            }
            
            if (validateStep(currentStep)) {
                saveStepData(currentStep);
                if (currentStep < formSteps.length - 1) {
                    showStep(currentStep + 1);
                }
            }
        });
    });
    
    // Previous buttons
    document.querySelectorAll('.btn-prev').forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            if (currentStep > 0) {
                showStep(currentStep - 1);
            }
        });
    });
    
    // Form submission
    consultationForm.addEventListener('submit', function(e) {
        e.preventDefault();
        e.stopPropagation();
        
        // Validate final step
        if (!validateStep(currentStep)) {
            return;
        }
        
        // Save all data
        saveStepData(currentStep);
        
        // Show loading state
        const submitBtn = consultationForm.querySelector('.btn-submit-form');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Mengirim...';
        submitBtn.disabled = true;
        
        // Simulate API call
        setTimeout(() => {
            // Prepare WhatsApp message
            const waNumber = "6282347596972";
            
            const eventTypeMap = {
                'wedding': 'Pernikahan Eksklusif',
                'corporate': 'Acara Korporat',
                'private': 'Perayaan Pribadi',
                'other': 'Lainnya (Custom Event)'
            };
            
            const budgetMap = {
                '<50': 'Di bawah 50 juta',
                '50-200': '50 - 200 juta',
                '200-500': '200 - 500 juta',
                '>500': 'Di atas 500 juta'
            };
            
            const guestMap = {
                '<50': 'Kurang dari 50',
                '50-200': '50 - 200',
                '200-500': '200 - 500',
                '>500': 'Lebih dari 500'
            };
            
            let message = `*✨ PERMINTAAN KONSULTASI BARU - THE CURATOR EVENT ✨*\n\n`;
            message += `*📋 DETAIL ACARA:*\n`;
            message += `• Jenis Acara: ${eventTypeMap[formData.event_type] || formData.event_type}\n`;
            message += `• Estimasi Budget: ${budgetMap[formData.budget_range] || 'Tidak ditentukan'}\n`;
            message += `• Tanggal Acara: ${formData.event_date || 'Belum ditentukan'}\n`;
            message += `• Estimasi Tamu: ${guestMap[formData.guest_count] || 'Tidak ditentukan'}\n\n`;
            
            message += `*👤 KONTAK KLIEN:*\n`;
            message += `• Nama: ${formData.nama}\n`;
            message += `• Email: ${formData.email}\n`;
            message += `• Telepon: ${formData.phone}\n\n`;
            
            message += `*📅 MOHON TINDAK LANJUTI SEGERA*`;
            
            // Open WhatsApp in new tab
            const waURL = `https://wa.me/${waNumber}?text=${encodeURIComponent(message)}`;
            window.open(waURL, '_blank');
            
            // Show success message
            showConfirmationModal(formData);
            
            // Reset form
            consultationForm.reset();
            Object.keys(formData).forEach(key => formData[key] = '');
            currentStep = 0;
            showStep(currentStep);
            updateProgressBar(currentStep);
            
            // Restore button state
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }, 1500);
    });
    
    // Initialize the first step
    showStep(currentStep);
}

// ===========================
// 6. FAQ Accordion
// ===========================
function initFAQ() {
    const accordionItems = document.querySelectorAll('.accordion-item');
    
    accordionItems.forEach(item => {
        const title = item.querySelector('.accordion-title');
        
        title.addEventListener('click', () => {
            // Close other items
            accordionItems.forEach(otherItem => {
                if (otherItem !== item && otherItem.classList.contains('active')) {
                    otherItem.classList.remove('active');
                }
            });
            
            // Toggle current item
            item.classList.toggle('active');
            
            // Add animation
            if (item.classList.contains('active')) {
                item.style.transform = 'scale(1.02)';
                setTimeout(() => {
                    item.style.transform = '';
                }, 300);
            }
        });
        
        // Keyboard navigation
        title.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                title.click();
            }
        });
    });
}

// ===========================
// 7. Modal Detail Layanan
// ===========================
function initModal() {
    const modal = document.getElementById('service-modal');
    const confirmationModal = document.getElementById('confirmation-modal');
    const closeBtns = document.querySelectorAll('.close-btn');
    const openModalBtns = document.querySelectorAll('.open-modal-btn');
    
    if (!modal || !confirmationModal) return;
    
    // Service data
    const services = {
        1: {
            title: 'Pernikahan Eksklusif',
            description: 'Sentuhan kemewahan dan kehangatan untuk momen paling sakral Anda. Setiap detail dirancang dengan cermat untuk menciptakan pengalaman yang tak terlupakan.',
            features: [
                'Konsultasi konsep dan tema eksklusif',
                'Kurasi vendor premium (dekorasi, catering, fotografi)',
                'Manajemen hari-H lengkap dengan koordinator pribadi',
                'Dokumentasi profesional dengan album premium',
                'Customized guest experience dan souvenir'
            ],
            image: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=600&q=80'
        },
        2: {
            title: 'Konferensi Korporat',
            description: 'Menciptakan setting yang berkelas untuk event bisnis dan seminar Anda. Tingkatkan citra perusahaan dengan acara yang profesional dan mengesankan.',
            features: [
                'Perencanaan konsep bisnis yang profesional',
                'Setup teknologi dan audiovisual lengkap',
                'Branding dan marketing materials',
                'Catering premium dengan menu bisnis',
                'Networking session dengan kurasi tamu'
            ],
            image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=600&q=80'
        },
        3: {
            title: 'Perayaan Pribadi',
            description: 'Pesta yang dirancang khusus, memadukan keindahan dan esensi personal. Buat momen spesial Anda menjadi lebih berarti dengan sentuhan eksklusif.',
            features: [
                'Desain tema personal sesuai karakter Anda',
                'Entertainment dan aktivitas yang disesuaikan',
                'Katering dengan menu personalized',
                'Dekorasi immersive dan interaktif',
                'Souvenir dan memento yang bermakna'
            ],
            image: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=600&q=80'
        }
    };
    
    // Open modal for service details
    openModalBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            
            const serviceId = parseInt(btn.getAttribute('data-id'));
            const service = services[serviceId];
            
            if (service) {
                document.getElementById('modal-img').src = service.image;
                document.getElementById('modal-img').alt = service.title;
                document.getElementById('modal-title').textContent = service.title;
                document.getElementById('modal-desc').textContent = service.description;
                
                const featuresList = document.getElementById('features-list');
                featuresList.innerHTML = '';
                
                service.features.forEach(feature => {
                    const li = document.createElement('li');
                    li.innerHTML = `<i class="fas fa-check-circle"></i> ${feature}`;
                    featuresList.appendChild(li);
                });
                
                modal.style.display = 'block';
                document.body.style.overflow = 'hidden';
                document.body.classList.add('modal-open');
                
                // Focus trap for accessibility
                trapFocus(modal);
            }
        });
        
        // Keyboard support
        btn.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                btn.click();
            }
        });
    });
    
    // Close modals
    closeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            modal.style.display = 'none';
            confirmationModal.style.display = 'none';
            document.body.style.overflow = 'auto';
            document.body.classList.remove('modal-open');
        });
        
        // Keyboard support
        btn.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                btn.click();
            }
        });
    });
    
    // Close modal when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
            document.body.classList.remove('modal-open');
        }
        if (e.target === confirmationModal) {
            confirmationModal.style.display = 'none';
            document.body.style.overflow = 'auto';
            document.body.classList.remove('modal-open');
        }
    });
    
    // Close modal with Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            modal.style.display = 'none';
            confirmationModal.style.display = 'none';
            document.body.style.overflow = 'auto';
            document.body.classList.remove('modal-open');
        }
    });
    
    // Close confirmation modal button
    const closeConfirmationBtn = document.getElementById('close-confirmation');
    if (closeConfirmationBtn) {
        closeConfirmationBtn.addEventListener('click', () => {
            confirmationModal.style.display = 'none';
            document.body.style.overflow = 'auto';
            document.body.classList.remove('modal-open');
        });
        
        // Keyboard support
        closeConfirmationBtn.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                closeConfirmationBtn.click();
            }
        });
    }
}

// ===========================
// 8. Scroll to Top Button
// ===========================
function initScrollToTop() {
    const scrollToTopBtn = document.getElementById('scrollToTop');
    
    if (!scrollToTopBtn) return;
    
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            scrollToTopBtn.classList.add('visible');
        } else {
            scrollToTopBtn.classList.remove('visible');
        }
    });
    
    scrollToTopBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
        
        // Add click animation
        scrollToTopBtn.style.transform = 'scale(0.9)';
        setTimeout(() => {
            scrollToTopBtn.style.transform = '';
        }, 200);
    });
    
    // Keyboard support
    scrollToTopBtn.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            scrollToTopBtn.click();
        }
    });
}

// ===========================
// 9. Smooth Scrolling
// ===========================
function initSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerHeight = document.querySelector('header').offsetHeight;
                const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                const navMenu = document.getElementById('navMenu');
                const hamburger = document.getElementById('hamburger');
                if (navMenu && navMenu.classList.contains('active')) {
                    navMenu.classList.remove('active');
                    const icon = hamburger.querySelector('i');
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                    hamburger.setAttribute('aria-expanded', 'false');
                }
            }
        });
    });
}

// ===========================
// 10. Confirmation Modal
// ===========================
function showConfirmationModal(formData) {
    const confirmationModal = document.getElementById('confirmation-modal');
    const confirmationTitle = document.getElementById('confirmation-title');
    const confirmationMessage = document.getElementById('confirmation-message');
    
    if (!confirmationModal || !confirmationTitle || !confirmationMessage) return;
    
    confirmationTitle.textContent = 'Permintaan Terkirim!';
    confirmationMessage.innerHTML = `
        Terima kasih <strong>${formData.nama}</strong>!<br><br>
        Tim The Curator Event akan segera menghubungi Anda di:<br>
        <strong>${formData.email}</strong> atau <strong>${formData.phone}</strong><br><br>
        <small>Jangan lupa cek folder spam/promosi jika email tidak muncul di inbox utama.</small>
    `;
    
    confirmationModal.style.display = 'block';
    document.body.style.overflow = 'hidden';
    document.body.classList.add('modal-open');
    
    // Focus trap for accessibility
    trapFocus(confirmationModal);
    
    // Auto close after 10 seconds
    const autoCloseTimeout = setTimeout(() => {
        if (confirmationModal.style.display === 'block') {
            confirmationModal.style.display = 'none';
            document.body.style.overflow = 'auto';
            document.body.classList.remove('modal-open');
        }
    }, 10000);
    
    // Clear timeout if modal is closed manually
    const closeBtn = confirmationModal.querySelector('.close-btn');
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            clearTimeout(autoCloseTimeout);
        });
    }
}

// ===========================
// 11. Real-time Validation
// ===========================
function initializeRealTimeValidation() {
    // Real-time email validation
    const emailInput = document.getElementById('email');
    if (emailInput) {
        emailInput.addEventListener('blur', function() {
            validateInput(this);
        });
        
        emailInput.addEventListener('input', function() {
            const errorElement = document.getElementById('error-email');
            if (errorElement) {
                errorElement.style.display = 'none';
                this.classList.remove('error');
            }
        });
    }
    
    // Real-time phone validation
    const phoneInput = document.getElementById('phone');
    if (phoneInput) {
        phoneInput.addEventListener('input', function() {
            // Format phone number as user types
            let value = this.value.replace(/\D/g, '');
            
            // Auto-add country code if starts with 0
            if (value.startsWith('0')) {
                value = '62' + value.substring(1);
            }
            
            this.value = value;
            
            const errorElement = document.getElementById('error-phone');
            if (errorElement) {
                errorElement.style.display = 'none';
                this.classList.remove('error');
            }
        });
        
        phoneInput.addEventListener('blur', function() {
            validateInput(this);
        });
    }
    
    // Real-time name validation
    const nameInput = document.getElementById('nama');
    if (nameInput) {
        nameInput.addEventListener('blur', function() {
            validateInput(this);
        });
        
        nameInput.addEventListener('input', function() {
            const errorElement = document.getElementById('error-nama');
            if (errorElement) {
                errorElement.style.display = 'none';
                this.classList.remove('error');
            }
        });
    }
    
    // Real-time date validation
    const dateInput = document.getElementById('event_date');
    if (dateInput) {
        dateInput.addEventListener('change', function() {
            validateInput(this);
        });
        
        dateInput.addEventListener('input', function() {
            const errorElement = document.getElementById('error-event_date');
            if (errorElement) {
                errorElement.style.display = 'none';
                this.classList.remove('error');
            }
        });
    }
    
    // Real-time select validation
    const selectInputs = document.querySelectorAll('#consultation-form select');
    selectInputs.forEach(select => {
        select.addEventListener('change', function() {
            validateInput(this);
        });
        
        select.addEventListener('focus', function() {
            const errorElement = document.getElementById(`error-${this.id}`);
            if (errorElement) {
                errorElement.style.display = 'none';
                this.classList.remove('error');
            }
        });
    });
}

// ===========================
// 12. Form Reset Function
// ===========================
function resetForm() {
    const consultationForm = document.getElementById('consultation-form');
    const formSteps = document.querySelectorAll('.form-step');
    const progressSteps = document.querySelectorAll('.progress-step');
    
    if (consultationForm) {
        consultationForm.reset();
    }
    
    // Reset to first step
    formSteps.forEach((step, index) => {
        step.classList.remove('active');
        if (index === 0) {
            step.classList.add('active');
        }
    });
    
    // Reset progress bar
    progressSteps.forEach((step, index) => {
        step.classList.remove('active', 'completed');
        if (index === 0) {
            step.classList.add('active');
        }
    });
    
    // Clear error messages
    document.querySelectorAll('.error-message').forEach(error => {
        error.style.display = 'none';
    });
    
    // Reset input borders
    document.querySelectorAll('#consultation-form input, #consultation-form select').forEach(input => {
        input.classList.remove('error');
    });
}

// ===========================
// 13. Utility Functions
// ===========================
function validatePhoneNumber(phone) {
    // Remove all non-digit characters
    const cleaned = phone.replace(/\D/g, '');
    
    // Indonesian phone number validation
    // Starts with 08 or +62 or 62
    const regex = /^(?:(?:\+|0{0,2})62|0)[1-9][0-9]{7,11}$/;
    return regex.test(cleaned) && cleaned.length >= 10 && cleaned.length <= 15;
}

// Focus trap for modal accessibility
function trapFocus(modal) {
    const focusableElements = modal.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    const firstFocusableElement = focusableElements[0];
    const lastFocusableElement = focusableElements[focusableElements.length - 1];
    
    if (firstFocusableElement) {
        setTimeout(() => firstFocusableElement.focus(), 100);
    }
    
    modal.addEventListener('keydown', function(e) {
        if (e.key === 'Tab') {
            if (e.shiftKey) {
                if (document.activeElement === firstFocusableElement) {
                    e.preventDefault();
                    lastFocusableElement.focus();
                }
            } else {
                if (document.activeElement === lastFocusableElement) {
                    e.preventDefault();
                    firstFocusableElement.focus();
                }
            }
        }
    });
}

// ===========================
// 14. Handle Browser Resize
// ===========================
window.addEventListener('resize', function() {
    // Close mobile menu on resize to desktop
    const navMenu = document.getElementById('navMenu');
    const hamburger = document.getElementById('hamburger');
    
    if (window.innerWidth > 768 && navMenu && navMenu.classList.contains('active')) {
        navMenu.classList.remove('active');
        if (hamburger) {
            const icon = hamburger.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
            hamburger.setAttribute('aria-expanded', 'false');
        }
    }
});

// ===========================
// 15. Image Loading Optimization
// ===========================
document.addEventListener('DOMContentLoaded', function() {
    // Lazy load images
    const images = document.querySelectorAll('img[data-src]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    const src = img.getAttribute('data-src');
                    if (src) {
                        img.src = src;
                        img.removeAttribute('data-src');
                    }
                    observer.unobserve(img);
                }
            });
        });
        
        images.forEach(img => {
            imageObserver.observe(img);
        });
    } else {
        // Fallback for browsers that don't support IntersectionObserver
        images.forEach(img => {
            const src = img.getAttribute('data-src');
            if (src) {
                img.src = src;
                img.removeAttribute('data-src');
            }
        });
    }
});

// ===========================
// 16. Add CSS for shake animation
// ===========================
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
        20%, 40%, 60%, 80% { transform: translateX(5px); }
    }
`;
document.head.appendChild(style);

// ===========================
// 17. Handle Form Before Unload
// ===========================
window.addEventListener('beforeunload', function(e) {
    const consultationForm = document.getElementById('consultation-form');
    let hasData = false;
    
    if (consultationForm) {
        const inputs = consultationForm.querySelectorAll('input, select, textarea');
        inputs.forEach(input => {
            if (input.value && input.value.trim() !== '') {
                hasData = true;
            }
        });
    }
    
    if (hasData) {
        // Show warning if form has data
        e.preventDefault();
        e.returnValue = '';
        return '';
    }
});

// ===========================
// 18. Initialize all buttons with proper event handling
// ===========================
function initializeAllButtons() {
    // Add click effects to all buttons
    document.querySelectorAll('button').forEach(button => {
        // Skip if button already has special handling
        if (button.classList.contains('open-modal-btn') || 
            button.classList.contains('btn-next') || 
            button.classList.contains('btn-prev') ||
            button.classList.contains('btn-submit-form') ||
            button.classList.contains('close-btn') ||
            button.classList.contains('scroll-to-top') ||
            button.classList.contains('theme-toggle') ||
            button.classList.contains('hamburger') ||
            button.id === 'close-confirmation') {
            return;
        }
        
        button.addEventListener('click', function(e) {
            // Add click animation
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 200);
        });
        
        // Keyboard support
        button.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }
        });
    });
    
    // Initialize social media buttons
    document.querySelectorAll('.social-media a').forEach(link => {
        link.addEventListener('click', function(e) {
            // Add click animation
            this.style.transform = 'scale(0.9)';
            setTimeout(() => {
                this.style.transform = '';
            }, 200);
        });
    });
}

// Validate input function (needed for real-time validation)
function validateInput(input) {
    const errorElement = document.getElementById(`error-${input.id}`);
    if (!errorElement) return true;
    
    let isValid = true;
    let errorMessage = '';
    
    // Check required
    if (input.hasAttribute('required') && !input.value.trim()) {
        isValid = false;
        errorMessage = `${input.previousElementSibling?.textContent || 'Field ini'} wajib diisi.`;
    }
    
    // Email validation
    else if (input.type === 'email' && input.value.trim()) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(input.value.trim())) {
            isValid = false;
            errorMessage = 'Format email tidak valid.';
        }
    }
    
    // Phone validation
    else if (input.type === 'tel' && input.value.trim()) {
        const phoneRegex = /^[0-9]{10,15}$/;
        const cleanedPhone = input.value.trim().replace(/\D/g, '');
        if (!phoneRegex.test(cleanedPhone)) {
            isValid = false;
            errorMessage = 'Nomor telepon harus 10-15 digit angka.';
        }
    }
    
    // Date validation
    else if (input.type === 'date' && input.value) {
        const selectedDate = new Date(input.value);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        
        if (selectedDate < today) {
            isValid = false;
            errorMessage = 'Tanggal harus di masa depan.';
        }
    }
    
    // Name validation
    else if (input.id === 'nama' && input.value.trim()) {
        if (input.value.trim().length < 3) {
            isValid = false;
            errorMessage = 'Nama minimal 3 karakter.';
        }
    }
    
    // Select validation
    else if (input.tagName === 'SELECT' && input.hasAttribute('required') && input.value === '') {
        isValid = false;
        errorMessage = `${input.previousElementSibling?.textContent || 'Pilihan ini'} wajib dipilih.`;
    }
    
    if (!isValid) {
        errorElement.textContent = errorMessage;
        errorElement.style.display = 'block';
        input.classList.add('error');
        // Add shake animation
        input.style.animation = 'shake 0.5s';
        setTimeout(() => {
            input.style.animation = '';
        }, 500);
    } else {
        errorElement.style.display = 'none';
        input.classList.remove('error');
    }
    
    return isValid;
}