/* =========================================================
   01. ANIMATED HERO ROLES
========================================================= */


/* =========================================================
   01. ANIMATED HERO ROLES
========================================================= */


const roles = [
    "UI/UX Designer",
    "Technologist",
    "Frontend Developer",
    "Problem Solver",
    "Digital Experience Creator",
    "Tech Enthusiast",
    "Innovative Thinker"
];

let roleIndex = 0;

const roleElement = document.getElementById("changingRole");

if (roleElement) {
    roleElement.textContent = roles[0];

    setInterval(() => {
        roleElement.classList.add("role-change");

        setTimeout(() => {
            roleIndex = (roleIndex + 1) % roles.length;
            roleElement.textContent = roles[roleIndex];
            roleElement.classList.remove("role-change");
        }, 400);

    }, 2000);
} else {
    console.error("changingRole element not found in HTML");
}



/* =========================================================
   02. QUOTE SLIDER
========================================================= */

const quotes = [
    {
        text: "Creativity is intelligence having fun.",
        author: "Albert Einstein"
    },
    {
        text: "The secret of getting ahead is getting started.",
        author: "Mark Twain"
    },
    {
        text: "Your imagination is the preview of life's coming attractions.",
        author: "Albert Einstein"
    },
    {
        text: "Dream big. Start small. Act now.",
        author: "Robin Sharma"
    },
    {
        text: "Great things are done by a series of small things brought together.",
        author: "Vincent van Gogh"
    },
    
];

let quoteIndex = 0;

function showQuote() {
    document.getElementById("quoteText").textContent =
        quotes[quoteIndex].text;

    document.getElementById("quoteAuthor").textContent =
        quotes[quoteIndex].author;

    createQuoteDots();
}

function nextQuote() {
    quoteIndex = (quoteIndex + 1) % quotes.length;
    showQuote();
}

function prevQuote() {
    quoteIndex = (quoteIndex - 1 + quotes.length) % quotes.length;
    showQuote();
}

function createQuoteDots() {
    const dots = document.getElementById("quoteDots");
    dots.innerHTML = "";

    quotes.forEach((quote, index) => {
        const dot = document.createElement("span");
        dot.className = "quote-dot";

        if (index === quoteIndex) {
            dot.classList.add("active");
        }

        dot.onclick = () => {
            quoteIndex = index;
            showQuote();
        };

        dots.appendChild(dot);
    });
}

showQuote();

setInterval(nextQuote, 5000);


/* =========================================================
   03. PROJECT DETAILS & PROJECT MODAL
========================================================= */

const projectDetails = {

    asset: {
        category: "WEB APPLICATION",
        title: "Asset Tracking System",
        image: "assets/asset-tracking.jpg",
        description:
            "The Asset Tracking System is designed to manage, monitor and organize assets efficiently. It provides a structured approach to tracking asset information, improving accessibility and supporting smooth asset management. The project focuses on user-friendly interface design, functionality and practical workflow."
    },

    eye: {
        category: "AI • COMPUTER VISION",
        title: "Eye Guard",
        image: "assets/eye-guard.jpg",
        description:
            "Eye Guard is a data-driven solution designed to monitor screen time and reduce digital eye strain. It explores the use of computer vision to observe visual indicators such as blinking, squinting and screen distance. The concept aims to encourage healthier digital habits through alerts and wellness guidance."
    }
};


/* =========================================================
   04. INTERNSHIP POPUP
========================================================= */

function openInternship() {
    openModal("internModal");
}


/* =========================================================
   05. MODAL FUNCTIONS
========================================================= */

function openModal(modalId) {
    document.getElementById(modalId).classList.add("active");
    document.body.style.overflow = "hidden";
}

function closeModal(modalId) {
    document.getElementById(modalId).classList.remove("active");
    document.body.style.overflow = "";
}

document.querySelectorAll(".modal").forEach(modal => {

    modal.addEventListener("click", function(event) {

        if (event.target === modal) {
            modal.classList.remove("active");
            document.body.style.overflow = "";
        }

    });
});

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {

        document.querySelectorAll(".modal.active").forEach(modal => {
            modal.classList.remove("active");
        });

        document.body.style.overflow = "";
    }

});


/* =========================================================
   06. ONLINE CERTIFICATES GALLERY
   ADD / EDIT YOUR CERTIFICATES HERE
========================================================= */

const certificates = [

    {
        title: "Power BI Plus",
        description: "Completed Drag, Drop & Visualize with Power BI, gaining practical knowledge of data visualization and interactive dashboards.",
        image: "assets/certificate1.jpg"
    },

    {
        title: "Practical DevOps Security",
        description: "Completed the Practical DevOps Security course offered by Infosys Springboard, exploring security practices in DevOps.",
        image: "assets/certificate2.jpg"
    },

    {
        title: "Database Normalization",
        description: "Learned database normalization concepts through Great Learning Academy, focusing on organizing data and reducing redundancy.",
        image: "assets/certificate3.jpg"
    },

    {
        title: "Getting Started with AI on Jetson Nano",
        description: "Completed NVIDIA Deep Learning Institute training, gaining introductory knowledge of AI applications using Jetson Nano.",
        image: "assets/certificate4.jpg"
    },

    {
        title: "Android Studio Tutorial",
        description: "Completed an Android Studio course from Great Learning Academy, learning the fundamentals of Android development.",
        image: "assets/certificate5.jpg"
    },

    {
        title: "Chef DevOps Essentials",
        description: "Completed the Chef DevOps Essentials course through Infosys Springboard, exploring automation and DevOps fundamentals.",
        image: "assets/certificate6.jpg"
    },

    {
        title: "C Programming Course",
        description: "Completed a hands-on C Programming course through Skill Rack, strengthening programming fundamentals and problem-solving skills.",
        image: "assets/certificate7.jpg"
    },

    {
        title: "C - 50 Very-Easy Challenges",
        description: "Successfully completed 50 beginner-friendly C programming challenges on Skill Rack to improve logical thinking and coding skills.",
        image: "assets/certificate8.jpg"
    },

    {
        title: "Python 3.x Programming Course",
        description: "Completed a hands-on Python 3.x programming course through Skill Rack, building a foundation in Python programming.",
        image: "assets/certificate9.jpg"
    },
    {
    title: "Cyber Security and Privacy",
    description: "Successfully completed the NPTEL online course on Cyber Security and Privacy, gaining knowledge of cybersecurity concepts, privacy protection and digital security.",
    image: "assets/certificate10.jpg"
}

];



let showAllCertificates = false;

function renderCertificates() {

    const grid = document.getElementById("certificateGrid");

    grid.innerHTML = "";

    const visibleCertificates = showAllCertificates
        ? certificates
        : certificates.slice(0, 3);

    visibleCertificates.forEach((certificate, index) => {

        const card = document.createElement("article");
        card.className = "certificate-card";

        card.innerHTML = `
            <div class="certificate-image-wrap">

                <div class="certificate-placeholder">
                    <span>✦</span>
                    <small>ADD YOUR CERTIFICATE</small>
                </div>

                <img src="${certificate.image}"
                     alt="${certificate.title}"
                     onerror="this.style.display='none'">

            </div>

            <h3>${certificate.title}</h3>

            <p>${certificate.description}</p>

            <span class="certificate-view">View Certificate ↗</span>
        `;

        card.onclick = () => openCertificate(index);

        grid.appendChild(card);
    });

    const button = document.getElementById("certificateMoreBtn");

    if (showAllCertificates) {
        button.innerHTML = 'Show Less <span>↑</span>';
    } else {
        button.innerHTML = 'View All Certificates <span>↓</span>';
    }
}

function toggleCertificates() {

    showAllCertificates = !showAllCertificates;

    renderCertificates();
}

function openCertificate(index) {

    const certificate = certificates[index];

    document.getElementById("certModalTitle").textContent =
        certificate.title;

    document.getElementById("certModalImage").src =
        certificate.image;

    document.getElementById("certModalDescription").textContent =
        certificate.description;

    openModal("certModal");
}

renderCertificates();


/* =========================================================
   07. CO-CURRICULAR SLIDER
   THREE SLIDES
========================================================= */

const coActivities = [

    {
        title: "Student Engagement",
        description:
            "Won the third prize in IDEATRIX Competition for our Eye Strain Project from Nehru incubation  .",
        image: "assets/cocurricular1.jpg"
    },

    {
        title: "Technical Participation",
        description:
            "Exploring technology, learning new concepts and participating in academic and technical activities.",
        image: "assets/cocurricular2.jpg"
    },

    {
        title: "Collaborative Learning",
        description:
            "Working with others, exchanging ideas and developing knowledge through collaborative experiences.",
        image: "assets/cocurricular3.jpg"
    }

];

let coIndex = 0;

function changeSlide(type, direction) {

    if (type === "co") {

        coIndex =
            (coIndex + direction + coActivities.length)
            % coActivities.length;

        renderCoSlide();
    }

    if (type === "extra") {

        extraIndex =
            (extraIndex + direction + extraActivities.length)
            % extraActivities.length;

        renderExtraSlide();
    }
}

function renderCoSlide() {

    const activity = coActivities[coIndex];

    document.getElementById("coTitle").textContent =
        activity.title;

    document.getElementById("coDescription").textContent =
        activity.description;

    document.getElementById("coNumber").textContent =
        `${String(coIndex + 1).padStart(2, "0")} / ${String(coActivities.length).padStart(2, "0")}`;

    const image = document.getElementById("coImage");
    const fallback = document.getElementById("coFallback");

    image.src = activity.image;
    image.style.display = "block";

    image.onerror = function() {
        image.style.display = "none";
        fallback.textContent = `ACTIVITY ${coIndex + 1}`;
    };

    createProgress("coProgress", coActivities.length, coIndex, "co");
}

renderCoSlide();


/* =========================================================
   08. EXTRA-CURRICULAR SLIDER
   FIVE SLIDES
========================================================= */

const extraActivities = [

    {
        title: "Leadership",
        description:
            "Served as an NSS Team Lead, supporting teamwork, responsibility, coordination and participation in activities.",
        image: "assets/extracurricular1.jpg"
    },

    {
        title: "Social Responsibility",
        description:
            "Participating in community-focused activities and supporting meaningful initiatives.",
        image: "assets/extracurricular2.jpg"
    },

    {
        title: "Teamwork",
        description:
            "Collaborating with peers, contributing ideas and encouraging teamwork during events and activities.",
        image: "assets/extracurricular3.jpg"
    },

    {
        title: "Event Participation",
        description:
           "Represented the Handball Team, demonstrating discipline, teamwork, dedication and a strong sporting spirit.",
        image: "assets/extracurricular4.jpg"
    },

    {
        title: "Women's Empowerment",
        description:
            "Recognized as Best Team Lead, reflecting dedication, coordination, team spirit and leadership.",
        image: "assets/extracurricular5.jpg"
    }

];

let extraIndex = 0;

function renderExtraSlide() {

    const activity = extraActivities[extraIndex];

    document.getElementById("extraTitle").textContent =
        activity.title;

    document.getElementById("extraDescription").textContent =
        activity.description;

    document.getElementById("extraNumber").textContent =
        `${String(extraIndex + 1).padStart(2, "0")} / ${String(extraActivities.length).padStart(2, "0")}`;

    const image = document.getElementById("extraImage");
    const fallback = document.getElementById("extraFallback");

    image.src = activity.image;
    image.style.display = "block";

    image.onerror = function() {
        image.style.display = "none";
        fallback.textContent = `ACTIVITY ${extraIndex + 1}`;
    };

    createProgress("extraProgress", extraActivities.length, extraIndex, "extra");
}

renderExtraSlide();


/* =========================================================
   09. SLIDER PROGRESS INDICATORS
========================================================= */

function createProgress(containerId, total, current, type) {

    const container = document.getElementById(containerId);

    container.innerHTML = "";

    for (let i = 0; i < total; i++) {

        const bar = document.createElement("span");

        if (i === current) {
            bar.classList.add("active");
        }

        bar.onclick = () => {

            if (type === "co") {
                coIndex = i;
                renderCoSlide();
            }

            if (type === "extra") {
                extraIndex = i;
                renderExtraSlide();
            }
        };

        container.appendChild(bar);
    }
}


/* =========================================================
   10. OPTIONAL: AUTO SCROLL REVEAL
========================================================= */

const revealObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";

            revealObserver.unobserve(entry.target);
        }
    });

}, {
    threshold: 0.1
});

document.querySelectorAll(
    ".project-card, .college-card, .timeline-item, .internship-card, .certificate-card, .life-card"
).forEach(element => {

    element.style.opacity = "0";
    element.style.transform = "translateY(25px)";
    element.style.transition = "opacity 0.8s ease, transform 0.8s ease";

    revealObserver.observe(element);
});