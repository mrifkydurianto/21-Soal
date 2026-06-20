// Nama Soal : Percabangan
// Tanggal Pembuatan : 18 Juni 2026
// Nama Pembuat-Kelas : Muhamad Rifky Durianto - X PPLG 3

let harga = Number(prompt("Masukkan total harga barang:"));

let diskon = 0;
let totalBayar = harga;

if (harga >= 200000) {
    diskon = harga * 0.075;
    totalBayar = harga - diskon;
}

console.log("Diskon : " + diskon);
console.log("Total yang harus dibayar : " + totalBayar);