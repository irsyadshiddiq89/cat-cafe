document.addEventListener('DOMContentLoaded', function() {
    
    // 1. Initialize AOS (Animate On Scroll)
    AOS.init({
        duration: 800, // Animation duration
        offset: 100,   // Offset (in px) from the original trigger point
        once: true,    // Whether animation should happen only once
        easing: 'ease-out-cub',
    });

    // 2. Mobile Menu Toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            
            // Switch icon from bars to times (X)
            const icon = menuToggle.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }

    // 3. Contact Form Validation (Logic only runs if form exists on page)
    const contactForm = document.getElementById('contactForm');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            let isValid = true;

            const nameInput = document.getElementById('name');
            const emailInput = document.getElementById('email');
            const msgInput = document.getElementById('message');

            function validateField(input, condition) {
                const parent = input.parentElement;
                if (!condition) {
                    parent.classList.add('error');
                    parent.classList.remove('success');
                    isValid = false;
                } else {
                    parent.classList.remove('error');
                    parent.classList.add('success');
                }
            }

            validateField(nameInput, nameInput.value.trim() !== '');
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            validateField(emailInput, emailRegex.test(emailInput.value.trim()));
            validateField(msgInput, msgInput.value.trim() !== '');

            if (isValid) {
                const submitBtn = contactForm.querySelector('button');
                const originalText = submitBtn.innerText;
                
                submitBtn.innerText = 'Mengirim...';
                submitBtn.disabled = true;

                setTimeout(() => {
                    alert('Terima kasih! Pesan Anda telah terkirim.');
                    contactForm.reset();
                    document.querySelectorAll('.form-group').forEach(g => g.classList.remove('success'));
                    submitBtn.innerText = originalText;
                    submitBtn.disabled = false;
                }, 1500);
            }
        });
    }
});