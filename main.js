const wheel = document.getElementById('wheel');
const optionsInput = document.getElementById('options');
const spinBtn = document.getElementById('spinBtn');
const resetWheelBtn = document.getElementById('resetWheelBtn');

const resDisplay = document.getElementById('resDisplay');
const minInput = document.getElementById('minVal');
const maxInput = document.getElementById('maxVal');
const genBtn = document.getElementById('genBtn');
const resetGenBtn = document.getElementById('resetGenBtn');

let rotation = 0;

if (wheel) {
    const ctx = wheel.getContext('2d');

    function draw() {
        const items = optionsInput.value.split('\n').filter(s => s.trim() !== '');
        if (items.length === 0) return;
        
        const arc = (Math.PI * 2) / items.length;
        ctx.clearRect(0, 0, 400, 400);

        items.forEach((item, i) => {
            const angle = i * arc;
            ctx.fillStyle = `hsl(${i * (360 / items.length)}, 65%, 50%)`;
            ctx.beginPath();
            ctx.moveTo(200, 200);
            ctx.arc(200, 200, 190, angle, angle + arc);
            ctx.lineTo(200, 200);
            ctx.fill();

            ctx.save();
            ctx.translate(200, 200);
            ctx.rotate(angle + arc / 2);
            ctx.textAlign = 'right';
            ctx.fillStyle = 'white';
            ctx.font = 'bold 16px Arial';
            ctx.fillText(item.substring(0, 15), 180, 5);
            ctx.restore();
        });
    }

    spinBtn.onclick = () => {
        rotation += Math.floor(Math.random() * 360) + 1800;
        wheel.style.transform = `rotate(${rotation}deg)`;
    };

    resetWheelBtn.onclick = () => {
        rotation = 0;
        wheel.style.transform = 'rotate(0deg)';
    };

    optionsInput.oninput = draw;
    draw();
}

if (resDisplay) {
    genBtn.onclick = () => {
        const min = parseInt(minInput.value);
        const max = parseInt(maxInput.value);
        const val = Math.floor(Math.random() * (max - min + 1)) + min;
        resDisplay.innerText = isNaN(val) ? '!' : val;
    };

    resetGenBtn.onclick = () => {
        minInput.value = 1;
        maxInput.value = 100;
        resDisplay.innerText = '?';
    };
}
