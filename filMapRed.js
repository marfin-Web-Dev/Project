const angka = [-1, 8, ,9 ,1 ,4 ,-5 ,-4 ,3 ,2 ,9]

//Mencari angka yang lebih besar >=3

// Metode looping menggunakan for untuk mencari angka yang lebih besar >= 3
// let arr =[]
// for(let i = 0; i < angka.length;i++){
//     if(angka[i] >= 3){
//         arr.push(angka[i])
        
//     }
// }console.log(arr)
// Metode menggunakan .filter untuk mencari angka yang lebih besar >= 3
// let lebihBesar = angka.filter(function(n){
//     return n >=3
// })
// Metode diubah menjadi arrow function
// let lebihBesar = angka.filter(n =>  n >=3)
// console.log(lebihBesar)
// metode menggunakan .map untuk mengkalikan setiap angka dengan 2
// let newAngka = angka.map(n => n * 2 )
// console.log(newAngka)

// Metode menggunakan .reduce untuk menjumlakan setiap angka dalam array menjadi 1
// let newAngka = angka.reduce((angkahasil,angkaJumlah) => angkahasil + angkaJumlah)
// console.log(newAngka)

// Method chaining
//cari angka > 5
//kalikan 3
//jumlahkan
// Cara pertama
// let newAngka = angka.filter(n => n > 5)
// let angkaKali = newAngka.map(n => n * 3)
// let jumlah = angkaKali.reduce((jumlah,hasil) => jumlah + hasil)

// let hasil = jumlah
// console.log(hasil)
// Cara Kedua
// const hasil = angka.filter(n => n > 5).map(n => n * 3).reduce((jumlah, hasil) => jumlah + hasil)
// console.log(hasil)




// SOAL

// ambil semua elemen video
const videos = Array.from(document.querySelectorAll('[data-duration]'))

// pilih hanya yang memiliki 'JAVASCRIPT LANJUAN'
let lanjutan = videos.filter(video => video.textContent.includes('JAVASCRIPT LANJUTAN'))

// ambil durasi masing masing video
.map(item => item.dataset.duration)
// ubah durasi menjadi int, ubah menit menjadi detik
.map(waktu => {
const parts = waktu.split(':').map(part => parseInt(part));
return (parts[0] * 60) + parts[1];
})
// jumlahkan semua detik
.reduce((acc,val) => acc + val);

// ubah formatnya jadi jam menit detik
const jam = Math.floor(lanjutan / 3600)
lanjutan = lanjutan - jam * 3600
const menit = Math.floor(lanjutan/60)
const detik = lanjutan - menit * 60

// simpan di dom
const pDurasi = document.querySelector('.total-durasi')
pDurasi.textContent = `${jam} jam, ${menit} menit, ${detik} detik`
const jmlVideo = videos.filter(video => video.textContent.includes('JAVASCRIPT LANJUTAN')).length
const pJmlhVideo = document.querySelector('.jumlah-video')
pJmlhVideo.textContent = `${jmlVideo} Total Video`
console.log(pDurasi)