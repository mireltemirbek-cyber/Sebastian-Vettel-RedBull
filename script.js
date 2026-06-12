document.addEventListener("DOMContentLoaded", () => {
    
    const loader = document.querySelector(".loader");
    if (loader) {
        window.addEventListener("load", () => {
            setTimeout(() => {
                loader.style.opacity = "0";
                setTimeout(() => loader.style.display = "none", 600);
            }, 800);
        });

        setTimeout(() => {
            loader.style.opacity = "0";
            setTimeout(() => loader.style.display = "none", 600);
        }, 3000);
    }

    const heroTitle = document.getElementById("heroTitle");
    if (heroTitle) {
        const text = heroTitle.innerText;
        heroTitle.innerText = "";
        let i = 0;
        function type() {
            if (i < text.length) {
                heroTitle.innerHTML += text.charAt(i);
                i++;
                setTimeout(type, 40);
            }
        }
        setTimeout(type, 1200);
    }

    const cursorLight = document.querySelector(".cursor-light");
    if (cursorLight) {
        document.addEventListener("mousemove", (e) => {
            cursorLight.style.left = `${e.clientX}px`;
            cursorLight.style.top = `${e.clientY}px`;
        });
    }

    const fadeBlocks = document.querySelectorAll(".course-card, .feature-box, .gallery-item, .road-card, .price-card");
    const scrollObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
            }
        });
    }, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });

    fadeBlocks.forEach(block => {
        block.classList.add("fade-animated");
        scrollObserver.observe(block);
    });

    const statNumbers = document.querySelectorAll(".stat-box h3");
    const animateStats = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                statNumbers.forEach(num => {
                    const target = parseInt(num.getAttribute("data-target"), 10);
                    let current = 0;
                    const increment = target / 40; 
                    const updateNumber = () => {
                        current += increment;
                        if (current >= target) {
                            num.innerText = target.toLocaleString() + (target === 98 ? "%" : target === 24 ? "/7" : "+");
                        } else {
                            num.innerText = Math.floor(current).toLocaleString() + "+";
                            requestAnimationFrame(updateNumber);
                        }
                    };
                    updateNumber();
                });
                observer.disconnect(); 
            }
        });
    };
    const statsSection = document.getElementById("stats");
    if (statsSection) {
        const statsObserver = new IntersectionObserver(animateStats, { threshold: 0.3 });
        statsObserver.observe(statsSection);
    }

    const themeBtn = document.getElementById("themeBtn");
    const colorThemes = ["default-theme", "cyber-orange", "matrix-green"];
    let activeThemeIndex = 0;

    if (themeBtn) {
        themeBtn.addEventListener("click", () => {
            document.body.classList.remove(...colorThemes);
            activeThemeIndex = (activeThemeIndex + 1) % colorThemes.length;
            if (activeThemeIndex !== 0) {
                document.body.classList.add(colorThemes[activeThemeIndex]);
            }
        });
    }

    const startBtn = document.getElementById("startBtn");
    const aiSection = document.getElementById("ai");
    if (startBtn && aiSection) {
        startBtn.addEventListener("click", () => {
            aiSection.scrollIntoView({ behavior: "smooth" });
        });
    }

    const chatBox = document.getElementById("chatBox");
    const userInput = document.getElementById("userInput");
    const sendBtn = document.getElementById("sendBtn");

    function pushMsg(text, type) {
        const msg = document.createElement("div");
        msg.className = type === "user" ? "user-message" : "bot-message";
        msg.textContent = text;
        chatBox.appendChild(msg);
        chatBox.scrollTop = chatBox.scrollHeight;
    }

    function getAiAnswer(q) {
        q = q.toLowerCase();
        const base = {
            "html": "HTML (HyperText Markup Language) — это скелет сайта. С помощью тегов (например, <div>, <h1>, <p>) создается структура страницы.",
            "css": "CSS (Cascading Style Sheets) — это внешний вид сайта. Отвечает за цвета, шрифты, сетки Flexbox/Grid и крутые анимации.",
            "javascript": "JavaScript (JS) — это мозг страницы. Позволяет делать интерфейс живым: реагировать на клики, отправлять запросы и обрабатывать данные.",
            "python": "Python — самый популярный язык для ИИ и анализа данных. Отличается лаконичным синтаксисом и мощными библиотеками.",
            "react": "React — современная библиотека от Meta для создания реактивных интерфейсов на основе компонентов.",
            "c++": "C++ — язык максимальной производительности. На нем пишут операционные системы, игровые движки (Unreal Engine) и софт для роботов.",
            "кнопку": "Кнопка в HTML делается просто: <button class='my-btn'>Нажми</button>. Стили задаются в CSS.",
            "сайт": "Чтобы сделать сайт, выучи связку HTML + CSS, добавь интерактивность через JS и выложи проект на GitHub Pages!"
        };

        if (q.includes("привет") || q.includes("здравствуй")) {
            return "Привет! На связи твой кибер-наставник. Спроси меня про любой язык программирования!";
        }
        for (let key in base) {
            if (q.includes(key)) return base[key];
        }
        return "Отличный вопрос! В нашей академии есть целый модуль, посвященный этой теме. Попробуй спросить про HTML, CSS или Python.";
    }

    function handleChat() {
        const query = userInput.value.trim();
        if (!query) return;

        pushMsg(query, "user");
        userInput.value = "";

        setTimeout(() => {
            const reply = getAiAnswer(query);
            pushMsg(reply, "bot");
        }, 450);
    }

    if (sendBtn && userInput) {
        sendBtn.addEventListener("click", handleChat);
        userInput.addEventListener("keypress", (e) => {
            if (e.key === "Enter") handleChat();
        });''
    }

    const mdnLinks = {
        "HTML 5": "https://developer.mozilla.org/ru/docs/Web/HTML",
        "CSS 3": "https://developer.mozilla.org/ru/docs/Web/CSS",
        "JavaScript": "https://developer.mozilla.org/ru/docs/Web/JavaScript",
        "Python": "https://www.python.org/about/gettingstarted/",
        "React": "https://react.dev/learn",
        "C++": "https://en.cppreference.com/w/"
    };

    document.querySelectorAll(".course-card").forEach(card => {
        const title = card.querySelector("h3")?.innerText;
        const btn = card.querySelector("button");
        if (btn && mdnLinks[title]) {
            btn.addEventListener("click", () => {
                window.open(mdnLinks[title], "_blank");
            });
        }
    });

    function spawnParticle() {
        const part = document.createElement("span");
        part.classList.add("cyber-particle");
        document.body.appendChild(part);

        const diameter = Math.random() * 5 + 2;
        part.style.width = `${diameter}px`;
        part.style.height = `${diameter}px`;
        part.style.left = `${Math.random() * 100}vw`;
        part.style.top = "100vh";

        part.animate([
            { transform: "translateY(0) scale(1)", opacity: 0.7 },
            { transform: "translateY(-110vh) scale(0)", opacity: 0 }
        ], {
            duration: Math.random() * 4000 + 4000,
            easing: "linear"
        });

        setTimeout(() => part.remove(), 8000);
    }
    setInterval(spawnParticle, 300);

    const form = document.querySelector(".newsletter form");
    if (form) {
        form.addEventListener("submit", (e) => {
            e.preventDefault();
            alert("Успешно! Вы подключены к квантовой рассылке академии 🚀");
            form.reset();
        });
    }
});