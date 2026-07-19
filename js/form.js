const WEB_APP_URL = "https://script.google.com/macros/s/AKfycbyyRmzH2ArCI7ZkmjYeMyLQP11CxkfbX1BjeJGyjiEDsBFyBTuMHLLmX4X_lKyvS-0Oiw/exec";



document.addEventListener('DOMContentLoaded', () => {

    initPlanSelectionInterceptors();

    initEmailDemoInterceptors();

    initFormValidatorSubmissionEngine();

});



// Automatic mapping: auto-selects specific dropdown services upon target pricing CTA selection

function initPlanSelectionInterceptors() {

    document.addEventListener('click', (e) => {

        if(e.target && e.target.classList.contains('select-service-btn')) {

            const selectedPlan = e.target.getAttribute('data-service');

            const selectDropdown = document.getElementById('selectService');

            

            if(selectDropdown && selectedPlan) {

                selectDropdown.value = selectedPlan;

                

                // Fire artificial change update loop event mechanics to satisfy float input transitions engine

                selectDropdown.dispatchEvent(new Event('change'));

                

                // Route viewport focusing position directly down to form node

                const formSection = document.getElementById('contact');

                if(formSection) {

                    formSection.scrollIntoView({ behavior: 'smooth', block: 'start' });

                }

            }

        }

    });

}



// Intercepts template layout demo requests, framing the payload and auto-routing to form interfaces

// Intercepts template layout demo requests, framing the payload and auto-routing to form interfaces (Mobile & Touch Optimized)
function initEmailDemoInterceptors() {
    // 'click' এর পাশাপাশি মোবাইল টাচ ইভেন্টকে আরও নিখুঁত করতে closest এলিমেন্ট ট্র্যাকিং করা হলো
    document.addEventListener('click', (e) => {
        // বাটনে বা বাটনের ভেতরের কোনো টেক্সটে টাচ লাগলেও যেন মূল বাটনটি খুঁজে পায়
        const targetButton = e.target.closest('.email-demo-trigger-btn');
        
        if (targetButton) {
            const templateIdentityName = targetButton.getAttribute('data-template');
            const selectDropdown = document.getElementById('selectService');
            const messageTextArea = document.getElementById('message');
            
            if(selectDropdown) {
                selectDropdown.value = "Template-Based Website with Email Integration";
                selectDropdown.dispatchEvent(new Event('change'));
            }
            
            if(messageTextArea) {
                // মোবাইলের কীবোর্ড ও ব্রাউজার ইঞ্জিনের জন্য ভ্যালু পুশ
                messageTextArea.value = `Automated Request: I would like to receive an operational preview architecture configuration context review for the following template system layout: [${templateIdentityName}]. Please distribute structural access documentation coordinates directly to the email provided above.`;
                
                // 📱 মোবাইলের জন্য একাধিক ইভেন্ট ফায়ার করা হলো যাতে ফ্ল্যাট ইনপুট ইঞ্জিন সজাগ হয়
                messageTextArea.dispatchEvent(new Event('change'));
                messageTextArea.dispatchEvent(new Event('input'));
                messageTextArea.dispatchEvent(new Event('blur'));
            }

            const formSection = document.getElementById('contact');
            if(formSection) {
                formSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
            
            if (window.showToast) {
                window.showToast(`Selected ${templateIdentityName}. Form parameters customized below.`, 'success');
            }
        }
    });
}


// Strict Client-Side Input Validation System & Network Communication Processing Logic

function initFormValidatorSubmissionEngine() {

    const form = document.getElementById('webhulkForm');

    const submitBtn = document.getElementById('submitBtn');

    if(!form) return;



    form.addEventListener('submit', async (e) => {

        e.preventDefault();

        

        let isFormValid = true;

        const requiredInputs = form.querySelectorAll('input[required], textarea[required], select[required]');



        // Input Field Validation Loop Routine

        requiredInputs.forEach(input => {

            const group = input.parentElement;

            let isValidField = true;



            if(!input.value.trim()) {

                isValidField = false;

            } else if(input.type === 'email') {

                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

                isValidField = emailRegex.test(input.value.trim());

            } else if(input.type === 'tel') {

                const phoneRegex = /^\d{10}$/;

                isValidField = phoneRegex.test(input.value.replace(/\D/g,''));

            }



            if(!isValidField) {

                group.classList.add('error');

                isFormValid = false;

            } else {

                group.classList.remove('error');

            }

        });



        // Track changes on keydown to clear visibility bounds of error indicators fluidly

        form.querySelectorAll('input, textarea, select').forEach(element => {
            const clearError = () => element.parentElement.classList.remove('error');
            element.addEventListener('input', clearError);
            element.addEventListener('change', clearError);
            element.addEventListener('blur', clearError);
        });



        if(!isFormValid) {

            window.showToast("Validation failed. Please verify architectural parameter bounds input structures.", "error");

            return;

        }



        // Prevent layout collision duplicate clicks by isolating submit control systems

        submitBtn.disabled = true;

        submitBtn.classList.add('loading');



        // Compile payload structure data maps

        const formData = new FormData(form);

        const payloadObject = {};

        formData.forEach((val, key) => { payloadObject[key] = val; });

        payloadObject['timestamp'] = new Date().toISOString();



        // Safety fallback monitoring system check for default URLs configurations states

        if(WEB_APP_URL.includes("https://script.google.com/macros/s/AKfycbx3ys98RsgFpjcZloze9asDW3ZbTQm_nMjk9pSf5-PeVWqWQtb_BFrLxaE9ag9JVA_Zqw/exec")) {

            // Emulate operational processing sequence timelines for presentation context

            setTimeout(() => {

                console.log("Mock Environment Pipeline Submit Log Target Matrix: ", payloadObject);

                submitBtn.disabled = false;

                submitBtn.classList.remove('loading');

                window.showToast("Local Prototype Mode: Submission logged successfully! (Paste your Web App URL to go live)", "success");

                form.reset();

                // Reset floating layout statuses globally

                form.querySelectorAll('input, textarea').forEach(el => el.dispatchEvent(new Event('change')));

            }, 1200);

            return;

        }



        // Production Remote Cross-Origin Fetch Pipeline Delivery Loop

        // Production Remote Cross-Origin Fetch Pipeline Delivery Loop (Fixed for Mobile & Success State)
        try {
            await fetch(WEB_APP_URL, {
                method: 'POST',
                mode: 'no-cors',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(payloadObject)
            });

            // 🌟 ডাটা সফলভাবে পাঠানোর পর ফর্ম রিসেট ও সাকসেস টোস্ট শো করা (মোবাইল ও ডেক্সটপ দুটোর জন্যই)
            window.showToast("Enquiry transmitted successfully. Architecture agents are processing parameters.", "success");
            form.reset();
            
            // মোবাইলে ফ্লোটিং লেবেল ও এরর স্টেট ক্লিয়ার করার জন্য
            form.querySelectorAll('input, textarea, select').forEach(el => {
                el.parentElement.classList.remove('error');
                el.dispatchEvent(new Event('change'));
            });

        } catch (networkError) {
            console.error("Network Communication Error Matrix Logs: ", networkError);
            window.showToast("Transmission pipeline error. Please check your network or try again.", "error");
        } finally {
            submitBtn.disabled = false;
            submitBtn.classList.remove('loading');
        }

    });

} 

