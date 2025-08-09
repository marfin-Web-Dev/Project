// console.log('HELLO WORLD')
// console.log('hai')
// function bintang(r,p){
//     let hasil = ''
//     for(i = 0; i < r; i++){
//         for(j = 0; j < r; j++){
//             hasil += '*';
//         }
//         hasil += '\n';
//     }
//     return hasil

// }
// // // hasil = '';
// // // r
// console.log(bintang( 2))
// console.log('hello world')
// console.log(bintang( 3))

// function angkaGanjil (array, ) {
//     for(i < 0; i < array.length; i++){
//         if(i )
//     }
// }

// let a = 0;
// // Memeriksa apakah jumlah array 100
// for(i < 0 ; i < 1 ;i++){

//     //Jika angka kurang dari 100 maka tambahkan 1
//     if( 1 <= 100 ) {
//     // angka ditambah 1
//         console.log(a)
//     }
// }

// lakukan perulangan dari 0 sampai seratus {
//     cetak angka sekarang
// }

// MENCETAK ANGKA GANJIL
// for (let i = 0 ; i <= 100 ; i++){
//     if(i % 2 == 1)
//     console.log(i)

// }

// Memeriksa apakah
// Memeriksa apakah jumlah angka 100

// let name = 'arfin';
// const age = 21;
// var isStudent = true;

// console.log(me.name);       // Output: arfin
// console.log(me.age);        // Output: 21
// console.log(me.job);        // Output: Junior web Developer
// console.log(me.isStudent);  // Output: true
// console.log(`Hi, I'm ${me.name}, a ${me.age}-year-old ${me.job}.`);
// let me ={
//     name: 'arfin',
//     age: 21,
//     isStudent: true,
//     job: 'Junior web Developer',
//     skill: ['HTML', 'CSS','JavaScript']
// };

// function introduceMe( ){
//     console.log("HI, i'm " + me.name + " i'm " + me.age + ' years old and i work as a ' + me.job  + 'and my skills are ' + me.skill.join(', '))
// }
// introduceMe()

// function descibePerson(name,age){
//     let skills = ['HTML','CSS','JavaScript'];

//     return (("HI, i'm " + name + " i'm " + age + ' years old ' +  'and my skills are ' + skills.join(', ')))

// }
// let result = descibePerson('arfin',21)
// console.log(result)

// const describePerson = (name, age) => {
//     let skills = ['HTML', 'CSS', 'JavaScript'];
//     return `Hi, I'm ${name}. I'm ${age} years old and my skills are ${skills.join(', ')}.`;
// };

// console.log(describePerson('Arfin', 21));

// function add(x,y){
//     return x + y
// }

// function double(n){
//     return n * 2
// }
// let result = double(add(5,10));
// // let result = double(add(5,10));
// // let result = double(add(15));
// // let result = double(15);
// // let result = double(30);
// // let result = 30;
// console.log(result)

// function calculateRectangleArea(width,height){
//     return width * height
// }
// let result = calculateRectangleArea(20,120);
// console.log(result)

// function checkEven(num){
//     if(num % 2===0){
//         return ('Even')
//     }else {
//         return ('Odd')
//     }
// }
// let hasil = checkEven(9)
// console.log(hasil)

// function calcateCircleArea(radius){
//     return (Math.PI * radius* radius);
// }
// let result = calcateCircleArea(5)
// console.log(result)

// function gradeStudent(score){
//     if(score >= 90){
//         return ( 'WOW You Scored : ' + 'A')
//     }else if(score >=80){
//         return ('WOW You Scored : ' + 'B')
//     }else if(score >=70){
//         return ('WOW You Scored : ' + 'C')
//     }else if(score >=60){
//         return ('WOW You Scored : ' + 'D')
//     }else{
//         return ('WOW You SUCKED AND YOUR SCORE ISSS : ' +'F')
//     }

// }
// let result = gradeStudent(20);
// console.log(result)

// let skills = ['HTML','CSS','JavaScript','Python','PHP']
// for(let i = 0; i <skills.length ;i++){
//     console.log('SKill '+ (i + 1) +' : ' + skills[i])
// }

// skills.forEach(function(skill){
//     console.log('Skill ' + ' : '+skill)
// })
// let skills = ['HTML','CSS','JavaScript','Python','PHP']
// function listSkills(){
//    let skills =['HTML','CSS','Python','JavaScript','PHP'];
//     for(i = 0; i < skills.length; i++){

//         console.log('SKILL '+ (i + 1) +':'+ skills[i])

//     }
//     return skills
// }
// listSkills()
// function countDown(i){

//     while(i >= 0){
//     console.log(i);
//     i--
//     }
// } countDown(5)

// for(let i = 0; i <= 100; i++){
//     console.log(i)
// }

// function countUpTo(limit) {
//     let i = 1;
//     while (i <= limit) {
//         console.log(i);
//         i++;
//     }
// }

// countUpTo(10);

// function count(minimal,maximal,tipe){
//     if(minimal > 10 || maximal < 0){
//         console.log(' gagal')

//     }else if(maximal >= 10 || minimal < 100 ){
//         console.log(' tolak')

//     }else
//     for (let i = minimal ; i <= maximal ; i++){

//              if(tipe == 'genap'){
//                 if(i % 2==0){
//                 console.log(i)
//             }
//         }   else if(tipe == "ganjil"){
//                 if(i % 2 == 1){
//                 console.log(i)
//             }
//         }

//     }

// }

// count(10, -20, 'genap');

// function count(minimal,maximal,tipe){
//     for( i = minimal; i < maximal; i++){
//         if(tipe = 'ganjil'){
//             if(i % 2 == 1){
//                 console.log(i)
//             }

//         }else if(tipe = 'genap'){
//             if(i % 2 == 0){
//                 console.log(i)
//             }
//         }
//     }
// }

// function count(minimal,maximal,tipe){

//     if(minimal < 0 || maximal > 100 || minimal > 100 || maximal < 0 || minimal > maximal){
//             console.log('inavlid')
//         }else{
//             for(i = minimal; i < maximal; i++){
//                 if (tipe === 'genap'){
//                     if(i % 2 === 0){
//                     console.log(i)
//                 }else if (tipe === 'ganjil'){
//                     if(i % 2 === 1){
//                     console.log(i)
//                 }
//             }
//             }

//         }
//     }
// }

// function count(minimal,maximal,tipe){
//     if(minimal > maximal || minimal < 0 || maximal  > 100 ){
//         console.log('invalid')
//     }else if(tipe == 'genap' || tipe == 'ganjil'){
//         for(i = minimal; i < maximal; i++){
//             if(tipe === 'ganjil'){
//                 if(i%2 === 1){
//                     console.log(i)
//                 }
//             }else if(tipe === 'genap'){
//                 if(i%2 === 0){
//                     console.log(i)
//                 }
//             }
//         }

//     }else{
//         console.log('gagal')
//     }
// }
// count(10,20,'genap')
// count(-10,20,'genap')
// // count(10,200,'ganjil')
// // count(40,20,'ganjil')
// count(10,20,'ginjal')
// count(20,30,'ganjil')

// function ucapan(nama){
//     console.log('Halo, '+ nama +'! '+'Selamat belajar Javascript!' )
//     console.log('Semangat terus belajar, ' + nama )

// }
// ucapan("arfin");
// function cekNilai(nilai){
//     if(nilai >= 90){
//         console.log('Nilai A')
//     }else if(nilai >= 80){
//         console.log('Nilai B')
//     }else if(nilai >= 70){
//         console.log('Nilai C')
//     }else{
//         console.log('Nilai D')
//     }
// }

// const nilaiSiswa = [95,85,70,65];

// function cekSemuaNilai(){
//     for(let i = 0;i < nilaiSiswa.length ;i++){
//         konversiNilai(nilaiSiswa[i]);
//     }
// }

// // cekSemuaNilai();

// function konversiNilai(nilai){

//     if(nilai >= 90){
//         return "A"
//     }else if(nilai >= 80){
//         return 'B'
//     }else if(nilai >= 70){
//         return 'C'
//     }else{
//         return 'D'
//     }

// }

// for(i = 0 ; i < 100;i++){
// console.log(i)
// }

// let hasilHuruf = nilaiSiswa.map(konversiNilai)
// for(i = 0 ; i < nilaiSiswa.length ; i++){
//     console.log('Siswa Ke ' +( i + 1)+ ' nilai = ' + nilaiSiswa[i] + ' huruf ' + hasilHuruf[i])

// }

// console.log(cek)

// cekNilai(21);
// cekNilai(95);
// cekNilai(85);
// cekNilai(50);

// count(200, -10,'genap')
// count(20, 30, 'genap')
// count(-10, 200, 'genap')

// count(50, 80, )
// function cekAngka(angka){
//     if(angka < 0){
//         console.log('minus')
//     }else if(angka % 2 == 1){
//         console.log('ganjil')
//     }else if(angka % 2 == 0){
//         console.log('genap')
//     }
//     return cekAngka
// }
// cekAngka(-11)

// let mahasiswa = {
//     nama: 'arfin',
//     umur: 21,
//     hobi: 'Menjelajah',
// }
// let dataMahasiswa =[
//         {nama : 'arfin', umur : 21, hobi : 'Bermain Game' },
//         {nama : 'budi', umur : 22, hobi : 'Memasak'},
//         {nama : 'chika', umur : 12, hobi : 'Menonton Tv' }

// for(i = 0 ; i < dataMahasiswa.length ; i++){
//     console.log('Mahasiswa '+(i + 1)+ ' : '+ dataMahasiswa[i].nama + ', Umur = ' + [dataMahasiswa[i].umur]+ ', Hobi = ' + [dataMahasiswa[i].hobi])
//     // console.log('Mahasiswa '+(i + 1)+ ' : '+ [dataMahasiswa[1].nama] + ', Umur = ' + [dataMahasiswa[1].umur]+ ', Hobi = ' + [dataMahasiswa[1].hobi])
//     // console.log('Mahasiswa '+(i + 1)+ ' : '+ [dataMahasiswa[2].nama] + ', Umur = ' + [dataMahasiswa[2].umur]+ ', Hobi = ' + [dataMahasiswa[2].hobi])
// }

// function cariMahasiswa(namaMahasiswa){
// let ditemukan = false
//              for(let i = 0; i< dataMahasiswa.length; i++){
//                  if(namaMahasiswa === dataMahasiswa[i].nama ){
//                     console.log(' NAMA MAHASISWA  : '+ dataMahasiswa[i].nama + ' umur ' + dataMahasiswa[i].umur + ' Hobi ' + dataMahasiswa[i].hobi)
//                     ditemukan = true
//                  }
//         } if(!ditemukan){
//                    console.log('tidak ada mahasiswa')
//                 }
//     }
// cariMahasiswa('budi',);

// console.log(['arfin'])
// console.log('arfin')

// console.log(mahasiswa.nama);
// console.log(mahasiswa.umur);
// console.log(mahasiswa.hobi);
// console.log('Halo! '+ 'Nama saya ' + mahasiswa.nama + ' umur saya ' + mahasiswa.umur + ' dan hobi saya adalah ' + mahasiswa.hobi)
// let dataMahasiswa =[
//         {nama : 'arfin', umur : 21, hobi : 'Bermain Game' },
//         {nama : 'budi', umur : 22, hobi : 'Memasak'},
//         {nama : 'chika', umur : 12, hobi : 'Menonton Tv' }
// ];
// let mahasiswaDewasa = [];
// for(let i = 0; i < dataMahasiswa.length;i++){

//     if(dataMahasiswa[i].umur >= 18){
//         mahasiswaDewasa.push(dataMahasiswa[i])

//        console.log('NAMA : ' + dataMahasiswa[i].nama +  ' UMUR : ' + dataMahasiswa[i].umur + ' HOBI : ' + dataMahasiswa[i].hobi)
//     }else{
//         console.log('Maaf  '+dataMahasiswa[i].nama + '  masih dibawah umur')

//     }
// }

// let mahasiswa = {
//     nama: 'arfin',
//     umur: 21,
//     hobi: 'Bermain Game'
// };
// mahasiswa.tempat = 'papua'
// mahasiswa.umur = 22
// delete mahasiswa.hobi

// console.log(mahasiswa.nama )
// console.log(mahasiswa)
// console.log(mahasiswa.hobi )

// let dataMahasiswa = [
//     { nama: 'arfin', umur: 21, hobi: 'Bermain Game' },
//     { nama: 'budi', umur: 22, hobi: 'Memasak' },
//     { nama: 'chika', umur: 12, hobi: 'Menonton TV' }
// ];

// dataMahasiswa.push({
//     nama: 'dina',
//     umur: 19,
//     hobi: "membaca"
// });
// dataMahasiswa[1].umur = 23;
// dataMahasiswa[2].hobi = 'membaca Komik'

// let hasil = dataMahasiswa.filter(function(mahasiswa) {
//     return mahasiswa.umur > 18;
// });

// // console.log(hasil);
// //let dataMahasiswa
// function mengandungMembaca(mahasiswa) {
//     return mahasiswa.hobi.includes('membaca');
// }

// let mahasiswaDenganHobiMembaca = dataMahasiswa.filter(mengandungMembaca);

// console.log(mahasiswaDenganHobiMembaca[0]);

// for(let i = 0;i < dataMahasiswa.length;i++){

//     if(dataMahasiswa[i].hobi.includes('membaca')){

//         console.log('Mahasiswa : ' + dataMahasiswa[i].nama+','+ ' Hobi: '+ dataMahasiswa[i].hobi)

//     }
// }

// for(let i = 0 ; i < dataMahasiswa.length;i++){
//     console.log('Mahasiswa Ke-'+(i + 1) +' '+dataMahasiswa[i].nama+' Umur '+dataMahasiswa[i].umur + ' Hobi ' + dataMahasiswa[i].hobi)
// }

// console.log(dataMahasiswa[1])
// console.log(dataMahasiswa[2])
// console.log(dataMahasiswa[3])

// let dataMahasiswa = [
//     { nama: 'arfin', umur: 21, hobi: 'membaca manga' },
//     { nama: 'budi', umur: 22, hobi: 'membaca novel' },
//     { nama: 'chika', umur: 12, hobi: 'Menonton TV' },
//     { nama: 'dina', umur: 19, hobi: 'membaca buku' },
//     { nama: 'eko', umur: 25, hobi: 'Memasak' },
// ];
// for(i = 0; i < dataMahasiswa.length;i++){
//     if(dataMahasiswa[i].umur >= 18 && dataMahasiswa[i].hobi.includes('mem' )){
//         console.log('Mahasiswa Dewasa yang Suka Membaca : ' + '\n' + '- Nama ' + dataMahasiswa[i].nama + ', Umur ' + dataMahasiswa[i].umur + ', Hobi ' + dataMahasiswa[i].hobi)
//     }
// }

// let name = 'arfin';
// name = 'rachel';
// const age = 21;

// let student = true;

// let num1 = 2;
// let num2 = 5;

// console.log(age > 18)
// console.log('rachel' === 'rachel')
// console.log(num1 + num2)
// console.log(num1 * num2)
// console.log(num1 / num2)
// console.log(num1 - num2)

// function getGrade(score){
//     if(score >= 90){
//         return ("A")
//     }else if(score >=80){
//         return ('B')
//     }else if(score >=70){
//         return('C')
//     }else if(score >=60){
//         return('D')
//     }else {
//         return ('F')
//      }
// }
// console.log(getGrade(87));

// function getDay(num){
//     switch (num) {
//         case 1 :
//        return ('Senin');
//         break;
//         case 2 :
//         return ('Selasa');
//         break;
//         case 3 :
//         return ('Rabu');
//         break;
//         case 4 :
//         return ('Kamis');
//         break;
//         case 5 :
//         return ('Jumat');
//         break;
//         case 6:
//         return ('Sabtu');
//         case 7:
//         return('Minggu')
//         break;
//         default:
//         return ('Invalid Day')

//     }
// }
// console.log(getDay(5))
// console.log(getDay(10))

// Part 1
// for(i = 0; i <= 10;i++){
//     console.log(i)
// }

// // Part 2
// let names = ['Arfin','Rachel','Budi','Siti','Dina']
// for(let i = 0 ; i < names.length;i++){
//     console.log(names[i])
// }

// // Part 3
// let numbers = [3,5,7,2]
//   let hasil = 0
// for(let i = 0;i < numbers.length;i++){
//     hasil += numbers[i];
// }
// console.log(hasil)

// // Part 1
// function greet(name){
//     console.log(name)
//     return name
// }
// greet("Arfin")

// // Part 2
// function isEven(number){
//     if (number % 2===0){
//         console.log(true)
//     }else{
//         console.log(false)
//         return number
//     }
// }
// isEven(4)
// isEven(7)

// Part 1
// function getMax(a,b){
//     if(a > b){
//         return a;

//     }else {
//         return b
//     }
// }
// let hasil = getMax(2,6)
// console.log(hasil)
// // Part 2
// function isPositive(n){
//     if( n >= 1){
//         return true
//     }else {
//         return false
//     }
// }
// let result= isPositive(1)
// console.log(result)
// // Part 3
// function multiplyThree(a,b,c){
//     return a*b*c
// }
// let multiply = multiplyThree(2,3,4)
// console.log(multiply)
// // Part 4
// function fullName(firstName,LastName){
//     return firstName + ' ' + LastName
// }
// let nama = fullName("Arfin",'Aryasatya')
// console.log(nama)
// Part 5
// let angka = [2,4,6];
// let kali = angka.map(function(num){
//     return num * num
// })
// console.log(kali)

// Part 7
// let names = ['arfin','rachel','budi']
// let wave = names.map(function(nama){
//     return '👋 ' + nama
// })
// console.log(wave)
// Part 7
// let scores = [95,82,58,70]
// let count = scores.map(function(nilai){
//     if(nilai > 70){
//         nilai = nilai + ' (Lulus)'
//         return nilai
//     }else{
//         nilai = nilai + ' (Tidak Lulus)'
//         return nilai
//     }
// })
// console.log(count.join(', '))
// Part 8
// let scores = [92,82,58,70,45,99]

// let lulus = scores.filter(function(nilai){
//     return nilai >= 70;
// })
// console.log(lulus)
// Part 9
// let names = ['Arfin','Rachel','Budi','Jonatahan','Ana']
// let letIn = names.filter(function(name){
//     return name.length <= 5
// })
// console.log(letIn)

// let names = ["Arfin", "Rachel", "Budi", "Jonathan", "Ana", "Rio"];
// let filter = names.filter(function(name){
//     return name.length <= 4
// })

// let greet = filter.map(function(nama){
//     return 'Halo, '+ nama +'!';
// })

// console.log(greet.join(' '))

// let users = [
//   { name: 'Arfin', age: 21 },
//   { name: 'Rachel', age: 25 },
//   { name: 'Budi', age: 18 },
//   { name: 'Siti', age: 12 },
// ];

// let pacar = users.find(function (nama) {
//   return nama.age > 21;
// });

// console.log(pacar)

// for(i = nama; nama < users.length;i++){
//     if(users[i].age == 25){
//         return users[i].name

//     }else{
//         console.log("gagal")
//     }

// }

// Input: nums = [1,2,1]
// Output: [1,2,1,1,2,1]
// Input: nums = [1,3,2,1]
// Output: [1,3,2,1,1,3,2,1]

//  getConcatenation = function(nums) {
//     console.log(nums)
// };

// function getConcatenation(nums){

//     nums = nums.concat(nums)
//         console.log(nums)
//     return nums;
// }

// getConcatenation([1,2,1]);
// // // Output: [1,2,1,1,2,1]
// // getConcatenation([1,3,2,1])
// // let angka = getConcatenation([1,2,1])
// // console.log(angka)

// function jumlah(num1, num2){

//     let tambah = num1 + num2
//     return tambah;
// }

// function kali(num3){
//     let kali = num3 * 2;
//     return kali
// }

// let angka1 = 2;
// let angka2 = 3;

// // console.log(kali(jumlah(angka1,angka2)))

// var hasilSementara = jumlah(angka1,angka2)
// var hasil = kali(hasilSementara)
// console.log(hasil)

//part

// Pembuatan object literal

// let mahasiswa = {
//     nama: 'arfin',
//     energi: 10,
//     makan: function(porsi){
//         this.energi = this.energi + porsi
//         console.log(`halo ${this.nama} Selamat Makan`)
//     }
// }

//Pembuatan Object Declaration dan penerapan object create

// const methodMahasiswa = {
//     makan: function(porsi){
//         this.energi += porsi;
//         console.log(`Halo ${this.nama} Selamat Makan`)
//     },

//     main : function(jam){
//         this.energi -= jam;
//         console.log(`Halo ${this.nama} Selamat bermainn`)
//     }
// }

// function mahasiswa(nama,energi){
//     let mahasiswa = Object.create(methodMahasiswa);
//     mahasiswa.nama = nama,
//     mahasiswa.energi = energi

// return mahasiswa
// }

// let arfin = mahasiswa('arfin',10)
// let rachel = mahasiswa('rachel',10)

// // pembuatan object Prototype
// function mahasiswa(nama,energi){
//     this.nama = nama,
//     this.energi = energi

// }
// let arfin = new mahasiswa('arfin',21)

// Latihan Closure Pertama
// let createCounter = function(){
//     let angka = 0;
//     return function(){
//         return ++angka
//     }
// }
// const hitung = createCounter();

// console.log(hitung()); // 1
// console.log(hitung()); // 2
// console.log(hitung()); // 3

// Latihan Closure Kedua

// let createCounter = function(){
//     let angkaA = 0;
//     return function(){
//         ++angkaA
//         return angkaA

//     }
// }

// const counterA = createCounter();
// const counterB = createCounter();

// console.log(counterA()); // 1
// console.log(counterA()); // 2

// console.log(counterB()); // 1
// console.log(counterA()); // 3
// console.log(counterB()); // 2
// console.log(counterB()); // 3

// Latihan Closure Ketiga
// let createMultiplier = function(nums){
//     let angka = nums;
//     return function(num){
//         return angka * num
//     }
// }

// const triple = createMultiplier(3);
// const double = createMultiplier(2);

// console.log(triple(4)); // 12
// console.log(double(4)); // 8
// console.log(double(5)); // 10
// console.log(triple(5)); // 15

// Latihan Closure Keempat

// function buildFunctions(n) {
//   let arr = [];

//   for (let i = 0; i < n; i++) {
//     arr.push(function() {
//       return i;
//     });
//   }

//   return arr;
// }

// const funcs = buildFunctions(3);

// console.log(funcs[0]()); // 0
// console.log(funcs[1]()); // 1
// console.log(funcs[2]()); // 2

// Latihan Arrow Function
// const tampilNama = function(nama){
//     return `Hello ${nama}`
// }
// console.log(tampilNama('arfin'))
// const tampilNama = (nama, waktu) => {
//     return `Selamat ${waktu}, semoga harimu menyenangkan ${nama}`;
// }
// console.log(tampilNama('arfin','malam'))

// let mahasiswa = ['Arfin Aryasatya','Rachel Nathania Nugroho','Jerome Polin']

// // let jumlahHuruf = mahasiswa.map(function(nama){
// //     return nama.length
// // })
// // let jumlahHuruf = mahasiswa.map( nama => nama.length)
// let jumlahHuruf = mahasiswa.map( nama => ({nama:nama,jmlh:nama.length}))
// console.table(jumlahHuruf)

// Latihan arrow function
// const greet = name =>  `Hello, ${name}!`
// console.log(greet('Arfin'))

// Latihan arrow function

// const multiply = (a,b) =>  a * b
// console.log(multiply(3,4))

// Latihan arrow function gunakan .map() + arrow function
// const numbers = [1, 2, 3, 4, 5];
// let kuadrat = numbers.map(num => num * num)
// console.log(kuadrat)

//Latihan arrow function Gunakan .filter() + Arrow Function
// const angka = [1,2,3,4,5,6]
// const genap = angka.filter(num => num % 2 == 0)
// console.log(genap)

// Latihan arrow function Gunakan .find() + arrow function
// const nilai = [2,3,4,5,6]
// let find = nilai.find(num => num > 4)
// console.log(find)

// function repeat(n, action) {
//   for (let i = 0; i < n; i++) {
//     action(i);
//   }
// }

// repeat(2, console.log);
// Output:
// 0
// 1
// 2

// function sayHello() {
//   console.log("Hello Arfin!");
// }

// function doTwice(p) {
//   p();
//   p();
// }

// doTwice(sayHello); // Output: Hello Arfin! Hello Arfin!

// function toUpper(text) {
//   return text.toUpperCase();
// }
// function toLower(text){
//     return text.toLowerCase()
// }

// function processData(data, callback) {
//   return callback(data);
// }

// console.log(processData("arfin", toUpper)); // Output: "ARFIN"
// console.log(processData("HELLO", toLower));

// function addExclamation(text) {
//   return text + "!";
// }

// function addQuestionMark(text){
//     return text + '?'
// }

// function repeatText(text){
//     return text + text
// }

// function formatText(text, formatter) {
//   return formatter(text);
// }

// console.log(formatText("Arfin", addExclamation)); // Arfin!
// console.log(formatText("Arfin", addQuestionMark));// Arfin?
// console.log(formatText("Arfin", repeatText));     // ArfinArfin

// function createGreeting(greetType){
//     return function(nama){
//     return `${greetType}, Selamat menikmati hari yang cerah yaa ${nama}!`
//     }
// }
// const greetMorning = createGreeting("Good Morning");
// const greetEvening = createGreeting("Good Evening");
// const greetAfternoon = createGreeting("Good Afternoon");

// console.log(greetEvening('arfin'));

// function addCurrency(prefix) {
//   return numbers => prefix + numbers
// }

// const numbers = [10, 20, 30];
// const formatDollar = addCurrency("$");

// const hasil = numbers.map(formatDollar);

// console.log(hasil); // ["$10", "$20", "$30"]
// function add(a, b) {
//   return a + b;
// }

// function withLogging(fn){
//     console.log('Mulai Menjalankan misi...')
//     return function (fn){
//     return `Hasilnya : `
//     }

// }

// const loggedAdd = withLogging(add);

// console.log(loggedAdd(3, 4));

function counter(count) {
  // display count
  console.log(count);

  // condition for stopping
  if (count > 1) {
    // decrease count
    count == 2;
    2 ** count;

    // call counter with new value of count
    counter(count - 1);
  } else {
    // terminate execution
    return;
  }
}

// access function
counter(5);
