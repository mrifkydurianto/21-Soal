// Nama Soal : Perhitungan Pajak dan Fee Makanan
// Tanggal Pembuatan : 18 Juni 2026
// Nama Pembuat-Kelas : Muhamad Rifky Durianto - X PPLG 3

let harga = Number(prompt("Masukkan harga makanan:"));

let pajak = harga * 0.10;
let fee = harga * 0.05;

let totalBayar = harga + pajak + fee;

console.log("Harga makanan : " + harga);
console.log("Pajak : " + pajak);
console.log("Fee : " + fee);
console.log("Harga bayar : " + totalBayar);

document.write("Harga makanan : " + harga + "<br>");
document.write("Pajak : " + pajak + "<br>");
document.write("Fee : " + fee + "<br>");
document.write("Harga bayar : " + totalBayar);