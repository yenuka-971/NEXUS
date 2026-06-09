// ========== PRELOADER - DURATION 1.5 SEC ==========
window.addEventListener("load", function() {
    const preloader = document.getElementById("preloader");
    const main = document.getElementById("mainContent");
    setTimeout(() => {
        preloader.style.opacity = "0";
        setTimeout(() => {
            preloader.style.display = "none";
            main.style.display = "block";
            AOS.refresh();
            if (window.swiperInstance && typeof window.swiperInstance.update === 'function') {
                window.swiperInstance.update();
            }
        }, 600);
    }, 1500);
});

// ========== AOS & GSAP ==========
AOS.init({ duration: 800, once: false });
gsap.registerPlugin(ScrollTrigger);
gsap.to(".hero-image i", { y: 15, repeat: -1, yoyo: true, duration: 1.5 });

// ========== TYPED.JS ==========
const typed = new Typed('#typed-words', {
    strings: ['High-end Designs', 'Fast Websites', 'SEO Solutions', 'Brand Identity', 'Mobile Apps'],
    typeSpeed: 70,
    backSpeed: 40,
    backDelay: 1500,
    startDelay: 500,
    loop: true,
    cursorChar: '|',
    smartBackspace: true
});

// ========== PROJECTS DATA ==========
const projects = [
    { title: "Fintech Dashboard", desc: "Interactive UI + real-time data", icon: "fas fa-chart-line" },
    { title: "Luxury Brand", desc: "Elegant GSAP animation & storytelling", icon: "fas fa-crown" },
    { title: "E-commerce Pro", desc: "3x higher conversion rate", icon: "fas fa-store" },
    { title: "AI Analytics Tool", desc: "Machine learning dashboards", icon: "fas fa-brain" },
    { title: "Mobile App Design", desc: "iOS/Android pixel perfect", icon: "fas fa-mobile-alt" },
    { title: "Portfolio Redesign", desc: "Creative director showcase", icon: "fas fa-palette" }
];

let swiperInstance = null;
let currentFiltered = [...projects];
let swiperWrapper = document.getElementById("swiperWrapper");

function renderSwiperSlides(filteredArray) {
    if (!swiperWrapper) return;
    swiperWrapper.innerHTML = "";
    filteredArray.forEach(proj => {
        const slide = document.createElement("div");
        slide.className = "swiper-slide";
        slide.innerHTML = `
            <div class="project-img"><i class="${proj.icon}"></i></div>
            <div class="project-info">
                <h3>${proj.title}</h3>
                <p>${proj.desc}</p>
            </div>
        `;
        swiperWrapper.appendChild(slide);
    });
    if (swiperInstance) swiperInstance.destroy(true, true);
    swiperInstance = new Swiper(".mySwiper", {
        slidesPerView: 1,
        spaceBetween: 24,
        navigation: { nextEl: ".swiper-button-next", prevEl: ".swiper-button-prev" },
        pagination: { el: ".swiper-pagination", clickable: true },
        autoplay: { delay: 1500, disableOnInteraction: false, pauseOnMouseEnter: true },
        loop: true,
        speed: 800,
        breakpoints: { 768: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } },
        on: { init: function () { updatePageNumbers(this); }, slideChange: function () { updatePageNumbers(this); } }
    });
    window.swiperInstance = swiperInstance;
    updatePageNumbers(swiperInstance);
    document.getElementById("totalPagesSwiper").innerText = Math.ceil(filteredArray.length / (swiperInstance ? swiperInstance.params.slidesPerView : 3));
}

function updatePageNumbers(swiper) {
    if (!swiper) return;
    const current = swiper.realIndex + 1;
    const totalSlides = swiper.slides.length;
    const perView = swiper.params.slidesPerView;
    const totalPages = Math.ceil(totalSlides / perView);
    let currentPage = Math.floor(current / perView) + (current % perView === 0 ? 0 : 1);
    if (currentPage > totalPages) currentPage = totalPages;
    document.getElementById("currentPageSwiper").innerText = currentPage;
    document.getElementById("totalPagesSwiper").innerText = totalPages || 1;
}

// ========== SEARCH FILTER ==========
const projectSearch = document.getElementById("projectSearchInput");
const globalSearch = document.getElementById("globalSearchInput");

function filterProjects(value) {
    const term = value.toLowerCase();
    currentFiltered = projects.filter(p => p.title.toLowerCase().includes(term));
    renderSwiperSlides(currentFiltered);
    document.getElementById("filterResultCount").innerHTML = `(${currentFiltered.length} results)`;
}

projectSearch.addEventListener("input", (e) => { filterProjects(e.target.value); if (globalSearch) globalSearch.value = e.target.value; });
globalSearch.addEventListener("input", (e) => { projectSearch.value = e.target.value; filterProjects(e.target.value); });

// ========== REAL WEATHER ==========
function getWeather(lat, lon) {
    fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`)
        .then(res => res.json())
        .then(data => {
            const temp = data.current_weather.temperature;
            let condition = "Sunny";
            const code = data.current_weather.weathercode;
            if (code === 1 || code === 2) condition = "Partly sunny";
            else if (code === 3) condition = "Cloudy";
            else if (code >= 51 && code <= 67) condition = "Rainy";
            document.getElementById("weatherTemp").innerText = `${Math.round(temp)}°C`;
            document.getElementById("weatherDesc").innerText = condition;
        })
        .catch(() => { document.getElementById("weatherTemp").innerText = "31°C"; document.getElementById("weatherDesc").innerText = "Partly sunny"; });
}
if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(pos => getWeather(pos.coords.latitude, pos.coords.longitude), () => getWeather(6.9271, 79.8612));
} else { getWeather(6.9271, 79.8612); }

// ========== REAL TIME CLOCK ==========
function updateClock() {
    const now = new Date();
    let hours = now.getHours() % 12 || 12;
    const minutes = now.getMinutes().toString().padStart(2, '0');
    const ampm = now.getHours() >= 12 ? 'PM' : 'AM';
    const month = now.getMonth() + 1;
    const day = now.getDate();
    const year = now.getFullYear();
    const timeString = `${hours}:${minutes} ${ampm} &nbsp; ${month}/${day}/${year}`;
    const liveTimeElem = document.getElementById("liveTime");
    if (liveTimeElem) liveTimeElem.innerHTML = timeString;
}
updateClock();
setInterval(updateClock, 1000);

// ========== COUNTER ANIMATION ==========
function animateCounter(el, target) {
    let current = 0;
    const step = target / 50;
    const update = () => {
        current += step;
        if (current < target) { el.innerText = Math.floor(current); requestAnimationFrame(update); }
        else el.innerText = target;
    };
    update();
}
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const el = entry.target;
            const val = parseInt(el.getAttribute("data-target"));
            if (el.innerText == "0") animateCounter(el, val);
            observer.unobserve(el);
        }
    });
}, { threshold: 0.5 });
document.querySelectorAll(".counter-number").forEach(c => observer.observe(c));

// ========== MOBILE MENU ==========
const menuBtn = document.getElementById("mobileMenuBtn");
const navLinks = document.getElementById("navLinks");
menuBtn?.addEventListener("click", () => {
    navLinks.classList.toggle("show");
    const icon = menuBtn.querySelector("i");
    icon.classList.toggle("fa-bars");
    icon.classList.toggle("fa-times");
});
document.querySelectorAll('.nav-links a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) target.scrollIntoView({ behavior: 'smooth' });
        if (window.innerWidth <= 860) navLinks.classList.remove('show');
    });
});

// ========== CONTACT FORM ==========
const form = document.getElementById("demoContactForm");
const statusMsg = document.getElementById("formStatus");
form?.addEventListener("submit", (e) => {
    e.preventDefault();
    statusMsg.innerHTML = "<span style='color:#15803d;'>✓ Message sent (demo). We'll reply within 24h.</span>";
    form.reset();
    setTimeout(() => statusMsg.innerHTML = "", 4000);
});

// ========== INITIAL RENDER ==========
renderSwiperSlides(projects);