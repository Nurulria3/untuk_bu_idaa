
// Mengganti foto utama ibu
function foto(event) {
    const file = event.target.files[0];

    if (file) {
        document.getElementById("fotoUtama").src =
            URL.createObjectURL(file);
    }
}

// Menambahkan foto kenangan
function galeri(event) {
    const area = document.getElementById("galeri");

    Array.from(event.target.files).forEach(file => {
        const img = document.createElement("img");

        img.src = URL.createObjectURL(file);
        img.alt = "Kenangan bersama Ibu";

        area.appendChild(img);
    });
}

// Membuka surat kejutan
function kejutan() {
    const pesan = document.getElementById("pesan");

    pesan.style.display =
        pesan.style.display === "block" ? "none" : "block";

    if (pesan.style.display === "block") {
        // Membuat animasi hati dan bunga
        for (let i = 0; i < 30; i++) {
            const hati = document.createElement("div");

            hati.className = "heart";

            hati.textContent = [
                "💗", "💕", "🌸", "💖", "✨"
            ][Math.floor(Math.random() * 5)];

            hati.style.left = Math.random() * 100 + "vw";

            hati.style.animationDuration =
                (3 + Math.random() * 4) + "s";

            document.body.appendChild(hati);

            setTimeout(() => {
                hati.remove();
            }, 7000);
        }
    }
}
