// animations.js - Custom GSAP animations and Matrix Rain Effect

document.addEventListener("DOMContentLoaded", () => {
    // --------------------------------------------------------
    // Page Loader System Sequence
    // --------------------------------------------------------
    const loaderText = document.getElementById("boot-text");
    const loader = document.getElementById("loader");

    const bootSequence = [
        "Initializing system kernel...",
        "Loading module [AI]...",
        "Loading module [Data_Science]...",
        "Bypassing security protocols...",
        "Access granted. Welcome."
    ];

    let currentStep = 0;
    
    // Setup typing effect on loader
    const bootInterval = setInterval(() => {
        if (currentStep < bootSequence.length) {
            loaderText.innerText = bootSequence[currentStep];
            currentStep++;
        } else {
            clearInterval(bootInterval);
            
            // GSAP remove loader
            gsap.to(loader, {
                y: "-100%",
                duration: 1.5,
                ease: "power4.inOut",
                onComplete: () => {
                    loader.style.display = "none";
                    initHeroAnimations();
                }
            });
        }
    }, 500);

    // --------------------------------------------------------
    // Hero & Scroll Animations (GSAP)
    // --------------------------------------------------------
    gsap.registerPlugin(ScrollTrigger);

    function initHeroAnimations() {
        // Typing animation for terminal box
        const typeTarget = document.querySelector(".typewriter-1");
        const stringToType = "> Initializing system...\n> Connection established.";
        let i = 0;
        const typeWriter = setInterval(() => {
            if (i < stringToType.length) {
                typeTarget.innerHTML += stringToType.charAt(i) === '\n' ? '<br>' : stringToType.charAt(i);
                i++;
            } else {
                clearInterval(typeWriter);
            }
        }, 50);

        gsap.from(".hero-content .glitch", {
            opacity: 0, scale: 0.8, y: 50, duration: 1, ease: "back.out(1.7)"
        });
        
        gsap.from(".hero-content .role", {
            opacity: 0, y: 30, duration: 1, delay: 0.5
        });

        gsap.fromTo(".hero-content .neon-btn", 
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, stagger: 0.2, duration: 0.8, delay: 1 }
        );
    }

    // Scroll trigger for section reveals
    const sections = document.querySelectorAll(".section-title");
    sections.forEach(section => {
        gsap.from(section, {
            scrollTrigger: {
                trigger: section,
                start: "top 80%",
                toggleActions: "play none none reverse"
            },
            opacity: 0,
            x: -50,
            duration: 1,
            ease: "power2.out"
        });
    });

    // Bio Text Typing Trigger
    const bioTextTarget = document.getElementById("bio-text");
    const bioString = `I am a passionate Data Science Engineer pursuing B.Tech in Computer Science, currently working as a Data Science Engineer at NIELIT Muzaffarpur, where I apply AI and data-driven approaches to solve real-world problems. I have hands-on experience developing end-to-end projects that combine Machine Learning, Data Analytics, and full-stack development.

My work includes projects like a real-time ambulance tracking system (MedSwift) and Explainable AI models for credit card fraud detection using SHAP, where I focus on both accuracy and interpretability. I am skilled in Python, Machine Learning, Deep Learning, Data Visualization, and modern web technologies with backend integration.

I enjoy transforming raw data into meaningful insights and scalable applications. With a strong interest in AI across healthcare, agriculture, and automation, I continuously learn, build, and innovate to create technologies that make a real-world impact.`;
    
    let bioTyped = false;
    ScrollTrigger.create({
        trigger: ".about-container",
        start: "top 75%",
        onEnter: () => {
            if (bioTyped) return;
            bioTyped = true;
            let j = 0;
            const bioWriter = setInterval(() => {
                if (j < bioString.length) {
                    bioTextTarget.innerHTML += bioString.charAt(j) === '\n' ? '<br>' : bioString.charAt(j);
                    j++;
                } else {
                    clearInterval(bioWriter);
                    bioTextTarget.innerHTML += '<span class="blinking-cursor">_</span>';
                }
            }, 30);
        }
    });

    // Skills bar animation
    const progressBars = document.querySelectorAll(".progress");
    progressBars.forEach(bar => {
        let targetWidth = bar.style.width;
        bar.style.width = "0%";
        gsap.to(bar, {
            scrollTrigger: {
                trigger: bar,
                start: "top 90%"
            },
            width: targetWidth,
            duration: 1.5,
            ease: "power3.out"
        });
    });

    // --------------------------------------------------------
    // Matrix Rain Overlay 
    // --------------------------------------------------------
    const matrixCanvas = document.getElementById("matrix-canvas");
    if(matrixCanvas) {
        const ctx = matrixCanvas.getContext("2d");
        
        matrixCanvas.width = window.innerWidth;
        matrixCanvas.height = window.innerHeight;

        const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*";
        const fontSize = 14;
        const columns = matrixCanvas.width / fontSize;
        const drops = [];

        for (let x = 0; x < columns; x++) {
            drops[x] = 1;
        }

        function drawMatrix() {
            ctx.fillStyle = "rgba(5, 5, 5, 0.05)"; // creates trailing effect
            ctx.fillRect(0, 0, matrixCanvas.width, matrixCanvas.height);
            
            ctx.fillStyle = "#0f0"; // Matrix Green
            ctx.font = fontSize + "px 'Share Tech Mono'";

            for (let i = 0; i < drops.length; i++) {
                const text = chars.charAt(Math.floor(Math.random() * chars.length));
                ctx.fillText(text, i * fontSize, drops[i] * fontSize);

                if (drops[i] * fontSize > matrixCanvas.height && Math.random() > 0.975) {
                    drops[i] = 0;
                }
                drops[i]++;
            }
        }
        setInterval(drawMatrix, 50);

        window.addEventListener('resize', () => {
            matrixCanvas.width = window.innerWidth;
            matrixCanvas.height = window.innerHeight;
        });
    }
});
