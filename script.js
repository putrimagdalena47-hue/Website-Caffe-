// Fungsi Buka Tutup Modal
function bukaForm() {
    document.getElementById('popup').style.display = 'flex';
}

function tutupForm() {
    document.getElementById('popup').style.display = 'none';
}

// Fitur Kalkulator Biaya
function hitungBiaya() {
    const inputBiaya = document.getElementById('biaya').value;
    const inputSmt = document.getElementById('smt').value;
    const boxHasil = document.getElementById('totalBox');
    const textRupiah = document.getElementById('totalRp');

    // Cek apakah kedua kolom sudah diisi
    if (inputBiaya !== "" && inputSmt !== "") {
        const total = parseFloat(inputBiaya) * parseFloat(inputSmt);
        
        // Format angka ke format Rupiah (contoh: 24.000.000)
        const formatRupiah = new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0
        }).format(total);
        
        textRupiah.innerHTML = formatRupiah;
        boxHasil.style.display = 'block'; // Tampilkan kotak hasil yang warna hijau
    } else {
        boxHasil.style.display = 'none'; // Sembunyikan kalau kolom dikosongkan
    }
}

// Menangani Submit Form Biar Halaman Nggak Refresh
document.getElementById('formDaftar').addEventListener('submit', function(event) {
    event.preventDefault(); // Stop bawaan form submit
    alert('Mantap! Formulir berhasil dikirim.');
    tutupForm();
    this.reset(); // Kosongkan form setelah di-submit
});