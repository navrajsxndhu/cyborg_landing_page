document.addEventListener('DOMContentLoaded', () => {
    const dataStreamElement = document.getElementById('random-data');

    // Generate random binary strings for the data stream
    function updateDataStream() {
        let binaryStr = '';
        for (let i = 0; i < 8; i++) {
            binaryStr += Math.random() > 0.5 ? '1' : '0';
        }
        dataStreamElement.innerText = binaryStr;
    }

    setInterval(updateDataStream, 100);

    // Simple interaction for buttons
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            // Add a small glitch effect class temporarily
            btn.style.transform = 'scale(0.95)';
            setTimeout(() => {
                btn.style.transform = 'scale(1)';
            }, 100);
            
            console.log(`Action initiated: ${btn.innerText}`);
        });
    });
});
