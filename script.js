const firebaseConfig = {
  apiKey: "AIzaSyAutTzql8QydtEq55pA1biLN0JakOR1VIc",
  authDomain: "conveyorv12.firebaseapp.com",
  databaseURL: "https://conveyorv12-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "conveyorv12",
  storageBucket: "conveyorv12.firebasestorage.app",
  messagingSenderId: "112848392734",
  appId: "1:112848392734:web:6153fd5acd105dc346140f"
};

firebase.initializeApp(firebaseConfig);
const db = firebase.database();

// Variabel Akumulasi (Lokal di Browser)
let counts = { merah: 0, kuning: 0, biru: 0 };
let lastStatus = { merah: 0, kuning: 0, biru: 0 };

db.ref('deteksi_warna').on('value', (snapshot) => {
    const data = snapshot.val();
    if (data) {
        // 1. Update Teks Status 0/1
        document.getElementById('val-merah').innerText = data.merah;
        document.getElementById('val-kuning').innerText = data.kuning;
        document.getElementById('val-biru').innerText = data.biru;

        // 2. Logika Hitung (Hanya tambah jika status berubah dari 0 ke 1)
        if (data.merah == 1 && lastStatus.merah == 0) counts.merah++;
        if (data.kuning == 1 && lastStatus.kuning == 0) counts.kuning++;
        if (data.biru == 1 && lastStatus.biru == 0) counts.biru++;

        // 3. Update Tampilan Angka Total
        document.getElementById('count-merah').innerText = counts.merah;
        document.getElementById('count-kuning').innerText = counts.kuning;
        document.getElementById('count-biru').innerText = counts.biru;

        // 4. Update Efek Visual Glow
        updateStyle('box-merah', 'active-merah', data.merah);
        updateStyle('box-kuning', 'active-kuning', data.kuning);
        updateStyle('box-biru', 'active-biru', data.biru);

        // Simpan status saat ini untuk pengecekan berikutnya
        lastStatus = { ...data };
        document.getElementById('last-update').innerText = "Update: " + new Date().toLocaleTimeString();
    }
});

function updateStyle(id, className, value) {
    const el = document.getElementById(id);
    if (value == 1) el.classList.add(className);
    else el.classList.remove(className);
}

// Tombol Reset Hitungan Lokal
document.getElementById('reset-counter').addEventListener('click', () => {
    counts = { merah: 0, kuning: 0, biru: 0 };
    document.getElementById('count-merah').innerText = "0";
    document.getElementById('count-kuning').innerText = "0";
    document.getElementById('count-biru').innerText = "0";
});