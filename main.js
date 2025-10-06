// Compar Academy - Main JavaScript File
// Interactive features, animations, and particle system

class ComparAcademy {
    constructor() {
        this.particles = [];
        this.canvas = null;
        this.ctx = null;
        this.animationId = null;
        this.currentSlide = 0;
        this.testimonials = 3;
        
        this.init();
    }
    
    init() {
        this.setupParticleSystem();
        this.setupScrollAnimations();
        this.setupNavigation();
        this.setupCarousel();
        this.setupFormValidation();
        this.setupMobileMenu();
        this.setupSmoothScrolling();
        this.setupQuiz();
    }
    
    // Particle System for Hero Section
    setupParticleSystem() {
        this.canvas = document.getElementById('particles-canvas');
        if (!this.canvas) return;
        
        this.ctx = this.canvas.getContext('2d');
        this.resizeCanvas();
        this.createParticles();
        this.animateParticles();
        
        window.addEventListener('resize', () => {
            this.resizeCanvas();
            this.createParticles();
        });
        
        this.canvas.addEventListener('mousemove', (e) => {
            this.handleMouseInteraction(e);
        });
    }
    
    resizeCanvas() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }
    
    createParticles() {
        this.particles = [];
        const particleCount = Math.min(75, Math.floor(window.innerWidth / 20));
        
        for (let i = 0; i < particleCount; i++) {
            this.particles.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                vx: (Math.random() - 0.5) * 0.5,
                vy: (Math.random() - 0.5) * 0.5,
                radius: Math.random() * 2 + 1,
                opacity: Math.random() * 0.5 + 0.2,
                color: this.getRandomPastelColor()
            });
        }
    }
    
    getRandomPastelColor() {
        const colors = [
            'rgba(232, 245, 232, 0.6)', // pastel-mint
            'rgba(227, 242, 253, 0.6)', // baby-blue
            'rgba(243, 229, 245, 0.6)'  // lavender
        ];
        return colors[Math.floor(Math.random() * colors.length)];
    }
    
    animateParticles() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Update and draw particles
        this.particles.forEach(particle => {
            // Update position
            particle.x += particle.vx;
            particle.y += particle.vy;
            
            // Wrap around edges
            if (particle.x < 0) particle.x = this.canvas.width;
            if (particle.x > this.canvas.width) particle.x = 0;
            if (particle.y < 0) particle.y = this.canvas.height;
            if (particle.y > this.canvas.height) particle.y = 0;
            
            // Draw particle
            this.ctx.beginPath();
            this.ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
            this.ctx.fillStyle = particle.color;
            this.ctx.globalAlpha = particle.opacity;
            this.ctx.fill();
        });
        
        // Draw connections
        this.drawConnections();
        
        this.animationId = requestAnimationFrame(() => this.animateParticles());
    }
    
    drawConnections() {
        for (let i = 0; i < this.particles.length; i++) {
            for (let j = i + 1; j < this.particles.length; j++) {
                const dx = this.particles[i].x - this.particles[j].x;
                const dy = this.particles[i].y - this.particles[j].y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < 100) {
                    this.ctx.beginPath();
                    this.ctx.moveTo(this.particles[i].x, this.particles[i].y);
                    this.ctx.lineTo(this.particles[j].x, this.particles[j].y);
                    this.ctx.strokeStyle = `rgba(232, 245, 232, ${0.3 * (1 - distance / 100)})`;
                    this.ctx.lineWidth = 1;
                    this.ctx.globalAlpha = 0.3 * (1 - distance / 100);
                    this.ctx.stroke();
                }
            }
        }
    }
    
    handleMouseInteraction(e) {
        const rect = this.canvas.getBoundingClientRect();
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;
        
        this.particles.forEach(particle => {
            const dx = mouseX - particle.x;
            const dy = mouseY - particle.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance < 50) {
                const force = (50 - distance) / 50;
                particle.vx -= (dx / distance) * force * 0.01;
                particle.vy -= (dy / distance) * force * 0.01;
            }
        });
    }
    
    // Scroll Animations
    setupScrollAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                }
            });
        }, observerOptions);
        
        // Observe all reveal elements
        document.querySelectorAll('.reveal').forEach(el => {
            observer.observe(el);
        });
    }
    
    // Navigation
    setupNavigation() {
        const nav = document.querySelector('nav');
        let lastScrollY = window.scrollY;
        
        window.addEventListener('scroll', () => {
            const currentScrollY = window.scrollY;
            
            if (currentScrollY > 100) {
                nav.classList.add('scrolled');
            } else {
                nav.classList.remove('scrolled');
            }
            
            lastScrollY = currentScrollY;
        });
    }
    
    // Carousel System
    setupCarousel() {
        const track = document.getElementById('testimonial-track');
        const dots = document.querySelectorAll('.carousel-dot');
        
        if (!track || !dots.length) return;
        
        // Auto-rotate testimonials
        setInterval(() => {
            this.nextSlide();
        }, 5000);
        
        // Dot navigation
        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                this.goToSlide(index);
            });
        });
    }
    
    nextSlide() {
        this.currentSlide = (this.currentSlide + 1) % this.testimonials;
        this.updateCarousel();
    }
    
    goToSlide(index) {
        this.currentSlide = index;
        this.updateCarousel();
    }
    
    updateCarousel() {
        const track = document.getElementById('testimonial-track');
        const dots = document.querySelectorAll('.carousel-dot');
        
        if (track) {
            track.style.transform = `translateX(-${this.currentSlide * 100}%)`;
        }
        
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === this.currentSlide);
        });
    }
    
    // Form Validation
    setupFormValidation() {
        const forms = document.querySelectorAll('form');
        
        forms.forEach(form => {
            const inputs = form.querySelectorAll('input, textarea, select');
            
            inputs.forEach(input => {
                input.addEventListener('blur', () => {
                    this.validateField(input);
                });
                
                input.addEventListener('input', () => {
                    if (input.classList.contains('error')) {
                        this.validateField(input);
                    }
                });
            });
            
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleFormSubmit(form);
            });
        });
    }
    
    validateField(field) {
        const value = field.value.trim();
        const type = field.type;
        const required = field.hasAttribute('required');
        let isValid = true;
        let errorMessage = '';
        
        // Required validation
        if (required && !value) {
            isValid = false;
            errorMessage = 'Bu sahə tələb olunur';
        }
        
        // Email validation
        if (type === 'email' && value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                isValid = false;
                errorMessage = 'Düzgün email ünvanı daxil edin';
            }
        }
        
        // Phone validation
        if (type === 'tel' && value) {
            const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
            if (!phoneRegex.test(value.replace(/\s/g, ''))) {
                isValid = false;
                errorMessage = 'Düzgün telefon nömrəsi daxil edin';
            }
        }
        
        this.showFieldValidation(field, isValid, errorMessage);
        return isValid;
    }
    
    showFieldValidation(field, isValid, errorMessage) {
        const errorElement = field.parentNode.querySelector('.error-message');
        
        if (isValid) {
            field.classList.remove('error');
            field.classList.add('valid');
            if (errorElement) {
                errorElement.remove();
            }
        } else {
            field.classList.remove('valid');
            field.classList.add('error');
            
            if (!errorElement) {
                const errorDiv = document.createElement('div');
                errorDiv.className = 'error-message text-red-500 text-sm mt-1';
                errorDiv.textContent = errorMessage;
                field.parentNode.appendChild(errorDiv);
            } else {
                errorElement.textContent = errorMessage;
            }
        }
    }
    
    handleFormSubmit(form) {
        const inputs = form.querySelectorAll('input, textarea, select');
        let isFormValid = true;
        
        inputs.forEach(input => {
            if (!this.validateField(input)) {
                isFormValid = false;
            }
        });
        
        if (isFormValid) {
            this.submitForm(form);
        } else {
            this.showFormError(form, 'Zəhmət olmasa bütün tələb olunan sahələri düzgün doldurun');
        }
    }
    
    submitForm(form) {
        const submitButton = form.querySelector('button[type="submit"]');
        const originalText = submitButton.textContent;
        
        // Show loading state
        submitButton.disabled = true;
        submitButton.textContent = 'Göndərilir...';
        submitButton.classList.add('loading');
        
        // Simulate form submission
        setTimeout(() => {
            this.showFormSuccess(form, 'Mesajınız uğurla göndərildi! Tezliklə sizinlə əlaqə saxlanılacaq.');
            form.reset();
            
            // Reset button
            submitButton.disabled = false;
            submitButton.textContent = originalText;
            submitButton.classList.remove('loading');
        }, 2000);
    }
    
    showFormSuccess(form, message) {
        const successDiv = document.createElement('div');
        successDiv.className = 'form-success bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4';
        successDiv.textContent = message;
        
        form.insertBefore(successDiv, form.firstChild);
        
        setTimeout(() => {
            successDiv.remove();
        }, 5000);
    }
    
    showFormError(form, message) {
        const errorDiv = document.createElement('div');
        errorDiv.className = 'form-error bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4';
        errorDiv.textContent = message;
        
        form.insertBefore(errorDiv, form.firstChild);
        
        setTimeout(() => {
            errorDiv.remove();
        }, 5000);
    }
    
    // Mobile Menu
    // setupMobileMenu() {
    //     const menuBtn = document.getElementById('mobile-menu-btn');
    //     const mobileMenu = document.getElementById('mobile-menu');
        
    //     if (!menuBtn || !mobileMenu) return;
        
    //     menuBtn.addEventListener('click', () => {
    //         mobileMenu.classList.toggle('active');
    //         document.body.classList.toggle('menu-open');
    //     });
        
    //     // Close menu when clicking outside
    //     document.addEventListener('click', (e) => {
    //         if (!mobileMenu.contains(e.target) && !menuBtn.contains(e.target)) {
    //             mobileMenu.classList.remove('active');
    //             document.body.classList.remove('menu-open');
    //         }
    //     });
        
    //     // Close menu when clicking on links
    //     mobileMenu.querySelectorAll('a').forEach(link => {
    //         link.addEventListener('click', () => {
    //             mobileMenu.classList.remove('active');
    //             document.body.classList.remove('menu-open');
    //         });
    //     });
    // }

    setupMobileMenu() {
        const menuBtn = document.getElementById('mobile-menu-btn');
        const mobileMenu = document.getElementById('mobile-menu');

        if (!menuBtn || !mobileMenu) return;

        // Add close button dynamically
        let closeBtn = mobileMenu.querySelector('.close-btn');
        if (!closeBtn) {
            closeBtn = document.createElement('button');
            closeBtn.className = 'close-btn';
            closeBtn.innerHTML = '&times;';
            mobileMenu.appendChild(closeBtn);
        }

        // Open menu
        menuBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            mobileMenu.classList.add('active');
            document.body.classList.add('menu-open');
        });

        // Close menu by close button
        closeBtn.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            document.body.classList.remove('menu-open');
        });

        // Close menu when clicking outside links
        document.addEventListener('click', (e) => {
            if (!mobileMenu.contains(e.target) && !menuBtn.contains(e.target)) {
                mobileMenu.classList.remove('active');
                document.body.classList.remove('menu-open');
            }
        });

        // Close menu on link click
        mobileMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.remove('active');
                document.body.classList.remove('menu-open');
            });
        });
    }

    
    // Smooth Scrolling
    setupSmoothScrolling() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                
                if (target) {
                    const offsetTop = target.offsetTop - 100;
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }
    
    // Quiz Functionality
    setupQuiz() {
        const quizBtn = document.getElementById('quiz-btn');
        if (!quizBtn) return;
        
        quizBtn.addEventListener('click', () => {
            this.showQuizModal();
        });
    }
    
    showQuizModal() {
        const modal = document.createElement('div');
        modal.id = 'quiz-modal';
        modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4';
        
        modal.innerHTML = `
            <div class=" rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto"  style="background: linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%); color: #000;">
                <div class="flex justify-between items-center mb-6">
                    <h2 class="text-2xl font-bold gradient-text font-['Poppins']">Öz Yolunu Tap</h2>
                    <button id="close-quiz" class="text-gray-500 hover:text-gray-700">
                        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                        </svg>
                    </button>
                </div>
                
                <div id="quiz-content">
                    <div class="mb-6">
                        <h3 class="text-lg font-semibold mb-4 text-gray-800">Proqramlaşdırma sahəsində maraqlarınızı kəşf edin</h3>
                        <p class="text-gray-600 mb-6">Aşağıdakı suallara cavab verərək sizin üçün ən uyğun karyera yolunu tapın.</p>
                    </div>
                    
                    <div class="space-y-6">
                        <div class="quiz-question">
                            <h4 class="font-semibold mb-3 text-gray-800">1. Hansı sahə sizi daha çox maraqlandırır?</h4>
                            <div class="space-y-2">
                                <label class="flex items-center gap-3 p-3 rounded-lg hover:bg-white hover:bg-opacity-20 cursor-pointer">
                                    <input type="radio" name="q1" value="frontend" class="text-green-600">
                                    <span>Veb səhifələrin dizaynı və istifadəçi interfeysi</span>
                                </label>
                                <label class="flex items-center gap-3 p-3 rounded-lg hover:bg-white hover:bg-opacity-20 cursor-pointer">
                                    <input type="radio" name="q1" value="backend" class="text-green-600">
                                    <span>Server tərəfli proqramlaşdırma və database-lər</span>
                                </label>
                                <label class="flex items-center gap-3 p-3 rounded-lg hover:bg-white hover:bg-opacity-20 cursor-pointer">
                                    <input type="radio" name="q1" value="mobile" class="text-green-600">
                                    <span>Mobil tətbiqlərin yaradılması</span>
                                </label>
                                <label class="flex items-center gap-3 p-3 rounded-lg hover:bg-white hover:bg-opacity-20 cursor-pointer">
                                    <input type="radio" name="q1" value="data" class="text-green-600">
                                    <span>Data analizi və süni intellekt</span>
                                </label>
                            </div>
                        </div>
                        
                        <div class="quiz-question">
                            <h4 class="font-semibold mb-3 text-gray-800">2. Problemi həll etmək üsulunuz?</h4>
                            <div class="space-y-2">
                                <label class="flex items-center gap-3 p-3 rounded-lg hover:bg-white hover:bg-opacity-20 cursor-pointer">
                                    <input type="radio" name="q2" value="visual" class="text-green-600">
                                    <span>Vizual və yaradıcı yanaşma</span>
                                </label>
                                <label class="flex items-center gap-3 p-3 rounded-lg hover:bg-white hover:bg-opacity-20 cursor-pointer">
                                    <input type="radio" name="q2" value="logical" class="text-green-600">
                                    <span>Məntiqi və sistemli analiz</span>
                                </label>
                                <label class="flex items-center gap-3 p-3 rounded-lg hover:bg-white hover:bg-opacity-20 cursor-pointer">
                                    <input type="radio" name="q2" value="experimental" class="text-green-600">
                                    <span>Təcrübə və sınaq yolu</span>
                                </label>
                                <label class="flex items-center gap-3 p-3 rounded-lg hover:bg-white hover:bg-opacity-20 cursor-pointer">
                                    <input type="radio" name="q2" value="collaborative" class="text-green-600">
                                    <span>Komanda ilə birlikdə</span>
                                </label>
                            </div>
                        </div>
                        
                        <div class="quiz-question">
                            <h4 class="font-semibold mb-3 text-gray-800">3. Gələcək karyera hədəfiniz?</h4>
                            <div class="space-y-2">
                                <label class="flex items-center gap-3 p-3 rounded-lg hover:bg-white hover:bg-opacity-20 cursor-pointer">
                                    <input type="radio" name="q3" value="startup" class="text-green-600">
                                    <span>Öz startup'ımı qurmaq</span>
                                </label>
                                <label class="flex items-center gap-3 p-3 rounded-lg hover:bg-white hover:bg-opacity-20 cursor-pointer">
                                    <input type="radio" name="q3" value="corporate" class="text-green-600">
                                    <span>Böyük texnologiya şirkətində çalışmaq</span>
                                </label>
                                <label class="flex items-center gap-3 p-3 rounded-lg hover:bg-white hover:bg-opacity-20 cursor-pointer">
                                    <input type="radio" name="q3" value="freelance" class="text-green-600">
                                    <span>Freelance developer olmaq</span>
                                </label>
                                <label class="flex items-center gap-3 p-3 rounded-lg hover:bg-white hover:bg-opacity-20 cursor-pointer">
                                    <input type="radio" name="q3" value="specialist" class="text-green-600">
                                    <span>Mütəxəssis olaraq inkişaf etmək</span>
                                </label>
                            </div>
                        </div>
                    </div>
                    
                    <div class="flex gap-4 mt-8">
                        <button id="submit-quiz" class="btn-primary flex-1 px-6 py-3 rounded-xl text-white font-semibold">
                            Nəticəni Göstər
                        </button>
                        <button id="close-quiz-bottom" class="glassmorphic px-6 py-3 rounded-xl text-gray-700 font-semibold">
                            Bağla
                        </button>
                    </div>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        // Close modal functionality
        const closeButtons = modal.querySelectorAll('#close-quiz, #close-quiz-bottom');
        closeButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                modal.remove();
            });
        });
        
        // Close modal when clicking outside
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.remove();
            }
        });
        
        // Submit quiz functionality
        const submitBtn = modal.querySelector('#submit-quiz');
        submitBtn.addEventListener('click', () => {
            this.processQuizResults(modal);
        });
    }
    
    processQuizResults(modal) {
        const formData = new FormData();
        const questions = modal.querySelectorAll('.quiz-question');
        let hasAnswers = false;
        
        questions.forEach((question, index) => {
            const checkedInput = question.querySelector('input[type="radio"]:checked');
            if (checkedInput) {
                hasAnswers = true;
                formData.append(`q${index + 1}`, checkedInput.value);
            }
        });
        
        if (!hasAnswers) {
            this.showQuizError('Zəhmət olmasa ən azı bir suala cavab verin');
            return;
        }
        
        // Process quiz results
        const answers = Object.fromEntries(formData);
        const result = this.calculateQuizResult(answers);
        this.showQuizResult(result, modal);
    }
    
    calculateQuizResult(answers) {
        const scores = {
            frontend: 0,
            backend: 0,
            mobile: 0,
            data: 0
        };
        
        // Question 1 scoring
        if (answers.q1 === 'frontend') scores.frontend += 3;
        if (answers.q1 === 'backend') scores.backend += 3;
        if (answers.q1 === 'mobile') scores.mobile += 3;
        if (answers.q1 === 'data') scores.data += 3;
        
        // Question 2 scoring
        if (answers.q2 === 'visual') scores.frontend += 2;
        if (answers.q2 === 'logical') scores.backend += 2;
        if (answers.q2 === 'experimental') scores.mobile += 2;
        if (answers.q2 === 'collaborative') scores.data += 2;
        
        // Question 3 scoring
        if (answers.q3 === 'startup') scores.mobile += 1;
        if (answers.q3 === 'corporate') scores.backend += 1;
        if (answers.q3 === 'freelance') scores.frontend += 1;
        if (answers.q3 === 'specialist') scores.data += 1;
        
        // Find highest score
        const maxScore = Math.max(...Object.values(scores));
        const recommendedPath = Object.keys(scores).find(key => scores[key] === maxScore);
        
        const paths = {
            frontend: {
                title: 'Frontend Developer',
                description: 'Veb səhifələrin istifadəçi interfeysi və dizaynı ilə maraqlanırsınız. CSS, JavaScript və React öyrənməyi tövsiyə edirik.',
                course: 'Frontend Development Kursu',
                duration: '4 ay',
                icon: '🎨'
            },
            backend: {
                title: 'Backend Developer',
                description: 'Server tərəfli proqramlaşdırma və database-lər sizi maraqlandırır. Node.js, Python və database texnologiyalarını öyrənin.',
                course: 'Backend Development Kursu',
                duration: '5 ay',
                icon: '⚙️'
            },
            mobile: {
                title: 'Mobile Developer',
                description: 'Mobil tətbiqlər yaratmaq sizin üçün idealdır. React Native və ya Flutter öyrənməyi tövsiyə edirik.',
                course: 'Mobile Development Kursu',
                duration: '4 ay',
                icon: '📱'
            },
            data: {
                title: 'Data Scientist',
                description: 'Data analizi və süni intellekt sizin maraq dairənizdir. Python, machine learning və statistika öyrənin.',
                course: 'Data Science Kursu',
                duration: '6 ay',
                icon: '📊'
            }
        };
        
        return paths[recommendedPath];
    }
    
    showQuizResult(result, modal) {
        const content = modal.querySelector('#quiz-content');
        content.innerHTML = `
            <div class="text-center">
                <div class="text-6xl mb-4">${result.icon}</div>
                <h3 class="text-2xl font-bold mb-4 text-gray-800">Sizin üçün tövsiyə olunur:</h3>
                <h4 class="text-xl font-bold mb-4 text-green-600">${result.title}</h4>
                <p class="text-gray-600 mb-6">${result.description}</p>
                
                <div class="glassmorphic rounded-xl p-6 mb-6">
                    <h5 class="font-semibold mb-3 text-gray-800">Tövsiyə olunan kurs:</h5>
                    <div class="flex justify-between items-center">
                        <div>
                            <p class="font-semibold text-green-600">${result.course}</p>
                            <p class="text-sm text-gray-600">Müddət: ${result.duration}</p>
                        </div>
                        <div class="text-right">
                            <p class="text-sm text-gray-600">Başlanğıc qiyməti</p>
                            <p class="text-lg font-bold text-green-600">₼1200/ay</p>
                        </div>
                    </div>
                </div>
                
                <div class="flex gap-4">
                    <a href="kurslar.html" class="btn-primary flex-1 px-6 py-3 rounded-xl text-white font-semibold text-center">
                        Kurslara Bax
                    </a>
                    <button id="restart-quiz" class="glassmorphic px-6 py-3 rounded-xl text-gray-700 font-semibold">
                        Yenidən Sına
                    </button>
                </div>
            </div>
        `;
        
        // Restart quiz functionality
        const restartBtn = content.querySelector('#restart-quiz');
        restartBtn.addEventListener('click', () => {
            modal.remove();
            this.showQuizModal();
        });
    }
    
    showQuizError(message) {
        const existingError = document.querySelector('.quiz-error');
        if (existingError) {
            existingError.remove();
        }
        
        const errorDiv = document.createElement('div');
        errorDiv.className = 'quiz-error bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4';
        errorDiv.textContent = message;
        
        const content = document.querySelector('#quiz-content');
        content.insertBefore(errorDiv, content.firstChild);
        
        setTimeout(() => {
            errorDiv.remove();
        }, 5000);
    }
    
    // Certificate Verification
    verifyCertificate(code) {
        // Mock certificate verification
        const certificates = {
            'CA2025001': {
                name: 'Tural Rəhimli',
                course: 'Fullstack Development',
                date: '2025-06-15',
                instructor: 'Rəşid Məmmədov'
            },
            'CA2025002': {
                name: 'Günay İsmayılova',
                course: 'Backend Development',
                date: '2025-05-20',
                instructor: 'Nigar Həsənova'
            },
            'CA2025003': {
                name: 'Rüfət Quliyev',
                course: 'Frontend Development',
                date: '2025-04-10',
                instructor: 'Elçin Əliyev'
            }
        };
        
        return certificates[code] || null;
    }
    
    // Utility Functions
    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }
    
    throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        }
    }
    
    // Cleanup
    destroy() {
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
        }
        
        window.removeEventListener('resize', this.resizeCanvas);
        window.removeEventListener('scroll', this.setupNavigation);
    }
}

// Course Filter System
class CourseFilter {
    constructor() {
        this.courses = [];
        this.currentFilter = 'all';
        this.init();
    }
    
    init() {
        this.setupFilterButtons();
        this.loadCourses();
    }
    
    setupFilterButtons() {
        const filterButtons = document.querySelectorAll('.filter-btn');
        
        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                const filter = button.dataset.filter;
                this.filterCourses(filter);
                this.updateActiveButton(button);
            });
        });
    }
    
    filterCourses(filter) {
        this.currentFilter = filter;
        const courseCards = document.querySelectorAll('.course-card');
        
        courseCards.forEach(card => {
            const courseType = card.dataset.type;
            
            if (filter === 'all' || courseType === filter) {
                card.style.display = 'block';
                card.classList.add('fade-in');
            } else {
                card.style.display = 'none';
                card.classList.remove('fade-in');
            }
        });
    }
    
    updateActiveButton(activeButton) {
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        activeButton.classList.add('active');
    }
}

// Event Management
class EventManager {
    constructor() {
        this.events = [];
        this.init();
    }
    
    init() {
        this.loadEvents();
        this.setupEventFilters();
    }
    
    loadEvents() {
        // Mock events data
        this.events = [
            {
                id: 1,
                title: 'React Mastery Workshop',
                type: 'workshop',
                date: '2025-10-15',
                time: '10:00 - 16:00',
                location: 'Online',
                description: 'Advanced React patterns and best practices',
                instructor: 'Rəşid Məmmədov'
            },
            {
                id: 2,
                title: 'Tech Career Webinar',
                type: 'webinar',
                date: '2025-10-20',
                time: '19:00 - 20:30',
                location: 'Online',
                description: 'How to start your tech career in 2025',
                instructor: 'Nigar Həsənova'
            },
            {
                id: 3,
                title: 'Hackathon Baku 2025',
                type: 'hackathon',
                date: '2025-11-05',
                time: '48 hours',
                location: 'Baku Convention Center',
                description: 'Build amazing projects in 48 hours',
                instructor: 'Multiple Mentors'
            }
        ];
    }
    
    setupEventFilters() {
        const filterButtons = document.querySelectorAll('.event-filter');
        
        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                const filter = button.dataset.filter;
                this.filterEvents(filter);
            });
        });
    }
    
    filterEvents(filter) {
        const eventCards = document.querySelectorAll('.event-card');
        
        eventCards.forEach(card => {
            const eventType = card.dataset.type;
            
            if (filter === 'all' || eventType === filter) {
                card.style.display = 'block';
                card.classList.add('fade-in');
            } else {
                card.style.display = 'none';
            }
        });
    }
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Main application
    window.comparAcademy = new ComparAcademy();
    
    // Additional features based on page
    if (document.querySelector('.course-filter')) {
        window.courseFilter = new CourseFilter();
    }
    
    if (document.querySelector('.event-filter')) {
        window.eventManager = new EventManager();
    }
    
    // Add loading animation
    document.body.classList.add('loaded');
    
    // Remove loading screen after animations
    setTimeout(() => {
        const loader = document.querySelector('.loader');
        if (loader) {
            loader.style.display = 'none';
        }
    }, 1000);
});

// Handle page visibility changes
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        // Pause animations when page is not visible
        if (window.comparAcademy && window.comparAcademy.animationId) {
            cancelAnimationFrame(window.comparAcademy.animationId);
        }
    } else {
        // Resume animations when page becomes visible
        if (window.comparAcademy) {
            window.comparAcademy.animateParticles();
        }
    }
});

// Handle reduced motion preference
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.documentElement.style.setProperty('--animation-duration', '0.01ms');
}

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { ComparAcademy, CourseFilter, EventManager };
}