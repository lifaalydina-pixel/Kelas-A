// Event Listener ini menunggu hingga seluruh halaman HTML selesai dimuat sebelum menjalankan script di dalamnya.
document.addEventListener('DOMContentLoaded', function() {
    
    // Mengambil elemen HTML berdasarkan ID atau Class agar bisa dimanipulasi oleh JavaScript (Layar, Gambar, Tombol).
    const display = document.getElementById('display');
    const statusImage = document.getElementById('statusImage');
    const buttons = document.querySelectorAll('.btn-calc');

    // --- BAGIAN INI DISESUAIKAN DENGAN TEMA MINT & PINK ---
    // Mendefinisikan variabel URL gambar untuk kondisi Normal, Sukses, dan Error.
    // imgNormal: Hijau Mint (sesuai tema awal)
    const imgNormal = 'https://placehold.co/400x100/d1fae5/065f46?text=Halo+Alifa';
    // imgSuccess: Hijau Emerald Cerah (saat hasil keluar)
    const imgSuccess = 'https://placehold.co/400x100/34d399/FFFFFF?text=Benar!';
    // imgError: Pink Kemerahan (saat rumus salah)
    const imgError = 'https://placehold.co/400x100/f43f5e/FFFFFF?text=Error!';

    /**
      Fungsi untuk mengubah gambar header berdasarkan status kalkulator (sukses, error, atau normal).
     */
    function changeImage(state) {
        if (state === 'success') {
            statusImage.src = imgSuccess;
            statusImage.alt = "Perhitungan Sukses";
        } else if (state === 'error') {
            statusImage.src = imgError;
            statusImage.alt = "Error Perhitungan";
        } else {
            // Mengembalikan gambar ke kondisi awal (default) jika statusnya bukan sukses atau error.
            statusImage.src = imgNormal;
            statusImage.alt = "Status Kalkulator";
        }
    }

    /**
      Fungsi untuk membersihkan layar display menjadi kosong dan mereset gambar ke normal.
     */
    function clearDisplay() {
        display.value = '';
        changeImage('normal'); // Memanggil function untuk merubah gambar kembali ke awal
    }

    /**
      Fungsi untuk menghapus satu karakter terakhir dari angka yang ada di layar (fitur Backspace/DEL).
     */
    function deleteLastChar() {
        display.value = display.value.slice(0, -1);
    }

    /**
      Fungsi untuk menambahkan angka atau operator yang diklik user ke dalam layar display.
     */
    function appendToDisplay(value) {
        display.value += value;
    }

    /**
      Fungsi utama untuk melakukan perhitungan matematika dari input yang ada di display.
     */
    function calculateResult() {
        // Mengecek jika display kosong, maka tampilkan error dan pesan 'Kosong!'.
        if (display.value === '') {
            changeImage('error');
            display.value = 'Kosong!';
            // Mengatur waktu tunggu selama 1.5 detik sebelum layar dibersihkan otomatis.
            setTimeout(clearDisplay, 1500);
            return;
        }

        try {
            // Menggunakan fungsi eval() untuk menghitung ekspresi matematika (string) yang ada di display.
            // Contoh: string "2+2" diubah menjadi angka 4.
            let result = eval(display.value
                .replace(/%/g, '/100') // Mengubah simbol persen (%) menjadi pembagian 100 agar bisa dihitung komputer.
            ); 
            
            // Mengecek apakah hasil perhitungan adalah angka yang valid (terbatas/finite).
            if (isFinite(result)) {
                display.value = result;
                changeImage('success'); // Mengubah gambar menjadi hijau/sukses karena perhitungan berhasil.
            } else {
                throw new Error("Hasil tidak valid");
            }

        } catch (error) {
            console.error("Error kalkulasi:", error);
            display.value = 'Error';
            changeImage('error'); // Mengubah gambar menjadi merah/error jika terjadi kesalahan rumus.
            setTimeout(clearDisplay, 1500);
        }
    }


    // Melakukan perulangan (loop) pada setiap tombol untuk memberikan event 'click'.
    buttons.forEach(button => {
        button.addEventListener('click', () => {
            const value = button.getAttribute('data-value');

            // Menggunakan Switch Case untuk menentukan aksi berdasarkan tombol apa yang ditekan.
            switch(value) {
                case 'C':
                    // Jika tombol 'C' ditekan, panggil fungsi clearDisplay untuk hapus semua.
                    clearDisplay();
                    break;
                case 'DEL':
                    // Jika tombol 'DEL' ditekan, panggil fungsi deleteLastChar untuk hapus satu karakter.
                    deleteLastChar();
                    break;
                case '=':
                    // Jika tombol '=' ditekan, panggil fungsi calculateResult untuk menghitung hasil.
                    calculateResult();
                    break;
                default:
                    // Jika user menekan angka saat status sedang Error/Sukses, layar dibersihkan dulu baru input angka.
                    if (statusImage.src === imgSuccess || statusImage.src === imgError) {
                        clearDisplay();
                    }
                    appendToDisplay(value);
                    break;
            }
        });
    });

    // Menambahkan event listener agar kalkulator bisa digunakan dengan keyboard laptop/komputer.
    document.addEventListener('keydown', (e) => {
        const key = e.key;

        // Mengecek input keyboard angka 0-9 dan simbol matematika
        if (key >= '0' && key <= '9' || key === '.' || key === '+' || key === '-' || key === '*' || key === '/' || key === '%') {
            if (statusImage.src === imgSuccess || statusImage.src === imgError) {
                clearDisplay();
            }
            appendToDisplay(key);
            e.preventDefault(); // Mencegah aksi default browser
        } else if (key === 'Enter' || key === '=') {
            calculateResult();
            e.preventDefault();
        } else if (key === 'Backspace') {
            deleteLastChar();
            e.preventDefault();
        } else if (key === 'Escape' || key.toLowerCase() === 'c') {
            clearDisplay();
            e.preventDefault();
        }
    });

});