document.addEventListener('DOMContentLoaded', () => {
    // 0. Mobile Menu Toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const mainNav = document.querySelector('.main-nav');
    if (menuToggle && mainNav) {
        menuToggle.addEventListener('click', () => {
            mainNav.classList.toggle('active');
        });
        
        // Close menu when a link is clicked
        mainNav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mainNav.classList.remove('active');
            });
        });
    }

    // 1. Intersection Observer for Scroll Animations (fade-in-up)
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Optional: Stop observing once visible if you only want it to animate once
                // observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const fadeElements = document.querySelectorAll('.fade-in-up');
    fadeElements.forEach(el => {
        observer.observe(el);
    });

    // 2. Simple Carousels
    function initCarousel(trackId, slideSelector) {
        const track = document.getElementById(trackId);
        if (!track) return;
        const slides = document.querySelectorAll(slideSelector);
        if (slides.length === 0) return;
        
        let currentIndex = 0;
        setInterval(() => {
            currentIndex = (currentIndex + 1) % slides.length;
            track.style.transform = `translateX(-${currentIndex * 100}%)`;
        }, 3000); // Change slide every 3 seconds
    }

    initCarousel('gallery-track', '#gallery-track .carousel-slide');
    initCarousel('about-track', '#about-track .about-slide');

    // 3. Stats Counter Animation
    const statsObserverOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.5
    };

    const statsObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counters = entry.target.querySelectorAll('.stat-number');
                const speed = 100; // lower is faster

                counters.forEach(counter => {
                    const updateCount = () => {
                        const target = +counter.getAttribute('data-target');
                        const count = +counter.innerText;
                        const inc = target / speed;

                        if (count < target) {
                            counter.innerText = Math.ceil(count + inc);
                            setTimeout(updateCount, 20);
                        } else {
                            counter.innerText = target;
                        }
                    };
                    updateCount();
                });
                observer.unobserve(entry.target);
            }
        });
    }, statsObserverOptions);

    const statsSection = document.querySelector('.stats-section');
    if(statsSection) {
        statsObserver.observe(statsSection);
    }
    // 4. Product Size Selection
    const sizeOptions = document.querySelectorAll('.size-option');
    sizeOptions.forEach(option => {
        option.addEventListener('click', function() {
            const parent = this.closest('.product-sizes');
            if (parent) {
                parent.querySelectorAll('.size-option').forEach(sibling => {
                    sibling.classList.remove('active');
                });
                this.classList.add('active');
            }
        });
    });

    // Color Selection
    const colorDots = document.querySelectorAll('.color-dot');
    colorDots.forEach(dot => {
        dot.addEventListener('click', function() {
            const parent = this.closest('.product-colors');
            if (parent) {
                parent.querySelectorAll('.color-dot').forEach(sibling => {
                    sibling.classList.remove('active');
                });
                this.classList.add('active');
            }
        });
    });

    // Product WhatsApp Button Logic
    const buyButtons = document.querySelectorAll('.product-card .btn');
    buyButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const card = this.closest('.product-card');
            if (card) {
                const productName = card.querySelector('h3').innerText;
                
                // Get selected size if it exists
                let selectedSize = '';
                const sizeContainer = card.querySelector('.product-sizes');
                if (sizeContainer) {
                    const activeSize = sizeContainer.querySelector('.size-option.active');
                    if (activeSize) {
                        selectedSize = activeSize.innerText;
                    } else {
                        alert('Por favor, selecione um tamanho.');
                        return;
                    }
                }

                // Get selected color if it exists
                let selectedColor = '';
                const colorContainer = card.querySelector('.product-colors');
                if (colorContainer) {
                    const activeColor = colorContainer.querySelector('.color-dot.active');
                    if (activeColor) {
                        selectedColor = activeColor.getAttribute('title');
                    } else {
                        alert('Por favor, selecione uma cor.');
                        return;
                    }
                }

                let message = `Quero garantir a ${productName}`;
                if (selectedSize) message += ` tamanho ${selectedSize}`;
                if (selectedColor) message += ` cor ${selectedColor}`;
                message += '.';

                const wppLink = `https://wa.me/558198706810?text=${encodeURIComponent(message)}`;
                window.open(wppLink, '_blank');
            }
        });
    });

    // Plan WhatsApp Button Logic
    const planButtons = document.querySelectorAll('.plan-card .btn');
    planButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const card = this.closest('.plan-card');
            if (card) {
                const planName = card.querySelector('h3').innerText;
                const message = `Olá! Gostaria de fazer minha matrícula no Plano ${planName}.`;
                const wppLink = `https://wa.me/558198706810?text=${encodeURIComponent(message)}`;
                window.open(wppLink, '_blank');
            }
        });
    });

    // Schedule Click Logic
    const scheduleCards = document.querySelectorAll('.schedule-class-card');
    scheduleCards.forEach(card => {
        card.addEventListener('click', function() {
            const className = this.querySelector('.class-name').innerText;
            const classTime = this.querySelector('.class-time').innerText; // Ex: 07H ÀS 08H
            
            let day = '';
            const col = this.closest('.schedule-col');
            if (col) {
                const header = col.querySelector('.schedule-col-header');
                if (header) day = header.innerText.toLowerCase();
            }

            const timeStart = classTime.split(' ')[0].toLowerCase(); // Ex: 07h

            // const message = `Olá! Quero uma aula de boxe ás 07h na segunda.`;
            const message = `Olá! Quero marcar uma aula de ${className.toLowerCase()} às ${timeStart}${day ? ' na ' + day : ''}.`;
            const wppLink = `https://wa.me/558198706810?text=${encodeURIComponent(message)}`;
            window.open(wppLink, '_blank');
        });
    });

    // 5. Calculadora de Tamanhos
    const btnCalcular = document.getElementById('btn-calcular-tamanho');
    if (btnCalcular) {
        btnCalcular.addEventListener('click', () => {
            const cat = document.getElementById('calc-category').value;
            let hVal = document.getElementById('calc-height').value;
            hVal = hVal.replace(',', '.');
            const h = parseFloat(hVal);
            const w = parseFloat(document.getElementById('calc-weight').value);
            const resultBox = document.getElementById('calc-result');
            const resultSize = document.getElementById('result-size');

            if (!h || !w) {
                alert("Por favor, preencha altura e peso corretamente.");
                return;
            }

            let sizeH = -1;
            let sizeW = -1;
            let finalSize = "";

            if (cat === 'adulto') {
                if (h <= 1.60) sizeH = 0;
                else if (h <= 1.70) sizeH = 1;
                else if (h <= 1.80) sizeH = 2;
                else if (h <= 1.90) sizeH = 3;
                else if (h <= 2.00) sizeH = 4;
                else sizeH = 5;

                if (w <= 55) sizeW = 0;
                else if (w <= 65) sizeW = 1;
                else if (w <= 75) sizeW = 2;
                else if (w <= 90) sizeW = 3;
                else if (w <= 110) sizeW = 4;
                else sizeW = 5;

                let recommended = Math.max(sizeH, sizeW);
                if (recommended > 5) recommended = 5;
                finalSize = "A" + recommended;
            } else {
                if (h <= 1.20) sizeH = 0;
                else if (h <= 1.30) sizeH = 1;
                else if (h <= 1.40) sizeH = 2;
                else if (h <= 1.50) sizeH = 3;
                else sizeH = 4;

                if (w <= 35) sizeW = 0;
                else if (w <= 40) sizeW = 1;
                else if (w <= 45) sizeW = 2;
                else if (w <= 55) sizeW = 3;
                else sizeW = 4;

                let recommended = Math.max(sizeH, sizeW);
                if (recommended > 4) recommended = 4;
                finalSize = "M" + recommended;
            }

            resultSize.innerText = finalSize;
            resultBox.classList.remove('hidden');
        });
    }

    // 6. Testimonial Auto-scroll Carousel
    const testimonialTrack = document.querySelector('.testimonial-track');
    if (testimonialTrack) {
        let slideInterval = setInterval(autoScroll, 2000);

        function autoScroll() {
            const maxScrollLeft = testimonialTrack.scrollWidth - testimonialTrack.clientWidth;
            
            if (testimonialTrack.scrollLeft >= maxScrollLeft - 10) {
                // If at the end, scroll back to start
                testimonialTrack.scrollTo({ left: 0, behavior: 'smooth' });
            } else {
                // Scroll right by approximately one card width + gap
                testimonialTrack.scrollBy({ left: 340, behavior: 'smooth' });
            }
        }

        // Pause on hover or touch
        testimonialTrack.addEventListener('mouseenter', () => clearInterval(slideInterval));
        testimonialTrack.addEventListener('touchstart', () => clearInterval(slideInterval));
        
        // Resume on mouse leave or touch end
        testimonialTrack.addEventListener('mouseleave', () => {
            slideInterval = setInterval(autoScroll, 2000);
        });
        testimonialTrack.addEventListener('touchend', () => {
            slideInterval = setInterval(autoScroll, 2000);
        });
    }
});
