/**
 * WebHulk - Modal Interface Architecture Interaction System
 * Oversees accessible overlay rendering mechanisms for template feature maps
 */

 document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('featuresModal');
    const modalTitle = document.getElementById('modalTitle');
    const closeBtn = document.getElementById('modalClose');
    
    if(!modal) return;

    // Use Event Delegation architecture model to dynamically monitor programmatic template cards bindings triggers
    document.addEventListener('click', (e) => {
        if(e.target && e.target.classList.contains('open-features-modal-trigger')) {
            const card = e.target.closest('.template-card');
            const templateName = card.querySelector('h3').innerText;
            
            openModal(templateName);
        }
    });

    closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if(e.target === modal) closeModal();
    });

    // Handle structural ESC keystroke exits patterns
    window.addEventListener('keydown', (e) => {
        if(e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });

    function openModal(title) {
        modalTitle.innerText = `${title} - Core Features Specification`;
        modal.classList.add('active');
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden'; // Freeze scrolling behind overlay viewport fields
    }

    function closeModal() {
        modal.classList.remove('active');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }
});