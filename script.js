// --- AMBIL ELEMEN DOM ---
const wheel = document.getElementById("wheel");
const btnSpin = document.getElementById("btn-spin");
const winnerText = document.getElementById("winner-text");

// Daftar opsi pilihan sesuai urutan segmen roda (searah jarum jam dari atas)
const options = ["RPL 1", "Animasi", "Multimedia", "TKJ 2", "TKJ 1", "RPL 2"];

let currentRotation = 0;
let isSpinning = false;

// --- FUNGSI PUTAR RODA ---
function spinWheel() {
    if (isSpinning) return;
    isSpinning = true;
    btnSpin.disabled = true;
    winnerText.textContent = "Sedang berputar... 🎡";

    // Tentukan putaran acak (minimal 5 putaran penuh + sudut acak)
    const randomExtraDegrees = Math.floor(Math.random() * 360);
    const totalSpinDegrees = 1800 + randomExtraDegrees; // 1800 deg = 5 putaran

    currentRotation += totalSpinDegrees;
    wheel.style.transform = `rotate(${currentRotation}deg)`;

    // Setelah animasi putar selesai (4 detik sesuai transisi CSS)
    setTimeout(() => {
        isSpinning = false;
        btnSpin.disabled = false;

        // Hitung sudut akhir untuk menentukan segmen mana yang berada di atas
        const normalizedDegree = (360 - (currentRotation % 360)) % 360;
        const sliceAngle = 360 / options.length;
        const winningIndex = Math.floor(normalizedDegree / sliceAngle);

        const chosenWinner = options[winningIndex];
        winnerText.textContent = `🎉 Pemenang: ${chosenWinner}!`;
    }, 4000);
}

// --- EVENT LISTENERS ---
btnSpin.addEventListener("click", spinWheel);
