// document.addEventListener('DOMContentLoaded', function () {

//     // --- Subtle Scroll Animations ---
//     const observer = new IntersectionObserver((entries) => {
//         entries.forEach(entry => {
//             if (entry.isIntersecting) {
//                 entry.target.classList.add('visible');
//             }
//         });
//     }, {
//         threshold: 0.1
//     });

//     // Add 'fade-in' class to elements you want to animate on scroll
//     const elementsToAnimate = document.querySelectorAll('.features, .hosting-solutions, .pricing, .hosting-features, .faq, .testimonials');
//     elementsToAnimate.forEach(el => {
//         el.classList.add('fade-in');
//         observer.observe(el);
//     });


//     // --- FAQ Accordion ---
//     const faqItems = document.querySelectorAll('.faq-item');

//     faqItems.forEach(item => {
//         const question = item.querySelector('.faq-question');

//         question.addEventListener('click', () => {
//             const answer = item.querySelector('.faq-answer');
//             const isOpen = item.classList.contains('active');

//             // Close all other items
//             faqItems.forEach(otherItem => {
//                 otherItem.classList.remove('active');
//                 otherItem.querySelector('.faq-answer').style.maxHeight = null;
//             });

//             // Open the clicked item if it wasn't open
//             if (!isOpen) {
//                 item.classList.add('active');
//                 answer.style.maxHeight = answer.scrollHeight + 'px';
//             }
//         });
//     });
    
//     // --- Pricing Toggle ---
//     const toggleButtons = document.querySelectorAll('.toggle-buttons button');
    
//     toggleButtons.forEach(button => {
//         button.addEventListener('click', () => {
//             // Remove active class from all buttons
//             toggleButtons.forEach(btn => btn.classList.remove('active'));
//             // Add active class to the clicked button
//             button.classList.add('active');
            
//             // Here you would add logic to update pricing based on the selected term (Monthly, Yearly, etc.)
//             // This is a visual-only implementation for the demo.
//         });
//     });

// });

document.addEventListener('DOMContentLoaded', function () {

    // --- START OF MODIFIED SECTION: Sticky Header Logic ---

    const nav = document.querySelector('.main-nav');
    const body = document.body;
    

    // 2. Get initial position and height
    const navOffsetTop = nav.offsetTop;
    const navHeight = nav.offsetHeight;
    
    // 3. ADDITION: A variable to hold our timer
    let stickyTimer;

    // 4. Create a function to handle the scroll event
    function handleScroll() {
        // Check if the user has scrolled past the navigation bar's original position
        if (window.scrollY >= navOffsetTop) {
            
            // MODIFICATION: Instead of adding the class immediately, we start a timer.
            // We clear any previous timer to avoid conflicts.
            clearTimeout(stickyTimer);
            
            // Set a new timer. The 'sticky' class will only be added after 200ms.
            stickyTimer = setTimeout(() => {
                nav.classList.add('sticky');
                body.style.paddingTop = navHeight + 'px';
            }, 50); 

        } else {
            // MODIFICATION: If we scroll back up, we must cancel the timer
            // to prevent the nav from sticking after we're already at the top.
            clearTimeout(stickyTimer);

            // And then remove the class and padding as before.
            nav.classList.remove('sticky');
            body.style.paddingTop = '0';
        }
    }

    // 5. Add the scroll event listener
    window.addEventListener('scroll', handleScroll);

    // --- END OF MODIFIED SECTION ---


    // --- Subtle Scroll Animations (Existing Code) ---
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.1
    });

    const elementsToAnimate = document.querySelectorAll('.features, .hosting-solutions, .pricing, .hosting-features, .faq, .testimonials');
    elementsToAnimate.forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });


    // --- FAQ Accordion (Existing Code) ---
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');

        question.addEventListener('click', () => {
            const answer = item.querySelector('.faq-answer');
            const isOpen = item.classList.contains('active');

            faqItems.forEach(otherItem => {
                otherItem.classList.remove('active');
                otherItem.querySelector('.faq-answer').style.maxHeight = null;
            });

            if (!isOpen) {
                item.classList.add('active');
                answer.style.maxHeight = answer.scrollHeight + 'px';
            }
        });
    });
    
    // --- Pricing Toggle (Existing Code) ---
    const toggleButtons = document.querySelectorAll('.toggle-buttons button');
    
    toggleButtons.forEach(button => {
        button.addEventListener('click', () => {
            toggleButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
        });
    });

});