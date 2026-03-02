document.addEventListener('DOMContentLoaded', () => {
    const giftBox = document.getElementById('gift-box');
    const overlay = document.getElementById('surprise-overlay');
    const mainContent = document.getElementById('main-content');
    const blowBtn = document.getElementById('blow-candles');
    const musicBtn = document.getElementById('music-toggle');
    const iframe = document.getElementById('video');

    let isPlaying = false;

    // 1. Surprise Reveal Logic
    giftBox.addEventListener('click', () => {
        // Start Music
        if (iframe && !isPlaying) {
            iframe.contentWindow.postMessage('{"event":"command","func":"playVideo","args":""}', '*');
            isPlaying = true;
            musicBtn.innerText = "🔊";
        }

        // Confetti explosion!
        const duration = 3 * 1000;
        const animationEnd = Date.now() + duration;
        const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

        function randomInRange(min, max) {
            return Math.random() * (max - min) + min;
        }

        const interval = setInterval(function () {
            const timeLeft = animationEnd - Date.now();

            if (timeLeft <= 0) {
                return clearInterval(interval);
            }

            const particleCount = 50 * (timeLeft / duration);
            confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } }));
            confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } }));
        }, 250);

        // One massive central burst
        confetti({
            particleCount: 150,
            spread: 70,
            origin: { y: 0.6 }
        });

        // Hide overlay and show content
        overlay.classList.add('fade-out');
        setTimeout(() => {
            overlay.style.display = 'none';
            mainContent.classList.remove('hidden');
            window.scrollTo(0, 0);
        }, 800);
    });

    // 2. Interactive Cake Logic
    blowBtn.addEventListener('click', () => {
        confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.8 },
            colors: ['#d4af37', '#7b2ff7', '#ffffff']
        });

        blowBtn.innerText = "Yay! Happy Birthday! 🎉";
        blowBtn.style.background = "#7b2ff7";
        blowBtn.style.color = "white";
    });

    // 3. Music Toggle
    musicBtn.addEventListener('click', () => {
        if (isPlaying) {
            iframe.contentWindow.postMessage('{"event":"command","func":"pauseVideo","args":""}', '*');
            musicBtn.innerText = "🔇";
        } else {
            iframe.contentWindow.postMessage('{"event":"command","func":"playVideo","args":""}', '*');
            musicBtn.innerText = "🔊";
        }
        isPlaying = !isPlaying;
    });

    // 4. Scroll Reveal
    const observerOptions = { threshold: 0.1 };
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal');
            }
        });
    }, observerOptions);

    document.querySelectorAll('section').forEach(section => {
        section.style.opacity = "0";
        section.style.transform = "translateY(30px)";
        section.style.transition = "all 1s ease-out";
        observer.observe(section);
    });

    setInterval(() => {
        document.querySelectorAll('section').forEach(section => {
            if (section.getBoundingClientRect().top < window.innerHeight * 0.8) {
                section.style.opacity = "1";
                section.style.transform = "translateY(0)";
            }
        });
    }, 100);
});
