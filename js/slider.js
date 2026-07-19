/**
 * WebHulk - High Performance Responsive Slider Engine
 * Controls both Desktop Arrow Buttons and Mobile Dot Indicators / Touch Swipes
 */

 document.addEventListener('DOMContentLoaded', () => {
    const track = document.getElementById('servicesSliderTrack');
    const container = document.getElementById('servicesSliderContainer');
    const prevBtn = document.getElementById('srvPrev');
    const nextBtn = document.getElementById('srvNext');
    const mobileIndicators = document.querySelectorAll('.mobile-indicator');
    
    if(!track || !container) return;

    let currentIndex = 0;
    let startX = 0;
    let currentX = 0;
    let isDragging = false;
    let maxIndex = 5 - 1; // মোট ৫টি সার্ভিস কার্ডের জন্য ইন্ডেক্সিং

    function updateSliderMetrics() {
        const cards = document.querySelectorAll('.service-card.slide');
        if (!cards.length) return;
        
        const cardWidth = cards[0].getBoundingClientRect().width;
        const gap = parseFloat(window.getComputedStyle(track).gap) || 0;
        const containerWidth = container.offsetWidth;
        
        // স্ক্রিন সাইজ অনুযায়ী দৃশ্যমান কার্ডের সংখ্যা হিসাব
        const visibleItems = Math.round(containerWidth / (cardWidth + gap)) || 1;
        maxIndex = cards.length - visibleItems;
        if (maxIndex < 0) maxIndex = 0;
        if (currentIndex > maxIndex) currentIndex = maxIndex;
        
        // ট্র্যাক ট্র্যান্সলেশন ইফেক্ট
        const moveAmount = currentIndex * (cardWidth + gap);
        track.style.transition = 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)';
        track.style.transform = `translateX(-${moveAmount}px)`;
        
        // 📱 মোবাইল ডট বাটন হাইলাইট আপডেট
        mobileIndicators.forEach((dot, index) => {
            if (index === currentIndex) {
                dot.classList.add('active');
            } else {
                dot.classList.remove('active');
            }
        });
    }

    // 🖥️ ডেস্কটপ বাটন নেভিগেশন
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            if (currentIndex < maxIndex) {
                currentIndex++;
                updateSliderMetrics();
            }
        });
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            if (currentIndex > 0) {
                currentIndex--;
                updateSliderMetrics();
            }
        });
    }

    // 📱 মোবাইল ডট বাটনে ক্লিক করে স্লাইড পরিবর্তন
    mobileIndicators.forEach(dot => {
        dot.addEventListener('click', (e) => {
            currentIndex = parseInt(e.target.getAttribute('data-index'));
            updateSliderMetrics();
        });
    });

    // 🖐️ মোবাইল টাচ এবং সোয়াইপ ইন্টিগ্রেশন
    const mbPrevBtn = document.getElementById('mbSrvPrev');
    const mbNextBtn = document.getElementById('mbSrvNext');

    if (mbNextBtn) {
        mbNextBtn.addEventListener('click', () => {
            if (currentIndex < maxIndex) {
                currentIndex++;
                updateSliderMetrics();
            }
        });
    }

    if (mbPrevBtn) {
        mbPrevBtn.addEventListener('click', () => {
            if (currentIndex > 0) {
                currentIndex--;
                updateSliderMetrics();
            }
        });
    }

    // স্ক্রিন ছোট-বড় বা ওরিয়েন্টেশন চেঞ্জ হলে রিসেট করার জন্য
    window.addEventListener('resize', updateSliderMetrics);
    
    // ইনিশিয়াল রেন্ডার সেটেলমেন্ট
    setTimeout(updateSliderMetrics, 200);
});