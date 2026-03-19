const password = document.getElementById('password');
const bar = document.getElementById('bar');
const statusText = document.getElementById('statusText');
const toggleBtn = document.getElementById('toggleBtn');

// Password Hide/Show function
toggleBtn.addEventListener('click', () => {
    if (password.type === "password") {
        password.type = "text";
        toggleBtn.innerText = "Hide";
    } else {
        password.type = "password";
        toggleBtn.innerText = "Show";
    }
});

// Strength Checker logic
password.addEventListener('input', () => {
    const val = password.value;
    let score = 0;

    if (val.length >= 8) score++;
    if (/[0-9]/.test(val)) score++;
    if (/[^A-Za-z0-9]/.test(val)) score++;

    bar.className = ""; // Reset color

    if (val.length === 0) {
        statusText.innerHTML = "Status: <b>Khali</b>";
        bar.style.width = "0%";
    } else if (score === 1) {
        statusText.innerHTML = "Status: <b style='color:red'>Kamzor (Weak)</b>";
        bar.classList.add('weak');
    } else if (score === 2) {
        statusText.innerHTML = "Status: <b style='color:orange'>Theek hai (Medium)</b>";
        bar.classList.add('medium');
    } else if (score === 3) {
        statusText.innerHTML = "Status: <b style='color:green'>Zabardast! (Strong)</b>";
        bar.classList.add('strong');
    }
});