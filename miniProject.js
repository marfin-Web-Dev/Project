// let students = [
//   { name: "Arfin", score: 78 },
//   { name: "Rachel", score: 85 },
//   { name: "Budi", score: 62 },
//   { name: "Siti", score: 45 },
//   { name: "Jonathan", score: 90 }
// ];




// let hasil = students.filter(function(student){
    

//     return student.score >= 70

    
// });

// console.log(hasil)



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






// BAGAIMANA CARANYA KETIKA USE MEMASUKAN TARGET. ARRAY NOMOR HARUS BERUBAH MENJADI INDEX YANG AKAN MENJADI PENJUMLAHAN YANG SESUAI DENGAN INPUTAN USER

// let arr = [2,7,11,15]
// for(i = 0;i < arr.length;i++){
//     console.log(arr.indexOf(2 + 7 +11))
// }



// Input: nums = [2,7,11,15], target = 9
// Output: [0,1]
// Explanation: Because nums[0] + nums[1] == 9, we return [0, 1].

// Input: nums = [3,2,4], target = 6
// Output: [1,2]

// var twoSum = function(nums, target) {
    
//     for(let  i = 0; i < nums.length;i++){
        
//         if(target){
//             if(nums[i + 1] + nums[i]==target){
//                  let index = nums.indexOf(2)
//                 console.log(target)

//                 return index + nums
//             }
//         }
       
        
        
        
        
//         // if(target){
//         //     nums + nums == target;
//         //     index += nums
//         //     console.log('no 1')
//         //     return index
//         // }
//     }
// };







// function cetak(panjang,lebar){
//     let hasil = ''
//     for(i = 0; i < panjang; i++){
//         for(j = 0; j < lebar; j++){
//             hasil += '*'; 
//         }
//         hasil += '\n';
//     } 
//     return hasil
    
// }
// console.log(cetak(2,3))
 

// **
// **









// console.log(twoSum([2,7,11,15], 9))
// console.log(twoSum([3,2,4], 6))



// .map(function(val, index){ 
//             return index; 
//     });


//  MEMERIKSA SELURUH ARRAY
//  
// JIKA INDEX NUMS1 + INDEX NUMS2 = TARGET MAKA CETAK INDEX YANG MENGHASILKAN ANGKA TARGET


// function twoSum(nums,target){
//     for(i = 0;i < nums.length;i++){
//         for(j = 1; j < nums.length;j++){
//             if(nums[i] + nums[j] === target){
//                 return [i,j]
//             }
//         }
//     }return null
// }
// let hasil = twoSum([2,7,11,15], 9)
// console.log(hasil)

// Input: x = 121
// Output: true

// function isPalindrome(x){

//     if(x < 0){
//         return false
//     }
    
//     let revStr = x.toString().split('').reverse().join('');
//     let revint = parseInt(revStr);
    
//     return revint === x 
    
// }



// console.log(isPalindrome(121))
// console.log(isPalindrome(-121))
// console.log(isPalindrome(10))
// // Input: x = -121
// Output: false


// if(x === x){

    
//     let revStr = x.toString().split('').reverse().join('');
//     let revint = parseInt(revStr);
    
//     return revint == x 
//     }



// 💪 Test #1: Find Students Who Got the Highest Score

// let students = [
//   { name: "Arfin", score: 78 },
//   { name: "Rachel", score: 85 },
//   { name: "Budi", score: 62 },
//   { name: "Siti", score: 45 },
//   { name: "Jonathan", score: 90 }
// ];
// let maxScore = 0;

// for (let i = 0; i < students.length; i++) {
//   if (students[i].score > maxScore) {
//     maxScore = students[i].score;
//   }
// }
// console.log("Highest score is:", maxScore);
// let topStudents = [];

// for(let i = 0;i < students.length;i++){
//     if(students[i].score === maxScore){
        // topStudents.push(students[i].name)  
  
//     }
// }
// console.log('THE TOP STUDENT IS :' + topStudents.join(','))


// let users = [
//   { name: 'Arfin', age: 21 },
//   { name: 'Rachel', age: 17 },
//   { name: 'Budi', age: 19 },
//   { name: 'Siti', age: 16 },
//   { name: 'Jonathan', age: 30 }
// ];

// let adultCount = 0;
// let minorCount = 0;
// let adultNames = [];
// let minorNames = [];
// for( i = 0;i < users.length; i++){
//     if(users[i].age > 18){
//         adultCount++
//         adultNames.push(users[i].name)
//     }else{
//         minorCount++
//         minorNames.push(users[i].name)
//     }
// }console.log('There are ' + adultCount + ' adults '+ ' : ' + adultNames.join(', ') + '\n' + 'There Are ' + minorCount + ' minors ' + ' : ' + minorNames.join(', '))


// let adults = 0;
// let minor = 0;

// // for(i = 0; i < users.length;i++){
// //     if(users[i].age > 18){
// //         adults++
        
// //     }else {
// //         minor++
        
// //     }
    
// // }console.log('There are ' + adults +  ' adults '+  ' and ' + minor + ' minor' )






















// let numbers = [2, 7, 4, 9, 12, 5, 8];


// let even = 0;
// let evenN = []
// let odd = 0;
// let oddN = []


// for(i = 0;i < numbers.length;i++){
//   if(numbers[i] % 2 === 0){
//     even++
//     evenN.push(numbers[i])
//   }else {
//     odd ++
//     oddN.push(numbers[i])
    
//   }
  
// }
// console.log('Even Numbers = ' + even + ' : ' + evenN.join(', '))
// console.log('Odd Numbers = ' + odd + ' : ' + oddN.join(', '))
  // EXPECTED OUTPUT
// Even numbers (4): 2, 4, 12, 8  
// Odd numbers (3): 7, 9, 5


// console.log('There Are : ' + even +' Even ' +' And ' + odd + ' Odd Numbers')






// let nums = [1, 2, 4, 5, 6, 8, 9, 11];
// let count = 0;
// let pairs =[]
//   for(i = 0; i < nums.length;i++){
//     if(nums[i + 1] === nums[i] + 1){
//       count++
//       pairs.push(nums[i] + ' & ' +   nums[i+1])
//     }
//   }

// console.log(pairs.join(', '))
// console.log(count)
//   // EXPECTED OUTPUT
//     // 1 & 2 ✅

//     // 4 & 5 ✅

//     // 5 & 6 ✅

//     // 8 & 9 ✅






function mergeTwolist(list1,list2){
  let hasil = list1.concat(list2)
  for(i = 0 ; i < hasil.length;i++){
    const numberSortFn = (a, b) => {
        if (a < b) {
          return -1;
        } else if (a === b) {
          return 0;
        } else {
          return 1;
        }
};
      
      let urut = hasil.sort(numberSortFn)

      return urut      
  }
  
} 
console.log(mergeTwolist([1,2,4],[1,3,4]))
console.log(mergeTwolist([],[]))
console.log(mergeTwolist([],[0]))
console.log(mergeTwolist([10,23,42,5,1,17,11],[1,7,2,8,10,4]))