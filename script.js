// Inisialisasi AOS (Animate On Scroll) Library
document.addEventListener('DOMContentLoaded', function() {
    AOS.init({
        duration: 1000, // Durasi animasi dalam milidetik
        once: true,     // Animasi hanya berjalan sekali
        offset: 100,    // Jarak trigger animasi dari bawah layar
    });
});