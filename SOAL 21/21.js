// Nama Soal : Percabangan
// Tanggal Pembuatan : 18 Juni 2026
// Nama Pembuat-Kelas : Muhamad Rifky Durianto - X PPLG 3

let namaSiswa = prompt("Masukkan nama siswa:");
let nilai = Number(prompt("Masukkan nilai siswa (0-100):"));

let grade;

if (nilai >= 90 && nilai <= 100) {
    grade = "A";
} else if (nilai >= 80 && nilai < 90) {
    grade = "B";
} else if (nilai >= 70 && nilai < 80) {
    grade = "C";
} else if (nilai >= 60 && nilai < 70) {
    grade = "D";
} else if (nilai < 60 && nilai >= 0) {
    grade = "E";
} else {
    grade = "Nilai tidak valid";
}

console.log("Nama Siswa : " + namaSiswa);
console.log("Nilai : " + nilai);
console.log("Grade : " + grade);