let dataMahasiswa = [];
async function ambilData() {
    const status = document.getElementById("status");
    status.textContent = "Sedang mengambil data...";
    try {
        const response = await fetch("mahasiswa.json");
        if (!response.ok) {
            throw new Error("HTTP Error: " + response.status);
        } else {
            console.log("ok");
        }
        dataMahasiswa = await response.json();
        cariMahasiswa();
    } catch (error) {
        status.textContent = "Gagal mengambil data JSON";
        document.getElementById("tabelMahasiswa").innerHTML = "";
        console.error("Error:", error);
    }
}
function tampilkanData(data) {
    const tabel = document.getElementById("tabelMahasiswa");
    tabel.innerHTML = "";   
    data.forEach((mahasiswa, index) => {
        const baris = tabel.insertRow();
        [
            index + 1,
            mahasiswa.nim,
            mahasiswa.nama,
            mahasiswa.jurusan,
            mahasiswa.semester,
        ].forEach(nilai => {
            const kolom = baris.insertCell();
            kolom.textContent = nilai;
        });
    });
    document.getElementById("status").textContent = 
        data.length === 0
            ? "Data mahasiswa tidak ditemukan."
            : "Jumlah mahasiswa: " + data.length;
}
function cariMahasiswa() {
    const keyword = document.getElementById("cari").value.toLowerCase();
    const jurusan = document.getElementById("jurusan").value;
    const hasil = dataMahasiswa.filter(mahasiswa => {
        const cocokNama = mahasiswa.nama
            .toLocaleLowerCase()
            .includes(keyword);
        const cocokJurusan = 
            jurusan === "" || mahasiswa.jurusan === jurusan;
            return cocokNama && cocokJurusan;
    });

    tampilkanData(hasil);
}