// Zenith Energy - Main JavaScript

// Zapier Webhook URL (used by all forms)

const ZAPIER_WEBHOOK_URL = 'https://hooks.zapier.com/hooks/catch/25199000/4u9l874/';

// Helper: send FormData to Zapier
// Uses mode:'no-cors' + URLSearchParams to avoid CORS preflight (which Zapier doesn't support)
function sendToZapier(formData, extraData) {
    const params = new URLSearchParams();
    formData.forEach((value, key) => params.append(key, value));
    if (extraData) {
        Object.entries(extraData).forEach(([key, value]) => params.append(key, value));
    }
    return fetch(ZAPIER_WEBHOOK_URL, {
        method: 'POST',
        mode: 'no-cors',
        body: params
    }).catch(err => console.error('Error sending to Zapier:', err));
}

// Set dynamic copyright year
document.getElementById('copyright-year').textContent = new Date().getFullYear();

// Header scroll effect
const header = document.getElementById('header');
let lastScrollY = window.scrollY;

window.addEventListener('scroll', () => {
    const currentScrollY = window.scrollY;

    // Apply scrolled style when past the top
    if (currentScrollY > 10) {
        header.classList.add('header-scrolled');
    } else {
        header.classList.remove('header-scrolled');
    }

    // Hide header when scrolling down, show when scrolling up
    if (currentScrollY > lastScrollY && currentScrollY > 80) {
        // Scrolling down
        header.classList.add('header-hidden');
    } else {
        // Scrolling up (or near the top)
        header.classList.remove('header-hidden');
    }

    lastScrollY = currentScrollY;
});

// Scroll Spy — highlight the active nav link based on visible section
const navLinks = document.querySelectorAll('.nav-link');

// Map each nav link to its target section
const sectionIds = ['#hero', '#recent-installations', '#testimonials', '#contact'];

function setActiveLink(sectionId) {
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === sectionId) {
            link.classList.add('active');
        }
    });
}

// IntersectionObserver — fires when each section crosses the top ~40% of the viewport
const observerOptions = {
    root: null,
    rootMargin: '-10% 0px -55% 0px', // section is "active" when in the top 35% band
    threshold: 0
};

const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            setActiveLink('#' + entry.target.id);
        }
    });
}, observerOptions);

sectionIds.forEach(id => {
    const el = document.querySelector(id);
    if (el) sectionObserver.observe(el);
});

// Smooth scroll for nav links + set active immediately on click
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        if (href.startsWith('#')) {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
                setActiveLink(href);
            }
        }
    });
});


// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileNavDrawer = document.getElementById('mobile-nav-drawer');

function closeMobileMenu() {
    mobileNavDrawer.classList.remove('open');
    if (mobileMenuBtn) mobileMenuBtn.querySelector('span').textContent = '+';
}

if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => {
        const isOpen = mobileNavDrawer.classList.toggle('open');
        mobileMenuBtn.querySelector('span').textContent = isOpen ? '×' : '+';
    });
}

// Close menu when clicking outside
document.addEventListener('click', (e) => {
    if (mobileNavDrawer && !mobileNavDrawer.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
        closeMobileMenu();
    }
});



gsap.registerPlugin(ScrollTrigger);

let mm = gsap.matchMedia();

// GSAP animations run on all screen sizes
    // Function to dynamically calculate the top and height of the progress line
    // so it starts exactly at the center of step 1's icon and ends at step 5's icon
    function alignProgressLine() {
        const firstIcon = document.querySelector(
            ".step-item:first-child .step-icon",
        );
        const lastIcon = document.querySelector(
            ".step-item:last-child .step-icon",
        );
        const lineBg = document.querySelector(".progress-line-bg");
        const container = document.querySelector(".process-body");

        if (firstIcon && lastIcon && lineBg && container) {
            const firstRect = firstIcon.getBoundingClientRect();
            const lastRect = lastIcon.getBoundingClientRect();
            const containerRect = container.getBoundingClientRect();

            // Calculate offsets relative to the parent .process-body container
            const topOffset =
                firstRect.top + firstRect.height / 2 - containerRect.top;
            const bottomOffset =
                containerRect.bottom - (lastRect.top + lastRect.height / 2);

            lineBg.style.top = `${topOffset}px`;
            lineBg.style.height = `${containerRect.height - topOffset - bottomOffset}px`;
        }
    }

    // Initialize line placement
    window.addEventListener("load", alignProgressLine);
    window.addEventListener("resize", alignProgressLine);
    alignProgressLine();

    // Animate progress line fill & dot down the calculated track
    gsap.to(".progress-line-fill", {
        height: "100%",
        ease: "none",
        scrollTrigger: {
            trigger: ".step-item:first-child .step-icon",
            endTrigger: ".step-item:last-child .step-icon",
            start: "center 50%", // starts when center of first step icon is at 50vh viewport center
            end: "center 50%", // ends when center of last step icon is at 50vh viewport center
            scrub: true,
            invalidateOnRefresh: true,
            onLeaveBack: () => {
                activateStep(1);
            },
            onUpdate: (self) => {
                if (self.progress === 0) {
                    activateStep(1);
                }
            },
        },
    });

    gsap.to(".progress-dot", {
        top: "100%",
        ease: "none",
        scrollTrigger: {
            trigger: ".step-item:first-child .step-icon",
            endTrigger: ".step-item:last-child .step-icon",
            start: "center 50%",
            end: "center 50%",
            scrub: true,
            invalidateOnRefresh: true,
        },
    });

    // Track active step numbering
    let spanHeight = 0;
    function calculateSpanHeight() {
        const activeSpan = document.querySelector("#counter-numbers span");
        if (activeSpan) {
            spanHeight = activeSpan.offsetHeight;
        }
    }
    window.addEventListener("resize", calculateSpanHeight);
    calculateSpanHeight();

    const steps = gsap.utils.toArray(".step-item");

    function activateStep(stepNum) {
        // 1. Roll Counter
        const counterNumbers = document.getElementById("counter-numbers");
        if (counterNumbers) {
            if (!spanHeight) calculateSpanHeight();
            const yOffset = -(stepNum - 1) * spanHeight;
            gsap.to(counterNumbers, {
                y: yOffset,
                duration: 0.5,
                ease: "power2.out",
            });
        }

        // 2. Adjust Opacity of items
        steps.forEach((step, idx) => {
            const isCurrent = idx + 1 === stepNum;
            step.classList.toggle("active", isCurrent);
        });
    }

    // Create triggers for active step changes, syncing exactly with the icon crossing the viewport center
    steps.forEach((step, index) => {
        const icon = step.querySelector(".step-icon");
        ScrollTrigger.create({
            trigger: icon,
            start: "center 50%", // Triggers active step exactly when the icon center hits 50% viewport height
            end: "center 49%", // Slight offset trigger window
            onEnter: () => activateStep(index + 1),
            onEnterBack: () => activateStep(index + 1),
            onLeave: () => {
                // Safeguard: keep last step active at bottom
                if (index === steps.length - 1) {
                    activateStep(steps.length);
                }
            },
            onLeaveBack: () => {
                // Safeguard: keep first step active at top
                if (index === 0) {
                    activateStep(1);
                }
            },
        });
    });

    // Run initial calculation and activation
    setTimeout(() => {
        alignProgressLine();
        activateStep(1);
    }, 100);
// End of process GSAP animation

// Solar Calculator Logic
function calculateSolar() {
    const location = document.getElementById('location').value;
    const currentBill = parseFloat(document.getElementById('currentBill').value);
    const roofArea = parseFloat(document.getElementById('roofArea').value);

    if (!location || isNaN(currentBill) || currentBill <= 0 || isNaN(roofArea) || roofArea < 10) {
        alert('Please select a valid Indian city, enter a current bill amount, and specify at least 10 square feet of rooftop area.');
        return;
    }

    // Assumptions based on provided data
    const avgCostPerKWh = 8; // ₹8/kWh
    const netMeteringRate = 4; // ₹4/kWh for excess generation
    const avgSunHours = 5; // Average daily sun hours in India
    const inverterEfficiency = 0.8; // 80% efficiency
    const subsidyPerKWUpTo3 = 18000; // ₹18,000/kW up to 3 kW
    const subsidyPerKWAbove3 = 9000; // ₹9,000/kW for 3-10 kW
    const installationCostPerKW = 62000; // ₹62,000/kW before subsidy
    const co2PerKW = 1.3; // 1.3 tons CO2 avoided per kW per year
    const maxSavingsPercentage = 0.9; // Maximum 90% bill reduction
    const minSavingsPercentage = 0.73; // Minimum 73% bill reduction
    const sqFtPerKW = 100; // 100 sq ft per kW
    const operationalDays = 300; // For 4,500 kWh for 3 kW system

    // Calculate system size based on rooftop area
    const systemKW = Math.min(roofArea / sqFtPerKW, 10); // Cap at 10 kW for subsidy

    // Calculate monthly kWh usage
    const monthlyKWh = currentBill / avgCostPerKWh;
    const dailyKWh = monthlyKWh / 30;

    // Calculate kWh generated by the system
    const dailyKWhGenerated = systemKW * avgSunHours * inverterEfficiency;
    const monthlyKWhGenerated = dailyKWhGenerated * 30;

    // Dynamic savings percentage: scales with system size relative to consumption
    const coverageRatio = Math.min(monthlyKWhGenerated / monthlyKWh, 1); // Cap at 100% coverage
    const savingsPercentage = minSavingsPercentage + (maxSavingsPercentage - minSavingsPercentage) * coverageRatio;

    // Calculate net metering credits for excess generation
    const excessKWhMonthly = Math.max(monthlyKWhGenerated - monthlyKWh, 0);
    const annualNetMeteringCredits = excessKWhMonthly * 12 * netMeteringRate;

    // Calculate costs and savings
    const subsidy = systemKW <= 3 ? systemKW * subsidyPerKWUpTo3 : (3 * subsidyPerKWUpTo3 + (systemKW - 3) * subsidyPerKWAbove3);
    const installationCost = (systemKW * installationCostPerKW) - subsidy;
    const estimatedBill = currentBill * (1 - savingsPercentage);
    const annualKWhGeneration = systemKW * avgSunHours * operationalDays * inverterEfficiency;
    const annualSavings = (currentBill * 12 * savingsPercentage) + annualNetMeteringCredits;
    const paybackPeriod = (installationCost / estimatedBill).toFixed(1);
    const totalSavings25Years = (annualSavings * 25 - installationCost).toFixed(2);
    const co2Avoided = (systemKW * co2PerKW).toFixed(1);

    // Display results
    document.getElementById('resultLocation').textContent = location;
    document.getElementById('resultCurrentBill').textContent = currentBill.toLocaleString('en-IN', { maximumFractionDigits: 2 });
    document.getElementById('resultRoofArea').textContent = roofArea.toLocaleString('en-IN', { maximumFractionDigits: 0 });
    document.getElementById('resultSystemSize').textContent = systemKW.toLocaleString('en-IN', { maximumFractionDigits: 2 });
    document.getElementById('resultEstimatedBill').textContent = estimatedBill.toLocaleString('en-IN', { maximumFractionDigits: 2 });
    document.getElementById('resultInstallationCost').textContent = installationCost.toLocaleString('en-IN', { maximumFractionDigits: 2 });
    document.getElementById('resultKWGeneration').textContent = annualKWhGeneration.toLocaleString('en-IN', { maximumFractionDigits: 0 });
    document.getElementById('resultNetMeteringCredits').textContent = annualNetMeteringCredits.toLocaleString('en-IN', { maximumFractionDigits: 2 });
    document.getElementById('resultPaybackPeriod').textContent = (Math.floor((paybackPeriod / 12) * 10) / 10).toLocaleString('en-IN');

    document.getElementById('resultTotalSavings').textContent = parseFloat(totalSavings25Years).toLocaleString('en-IN', { maximumFractionDigits: 2 });
    document.getElementById('resultCO2Avoided').textContent = parseFloat(co2Avoided).toLocaleString('en-IN', { maximumFractionDigits: 1 });

    // Send email and Zapier webhook with form data
    const solarForm = document.getElementById('solar-calculator-form');
    if (solarForm) {
        const formData = new FormData(solarForm);
        // Add calculated results to formData
        formData.append('estimatedSystemSizeKW', systemKW.toFixed(2));
        formData.append('estimatedInstallationCost', installationCost.toFixed(2));
        formData.append('estimatedPaybackPeriodYears', (Math.floor((paybackPeriod / 12) * 10) / 10));
        formData.append('totalSavings25Years', parseFloat(totalSavings25Years).toFixed(2));

        // Send to existing email API
        fetch('api/send-email.php', {
            method: 'POST',
            body: formData
        }).catch(err => console.error('Error sending solar form data:', err));

        // Send to Zapier via shared helper
        sendToZapier(formData);
    }

    // Ensure it's flex for centering
    document.getElementById('results').style.display = 'flex';
}


// Add event listener for consultation form
document.addEventListener('DOMContentLoaded', () => {
    const consultationForm = document.getElementById('consultation-form');
    if (consultationForm) {
        consultationForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = 'Sending...';
            submitBtn.disabled = true;

            const formData = new FormData(this);

            // Send to Zapier first and wait for it before redirecting
            await sendToZapier(formData);

            fetch('api/send-email.php', {
                method: 'POST',
                body: formData
            })
            .then(response => response.json())
            .then(data => {
                if (data.success) {
                    window.location.href = 'https://solar.zenithenergy.com/commercial-solar-installation/thank-you';
                } else {
                    alert('Error: ' + data.message);
                }
            })
            .catch(error => {
                console.error('Error:', error);
                alert('An error occurred while sending the email. Please try again.');
            })
            .finally(() => {
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
            });
        });
    }

    // Newsletter forms — send to Zapier on submit
    document.querySelectorAll('.newsletter-form').forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            const formData = new FormData(this);
            sendToZapier(formData, { formType: 'Newsletter Subscribe' });
            this.reset();
            const btn = this.querySelector('button[type="submit"]');
            if (btn) {
                const orig = btn.textContent;
                btn.textContent = 'Subscribed!';
                btn.disabled = true;
                setTimeout(() => { btn.textContent = orig; btn.disabled = false; }, 3000);
            }
        });
    });
});

// Initialize Testimonial Swiper
document.addEventListener('DOMContentLoaded', () => {
    if (typeof Swiper !== 'undefined') {
        const testimonialSwiper = new Swiper('.testimonial-swiper', {
            slidesPerView: 1,
            spaceBetween: 28,
            loop: true,
            navigation: {
                nextEl: '.swiper-button-next-custom',
                prevEl: '.swiper-button-prev-custom',
            },
            breakpoints: {
                768: {
                    slidesPerView: 2,
                },
                1024: {
                    slidesPerView: 3,
                }
            }
        });
    }
});
