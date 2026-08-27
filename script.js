document.addEventListener('DOMContentLoaded', () => {
    // --- HUD Data Stream ---
    const dataStreamElement = document.getElementById('random-data');
    
    function updateDataStream() {
        let binaryStr = '';
        for (let i = 0; i < 12; i++) {
            binaryStr += Math.random() > 0.5 ? '1' : '0';
        }
        if(dataStreamElement) {
            dataStreamElement.innerText = binaryStr;
        }
    }
    
    setInterval(updateDataStream, 80);

    // --- Custom Cursor ---
    const cursor = document.querySelector('.custom-cursor');
    const cursorGlow = document.querySelector('.custom-cursor-glow');
    
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
        
        // Add a slight delay for the glow for a trailing effect
        setTimeout(() => {
            cursorGlow.style.left = e.clientX + 'px';
            cursorGlow.style.top = e.clientY + 'px';
        }, 50);
    });

    const hoverTargets = document.querySelectorAll('.hover-target, a, button');
    
    hoverTargets.forEach(target => {
        target.addEventListener('mouseenter', () => {
            cursor.classList.add('hover');
        });
        target.addEventListener('mouseleave', () => {
            cursor.classList.remove('hover');
        });
    });

    // --- Button Glitch Effect on Click ---
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            // Ripple/Glitch effect
            this.style.transform = 'scale(0.95)';
            this.style.filter = 'hue-rotate(90deg)';
            
            setTimeout(() => {
                this.style.transform = 'scale(1)';
                this.style.filter = 'none';
            }, 150);
            
            console.log(`[SYS.LOG] Action sequence initiated: ${this.innerText}`);
        });
    });

    // --- Particles.js Configuration ---
    if(window.particlesJS) {
        particlesJS('particles-js', {
            "particles": {
                "number": {
                    "value": 60,
                    "density": { "enable": true, "value_area": 800 }
                },
                "color": { "value": "#00f3ff" },
                "shape": {
                    "type": "circle",
                },
                "opacity": {
                    "value": 0.3,
                    "random": true,
                    "anim": { "enable": true, "speed": 1, "opacity_min": 0.1, "sync": false }
                },
                "size": {
                    "value": 3,
                    "random": true,
                    "anim": { "enable": false, "speed": 40, "size_min": 0.1, "sync": false }
                },
                "line_linked": {
                    "enable": true,
                    "distance": 150,
                    "color": "#00f3ff",
                    "opacity": 0.2,
                    "width": 1
                },
                "move": {
                    "enable": true,
                    "speed": 2,
                    "direction": "none",
                    "random": true,
                    "straight": false,
                    "out_mode": "out",
                    "bounce": false,
                }
            },
            "interactivity": {
                "detect_on": "canvas",
                "events": {
                    "onhover": { "enable": true, "mode": "grab" },
                    "onclick": { "enable": true, "mode": "push" },
                    "resize": true
                },
                "modes": {
                    "grab": { "distance": 140, "line_linked": { "opacity": 0.8 } },
                    "push": { "particles_nb": 4 }
                }
            },
            "retina_detect": true
        });
    }
});
