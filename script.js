// Data Siswa (Kamu bisa tambah, edit, atau hapus data di sini)
const dataKelulusan = {
    "0012345678": {
        nama: "Rendy Bareto Putra",
        kelas: "IX B",
        status: "LULUS",
        nilai: { mat: 88, ind: 90, ing: 85 }
    },
    "0087654321": {
        nama: "Septian",
        kelas: "IX B",
        status: "LULUS",
        nilai: { mat: 92, ind: 95, ing: 89 }
    },
    "0011223344": {
        nama: "Mohammad Zandi Dwi Prasetya",
        kelas: "IX B",
        status: "LULUS",
        nilai: { mat: 45, ind: 50, ing: 55 }
    }
};

function cekKelulusan() {
    const inputNisn = document.getElementById("nisnInput").value.trim();
    const resultSection = document.getElementById("resultSection");
    
    // Validasi jika input kosong
    if (inputNisn === "") {
        alert("Silakan masukkan NISN terlebih dahulu!");
        return;
    }

    // Cek apakah NISN ada di dalam database buatan kita
    if (dataKelulusan[inputNisn]) {
        const siswa = dataKelulusan[inputNisn];

        // Tampilkan Section Hasil
        resultSection.classList.remove("hidden");

        // Isi Biodata
        document.getElementById("resNama").innerText = siswa.nama;
        document.getElementById("resNisn").innerText = inputNisn;
        document.getElementById("resKelas").innerText = siswa.kelas;

        // Isi Nilai
        document.getElementById("nMat").innerText = siswa.nilai.mat;
        document.getElementById("nInd").innerText = siswa.nilai.ind;
        document.getElementById("nIng").innerText = siswa.nilai.ing;

        // Atur Badge Status
        const badge = document.getElementById("statusBadge");
        badge.innerText = siswa.status;
        
        if (siswa.status === "LULUS") {
            badge.className = "badge lulus";
        } else {
            badge.className = "badge tidak-lulus";
        }
        
        // Auto scroll ke bawah agar hasil langsung kelihatan di HP
        resultSection.scrollIntoView({ behavior: 'smooth' });

    } else {
        // Jika NISN tidak ditemukan
        resultSection.classList.add("hidden");
        alert("Data tidak ditemukan! Periksa kembali NISN yang Anda masukkan.");
    }
}
