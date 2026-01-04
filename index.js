// ===== DR. RAJESH SHARMA CLINIC - JAVASCRIPT =====

document.addEventListener('DOMContentLoaded', function () {
    initFAQ();
    initSmoothScroll();
    initNavHighlight();
});

// ===== FAQ ACCORDION =====
function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');
        const icon = question.querySelector('i');

        question.addEventListener('click', function () {
            const isActive = answer.style.maxHeight && answer.style.maxHeight !== '0px';

            // Close all items
            faqItems.forEach(otherItem => {
                const otherAnswer = otherItem.querySelector('.faq-answer');
                const otherIcon = otherItem.querySelector('.faq-question i');
                otherAnswer.style.maxHeight = '0px';
                otherItem.classList.remove('border-primary', 'shadow-lg');
                otherItem.classList.add('border-gray-200');
                otherIcon.style.transform = 'rotate(0deg)';
            });

            // Toggle current item
            if (!isActive) {
                answer.style.maxHeight = answer.scrollHeight + 'px';
                item.classList.add('border-primary', 'shadow-lg');
                item.classList.remove('border-gray-200');
                icon.style.transform = 'rotate(180deg)';
            }
        });
    });
}

// ===== SMOOTH SCROLL =====
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#' || targetId === '#booking') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                const navbarHeight = document.getElementById('navbar').offsetHeight;
                const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - navbarHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ===== ACTIVE NAV HIGHLIGHT =====
function initNavHighlight() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link, a[href^="#"]');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 150;
            if (window.scrollY >= sectionTop) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('text-primary', 'bg-primary/10');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('text-primary', 'bg-primary/10');
            }
        });
    });
}

// ===== BOOKING BUTTON HANDLER =====
document.querySelectorAll('[href="#booking"]').forEach(btn => {
    btn.addEventListener('click', function (e) {
        e.preventDefault();
        alert('📞 Please call +91 98765 43210 or WhatsApp to book your appointment!');
    });
});

// ===== MOBILE NAV TOGGLE =====
const navToggle = document.getElementById('navToggle');
if (navToggle) {
    navToggle.addEventListener('click', function () {
        const nav = document.querySelector('.hidden.lg\\:flex');
        if (nav) {
            nav.classList.toggle('hidden');
            nav.classList.toggle('flex');
            nav.classList.toggle('absolute');
            nav.classList.toggle('top-full');
            nav.classList.toggle('left-0');
            nav.classList.toggle('right-0');
            nav.classList.toggle('flex-col');
            nav.classList.toggle('bg-white');
            nav.classList.toggle('p-6');
            nav.classList.toggle('shadow-xl');
            nav.classList.toggle('rounded-b-2xl');
        }
    });
}

console.log('🩺 Dr. Rajesh Sharma Clinic - Page Loaded Successfully');
