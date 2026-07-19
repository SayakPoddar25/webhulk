/**
 * WebHulk - Accordion Animation Component Engine
 * Handles smooth element scaling transitions for target FAQs via calculations
 */

 document.addEventListener('DOMContentLoaded', () => {
    const accordionTriggers = document.querySelectorAll('.accordion-trigger');

    accordionTriggers.forEach(trigger => {
        trigger.addEventListener('click', function() {
            const item = this.parentElement;
            const content = this.nextElementSibling;
            const isOpen = item.classList.contains('active');

            // Close all sibling instances to maintain structured reading ergonomics layout
            document.querySelectorAll('.accordion-item').forEach(sibling => {
                sibling.classList.remove('active');
                sibling.querySelector('.accordion-trigger').setAttribute('aria-expanded', 'false');
                sibling.querySelector('.accordion-content').style.maxHeight = null;
                sibling.querySelector('.accordion-content').setAttribute('aria-hidden', 'true');
            });

            // Toggle state selection rules tracking metrics
            if (!isOpen) {
                item.classList.add('active');
                this.setAttribute('aria-expanded', 'true');
                content.setAttribute('aria-hidden', 'false');
                // Dynamically fetch exact scrollHeight metric properties for flawless transition calculation rendering
                content.style.maxHeight = content.scrollHeight + "px";
            }
        });
    });
});