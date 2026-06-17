const tombolPilih = document.querySelectorAll('.btn-pilih-paket');
const dropdownPaket = document.getElementById('pilihanPaket');

tombolPilih.forEach(tombol => {
    tombol.addEventListener('click', function() {
        const paketDipilih = this.getAttribute('data-paket');
        
        dropdownPaket.value = paketDipilih;
        const originalClass = this.className;
        this.textContent = "Dipilih!";
        this.className = "btn btn-success mt-auto btn-pilih-paket"; 
        setTimeout(() => {
            this.textContent = "Pilih Paket";
            this.className = originalClass; 
        }, 5000);
        
        document.getElementById('kontak').scrollIntoView({ behavior: 'smooth' });
    });
});

const form = document.getElementById('formPendaftaran');

form.addEventListener('submit', function(event) {
    event.preventDefault();
    const nama = document.getElementById('nama');
    const email = document.getElementById('email');
    const hp = document.getElementById('hp');
    const paket = document.getElementById('pilihanPaket');
    const errNama = document.getElementById('errorNama');
    const errEmail = document.getElementById('errorEmail');
    const errHp = document.getElementById('errorHp');
    const errPaket = document.getElementById('errorPaket');
    let isValid = true;

    errNama.classList.add('d-none');
    errEmail.classList.add('d-none');
    errHp.classList.add('d-none');
    errPaket.classList.add('d-none');

    if (nama.value.trim() === '') {
        errNama.classList.remove('d-none');
        isValid = false;
    }

    if (email.value.trim() === '' || !email.value.includes('@')) {
        errEmail.classList.remove('d-none');
        isValid = false;
    }

    if (hp.value.trim() === '' || !hp.value.includes('08')) {
        errHp.classList.remove('d-none');
        isValid = false;
    }

    if (paket.value === '') {
        errPaket.classList.remove('d-none');
        isValid = false;
    }

    if (isValid) {
        const alertBox = document.getElementById('alertMessage');
        alertBox.classList.remove('d-none');
        alertBox.innerHTML = `<strong>Terima Kasih Telah Menggunakan Layanan Kami!</strong> Agen kami akan segera menghubungi <b>${nama.value} secara rahasia</b> Dengan paket yang dipilih <b>${paket.value}</b>.`;
        form.reset();

        setTimeout(() => {
            alertBox.classList.add('d-none');
        }, 20000);
    }
});