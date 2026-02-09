const pianoKeys = document.querySelectorAll('.piano-keys .key');
const volumeSlider = document.querySelector('.volume-slider input');
const keysCheck = document.querySelector('.keys-check input');

const mappedKeys = [...pianoKeys].map(key => key.dataset.key);

function playTune(key) {
    if (!mappedKeys.includes(key)) return;

    const audio = new Audio(`src/tunes/${key}.wav`);
    audio.volume = volumeSlider.value;
    audio.play();

    const activeKey = document.querySelector(`[data-key="${key}"]`);
    if (!activeKey) return;

    activeKey.classList.add('active');
    setTimeout(() => activeKey.classList.remove('active'), 150);
}

pianoKeys.forEach(key => {
    key.addEventListener('click', () => playTune(key.dataset.key));
});

document.addEventListener('keydown', e => playTune(e.key));

volumeSlider.addEventListener('input', e => {
    volumeSlider.value = e.target.value;
});

keysCheck.addEventListener('click', () => {
    pianoKeys.forEach(key => key.classList.toggle('hide'));
});

const themeToggle = document.getElementById("themeToggle");

// carregar tema salvo
const savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark") {
    document.body.classList.add("dark");
    themeToggle.textContent = "☀️";
}

// alternar tema
themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    const isDark = document.body.classList.contains("dark");
    themeToggle.textContent = isDark ? "☀️" : "🌙";

    localStorage.setItem("theme", isDark ? "dark" : "light");
});
