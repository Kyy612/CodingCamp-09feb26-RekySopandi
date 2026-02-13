welcomeMessage();

// Welcome Message Function
function welcomeMessage() {
    // Show Popup
    let name = prompt("Selamat Datang Di Website Kami ! Bisa Di Isi Nama Anda?");

    // validate input
    if (name == null || name.trim() === "") {
        // If user cancels or enters an empty name, use "Guest" as default
        name = "Guys";
    }

    // Display Welcome Message
    document.getElementById('welcome-speech').innerHTML = `Hii ${name}......`;
    // document.getElementById('welcome-speech').innerHTML = `Hello, ${name}! Welcome to Yama Company.`;
}

// 1. Menampilkan Waktu Sekarang
function updateTime() {
    const now = new Date();
    // Mengambil elemen dengan id 'currentTime' dan mengubah teksnya
    const timeElement = document.getElementById('currentTime');
    if (timeElement) {
        timeElement.innerText = now.toString();
    }
}

// Menjalankan fungsi waktu saat halaman dimuat
updateTime();

// 2. Logika Submit Form
const form = document.getElementById('messageForm');

// Cek apakah elemen form ada sebelum menambahkan event listener
if (form) {
    form.addEventListener('submit', function(event) {
        // Mencegah halaman refresh/reload saat submit
        event.preventDefault();

        // Mengambil nilai dari input (Kolom Kiri)
        const nama = document.getElementById('nama').value;
        const email = document.getElementById('email').value;
        const tanggal = document.getElementById('tanggal').value;
        const pesan = document.getElementById('pesan').value;
        
        // Mengambil nilai Radio Button (Jenis Kelamin)
        const jkElement = document.querySelector('input[name="jk"]:checked');
        const jk = jkElement ? jkElement.value : '-';

        // Menampilkan nilai ke elemen HTML (Kolom Kanan)
        document.getElementById('outNama').innerText = nama;
        document.getElementById('outEmail').innerText = email;
        document.getElementById('outTanggal').innerText = tanggal;
        document.getElementById('outJk').innerText = jk;
        document.getElementById('outPesan').innerText = pesan;
        
        // Opsional: Mengosongkan form setelah submit
        // form.reset();
    });
}