// Nama Soal : Percabangan
// Tanggal Pembuatan : 18 Juni 2026
// Nama Pembuat-Kelas : Muhamad Rifky Durianto - X PPLG 3

let x = Number(prompt("Masukkan nilai x:"));
let y = Number(prompt("Masukkan nilai y:"));
let z = Number(prompt("Masukkan nilai z:"));

let terbesar = x;
let terkecil = x;

if (y > terbesar) {
    terbesar = y;
}

if (z > terbesar) {
    terbesar = z;
}

if (y < terkecil) {
    terkecil = y;
}

if (z < terkecil) {
    terkecil = z;
}

console.log("Nilai terbesar : " + terbesar);
console.log("Nilai terkecil : " + terkecil);