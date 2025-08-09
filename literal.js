// let nilai = 75;

// const hours = xmas95.getHours();

// const nama = "Rfin";
// const umur = 21;

// function highlight(strings, ...values) {
//     return strings.reduce((acc, cur, i) => {
//         `${acc}${cur}<span>${values[i] || ''}</span>`, ''
//     })
//  }

// const hasil = highlight`Halo, saya ${nama} dan saya ${umur} tahun.`;
// console.log(hasil);

// const nama = 'Rfin';
// const umur = 21;

// function highlight(strings, ...values) {
//   return strings.reduce((acc, cur, i) => {
//     const val = values[i] !== undefined ? `<span>${values[i]}</span>` : '';
//     return acc + cur + val;
//   }, '');
// }

// const output = highlight`Halo, nama saya ${nama} dan umur saya ${umur} Tahun`;
// console.log(output);
// Halo, saya <span>${nama}</span> dan saya <span>${umur}</span> tahun.

// Spread operator
// memecah iterables menjadi single element

// const mhs = ['arfin','rachel','jerome']
// console.log(...mhs[0])
// const dosen = ['arfan','raka','pindo']
// const orang = [...mhs, ...dosen]
// console.log(orang)
// Meng-copy array
// const mhs1 = [...mhs];
// console.log(mhs1)
// const liMhs = document.querySelectorAll('li')
// const mahasiswa = [];
// for(i = 0; i < liMhs.length; i++){
//     mahasiswa.push(liMhs[i].textContent)
// }
// console.log(mahasiswa)

// const nama = document.querySelector('.nama')
// const huruf = [...nama.textContent].map(h => `<span>${h}</span>`).join('')
// console.log(huruf)
// nama.innerHTML = huruf;

// function jumlah (...angka){
//     return angka.reduce((m,n) => m +n)
// }
// console.log(jumlah(1,2,3,4,5))

// const kelompok1 = ['arfin','rachel','jerome','raka','zidan']
// const [ketua,wakil,...anggota] = kelompok1
// console.log(kelompok1)
// console.log(ketua)
// console.log(wakil)
// console.log(anggota)

// console.log("1. Masak air");
// setTimeout(() => {
//   console.log("2. Air sudah mendidih (3 detik)");
// }, 3000);
// console.log("3. Siapkan mangkok");

// function masakAir() {
//   return new Promise((resolve) => {
//     console.log("1. Masak air dimulai...");
//     setTimeout(() => {
//       resolve("2. Air sudah mendidih!");
//     }, 3000);
//   });
// }

// masakAir().then((hasil) => {
//   console.log(hasil);
//   console.log("3. Masukkan mie ke dalam air.");
// });

// function tunggu(ms) {
//   return new Promise((resolve) => {
//     setTimeout(() => {
//       resolve();
//     }, ms);
//   });
// }

// async function masakAir() {
//   try {
//     console.log('1. Masak air dimulai...');

//     await tunggu(3000); // ⏳ tunggu 3 detik

//     console.log('2. Air sudah mendidih');
//     console.log('3. Masukkan mie ke dalam air');

//   } catch (error) {
//     console.error('Gagal:', error);
//   }
// }

// masakAir();

// /**
//  * @param {number[]} nums
//  * @param {number} target
//  * @return {number[]}
//  */
// var twoSum = function(nums, target) {

// };

// let twoSum = function(nums,target) {
//     for(let i = 0; i < j;i++){

//     }
// }

// twoSum()

// function cekKategoriUmur(umur) {
//   if (umur < 13) {
//     return "Anak-Anak";
//   } else if (umur <= 19) {
//     return "Remaja";
//   } else if (umur <= 59) {
//     return "Dewasa";
//   } else {
//     return "Lansia";
//   }
// }

// cekKategoriUmur(59);

// const daftarUmur = [10, 15, 22, 17, 65, 13, 18, 30];
// const Remaja = daftarUmur.filter((umur) => cekKategoriUmur(umur) === "Remaja");

// console.log(Remaja);

// function jumlahGanjil(n) {
//   let total = 0;
//   for (let i = 1; i <= n; i++) {
//     if (i % 2 === 1) {
//       total += i;
//     }
//   }
//   return total;
// }
// console.log(jumlahGanjil(5));

// function jumlahKelipatanTiga(n) {
//   let total = 0;
//   for (let i = 1; i <= n; i++) {
//     if (i % 3 === 0) {
//       total += i;
//     }
//   }
//   return total;
// }

// console.log(jumlahKelipatanTiga(10));
// function jumlahKelipatanEmpatTapiBukanDelapan(n) {
//   let total = 0;
//   for (let i = 1; i <= n; i++) {
//     if (i % 4 === 0 && !(i % 8 === 0)) {
//       total += i;
//     }
//   }
//   return total;
// }

// console.log(jumlahKelipatanEmpatTapiBukanDelapan(20));
// function jumlahBilanganPrima(n) {
//   let total = 0;

//   for (let i = 2; i <= n; i++) {
//     let isPrima = true;
//     for (let j = 2; j < i; j++) {
//       if (i % j === 0) {
//         isPrima = false;
//         break;
//       }
//     }
//     if (isPrima) {
//       total += i;
//       console.log(i);
//     }
//   }
//   return total;
// }

// console.log(jumlahBilanganPrima(10));

// const users = [
//   { nama: "Adit", aktif: true, umur: 17 },
//   { nama: "Bella", aktif: false, umur: 21 },
//   { nama: "Cika", aktif: true, umur: 20 },
//   { nama: "Dino", aktif: true, umur: 15 },
//   { nama: "Eka", aktif: false, umur: 22 },
// ];

// function userActive() {
//   let active = [];
//   for (let i = 0; i < users.length; i++) {
//     if (users[i].aktif && users[i].umur > 18) {
//       active.push(users[i].nama);
//     }
//   }
//   return active;
// }

// console.log(userActive());

// const produk = [
//   { nama: "Kaos Polos", stok: 10, diskon: 5 },
//   { nama: "Hoodie Oversize", stok: 0, diskon: 20 },
//   { nama: "Celana Jeans", stok: 5, diskon: 15 },
//   { nama: "Jaket Kulit", stok: 3, diskon: 0 },
//   { nama: "Topi Trucker", stok: 7, diskon: 12 },
// ];

// function getProdukDiskonBagus(list) {
//   return list.filter((p) => p.stok > 0 && p.diskon > 10).map((p) => p.nama);
// }

// console.log(getProdukDiskonBagus(produk));

// function barang() {

//   for (let i = 0; i < produk.length; i++) {
//     let coba = produk.filter(
//       (an) => produk[i].stok > 0 && produk[i].diskon > 10
//     );
//   }
//   return coba;
// }
// console.log(barang());

// const angka = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// function genap() {
//   return angka.filter((a) => a % 2 === 0);
// }
// function kaliDua() {
//   return angka.map((item) => item * 2);
// }

// function Final() {
//   return angka.filter((sortir) => sortir % 2 === 1).map((kali) => kali * 10);
// }
// console.log(Final());

// const transaksi = [
//   { user: "Adit", status: "selesai", jumlahBarang: 3 },
//   { user: "Bella", status: "batal", jumlahBarang: 2 },
//   { user: "Cika", status: "selesai", jumlahBarang: 1 },
//   { user: "Dino", status: "selesai", jumlahBarang: 5 },
//   { user: ["Eka", "satria"], status: "pending", jumlahBarang: 4 },
// ];

// console.log(transaksi[4].user[1]);

// function Transaction() {
//   return transaksi
//     .filter(
//       (kondisi) => kondisi.status == "selesai" && kondisi.jumlahBarang > 2
//     )
//     .map((stat) => stat.user);
// }
// console.log(Transaction());

// Input: nums = [2,7,11,15], target = 9
// Output: [0,1]
// Explanation: Because nums[0] + nums[1] == 9, we return [0, 1].

// var isPowerOfTwo = function (n) {
//   // perulangan pangkat 2
//   // if (pangkat == n)
//   // break
//   // return hasil
// };
// console.log(isPowerOfTwo(3));
// // console.log(Math.log2(1));
// // console.log(Math.log2(2));
// console.log(Number.isInteger(Math.log2(2)), Math.log2(2));
// console.log(Number.isInteger(Math.log2(3)), Math.log2(3));
// console.log(Number.isInteger(Math.log2(4)), Math.log2(4));
// console.log(Number.isInteger(Math.log2(5)), Math.log2(5));

// function isPowerOfTwo(n) {
//   return n > 0 && (n & (n - 1)) === 0;
// }

// console.log(isPowerOfTwo());
// let result1 = Math.pow(2, 3); // Calculates 2 to the power of 3 (2*2*2)
// let result2 = Math.log2(result1);

// SOLUSI UNTUK FUNCTION ISPOWEROFTWO
//  return Number.isInteger(Math.log2(n));

// console.log(result2); // Output: 8

// console.log(Math.log2(4));
// console.log(Math.log2(5).Math.floor());
// console.log(Math.log2(6));
// console.log(Math.log2(7));
// console.log(Math.log2(8));
// console.log(Math.log2(9));

// Memeriksa apakah n ada pada kelipatan 2

// selama i naik dari 0 menjadi satu pangkat(2) akan dicetak, jadi harusnya selama dia naik pangkat juga akan dicetak.
//
// mengingat hasil kelipatan 2
//  Math.pow(2, n)
// Memeriksa apakah n ada pada kelipatan 2
// if( n == Math.pow(2, n)  )
// tunjukan n jika angka n ada pada kelipatan 2
// tolak kalo tidak ada

// 2 pangkat 4
// console.log(2 * 2 * 2 * 2 * 2, 2 ** 5);

// Contoh 1:

// Input: n = 1
// Output: true
// Explanation: 20 = 1
// Contoh 2:

// Input: n = 16
// Output: true
// Explanation: 24 = 16
// Contoh 3:

// Input: n = 3
// Output: false

// Example 1:

// Input: num = 38
// Output: 2
// Explanation: The process is
// 38 --> 3 + 8 --> 11
// 11 --> 1 + 1 --> 2
// Since 2 has only one digit, return it.

// let addDigits = function (num) {
//   if (num > 10) {
//     for (let i = 0; i < num; i++) {
//       let a = String(num).split("").map(Number);
//       hasil = a.reduce((acc, curr) => acc + curr).toString().;

//       if (hasil > 10) {
//         console.log("lebih");
//       }
//       return hasil;
//     }
//   } else {
//     hasil = num;
//   }

//   return hasil;
// };

// const addDigits = function (num) {
//   if (num < 10) {
//     return num;
//   } else if (num >= 10) {
//     for (let i = num; i <= num; i++) {
//       return [i]
//         .toString()
//         .split("")
//         .reduce((total, current) => total + current);
//     }
//   }
// };

// 2 kondisi yang harus dipenuhi

// jika angka lebih dari 10 maka pecah dan tambahkan dengan angka satunya
//    ALUR
//    number  ke string DONE
//    string ke array DONE
//    array di split DONE
//    array yang sudah di split dipush ke aray baru
//    array baru di jadikan num
//    num di tambahkan dengan pasangan

// jika angka dibawah 10 maka tunjukan angkanya

// console.log(addDigits(9));
// console.log(addDigits(38));

var addDigits = function (num) {
  let hasil = 0;

  if (num < 10) {
    return num;
  }

  while (num >= 10) {
    hasil = num
      .toString()
      .split("")
      .reduce((acc, cur) => parseInt(acc) + parseInt(cur));
    num = hasil;
  }
  if (num < 10) {
    return num;
  }
  return hasil;
};
console.log(addDigits(29));
console.log(addDigits(1));
