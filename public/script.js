const rollBtn = document.getElementById('rollBtn');
const resultBox = document.getElementById('result-box');
const die1El = document.getElementById('die1');
const die2El = document.getElementById('die2');
const die3El = document.getElementById('die3');
const totalEl = document.getElementById('totalScore');
const highLowEl = document.getElementById('highLow');

const diceEls = [die1El, die2El, die3El];

/* ---- helper: flash random numbers while rolling ---- */
let shuffleInterval = null;
function startShuffle() {
    shuffleInterval = setInterval(() => {
        diceEls.forEach(d => {
            d.innerText = Math.ceil(Math.random() * 6);
        });
    }, 80);
}
function stopShuffle() {
    clearInterval(shuffleInterval);
    shuffleInterval = null;
}

/* ---- helper: add then remove a CSS class ---- */
function pulse(el, cls, duration = 600) {
    el.classList.add(cls);
    setTimeout(() => el.classList.remove(cls), duration);
}

/* ---- main roll handler ---- */
rollBtn.addEventListener('click', async () => {
    try {
        // Lock button & start animation
        rollBtn.innerText = '';
        rollBtn.innerHTML = '<span class="btn-icon">🎲</span> กำลังเขย่า...';
        rollBtn.disabled = true;

        // Add rolling class to all dice
        diceEls.forEach(d => {
            d.classList.add('rolling');
            d.classList.remove('result-show');
        });

        // Start random-number shuffle effect
        startShuffle();

        // Fetch result from API
        const response = await fetch('/api/roll');
        const data = await response.json();

        // Wait a beat for drama, then reveal
        await new Promise(r => setTimeout(r, 700));

        stopShuffle();

        // Reveal dice one by one with stagger
        diceEls.forEach((d, i) => {
            setTimeout(() => {
                d.classList.remove('rolling');
                d.innerText = data.dice[i];
                d.classList.add('result-show');
            }, i * 180);
        });

        // Wait for last die, then show result
        setTimeout(() => {
            totalEl.innerText = data.total;
            highLowEl.innerText = `ผลออก: ${data.result}`;

            // Colour the result text
            highLowEl.className = '';
            const label = data.result.toString().toLowerCase();
            if (label.includes('สูง') || label.includes('high')) highLowEl.classList.add('high');
            else if (label.includes('ต่ำ') || label.includes('low')) highLowEl.classList.add('low');

            resultBox.classList.remove('hidden');

            // Reset button
            rollBtn.innerHTML = '<span class="btn-icon">🎲</span> เขย่าลูกเต๋า!';
            rollBtn.disabled = false;
        }, diceEls.length * 180 + 200);

    } catch (error) {
        console.error('เกิดข้อผิดพลาด:', error);
        stopShuffle();
        diceEls.forEach(d => d.classList.remove('rolling'));
        rollBtn.innerHTML = '<span class="btn-icon">⚠️</span> เกิดข้อผิดพลาด ลองใหม่';
        rollBtn.disabled = false;
    }
});
