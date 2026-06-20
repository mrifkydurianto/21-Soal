// Nama Soal : Percabangan
// Tanggal Pembuatan : 18 Juni 2026
// Nama Pembuat-Kelas : Muhamad Rifky Durianto - X PPLG 3

let juara = Number(prompt("Masukkan juara (1/2/3):"));

if (juara === 1) {
    console.log("Selamat Anda Juara Utama");
} else if (juara === 2) {
    console.log("Selamat Anda Runner Up");
} else if (juara === 3) {
    console.log("Selamat Anda Juara Ketiga");
} else {
    console.log("Inputan Anda Salah!");
}