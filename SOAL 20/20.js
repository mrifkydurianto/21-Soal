// Nama Soal : Percabangan
// Tanggal Pembuatan : 18 Juni 2026
// Nama Pembuat-Kelas : Muhamad Rifky Durianto - X PPLG 3

let huruf = prompt("Masukkan huruf A-Z:");

huruf = huruf.toUpperCase();

if (huruf >= "A" && huruf <= "Z") {
    if (
        huruf === "A" ||
        huruf === "I" ||
        huruf === "U" ||
        huruf === "E" ||
        huruf === "O"
    ) {
        console.log("Huruf vokal");
    } else {
        console.log("Huruf konsonan");
    }
} else {
    console.log("Bukan berupa huruf");
}