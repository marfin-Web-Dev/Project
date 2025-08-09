//  * @param {number[]} nums
//  * @param {number} val
//  * @return {number}
// var removeElement = function(nums, val) {
//    let k  = 0;

//    for(i = 0;i < nums.length;i++){
//         if(nums[i] !== val){
//             nums[k] = nums[i]
//         }

//     }return k

// };
// let hasil = removeElement([3,2,2,3],3)
// console.log(hasil)

// Input: nums = [3,2,2,3], val = 3
// Output: 2, nums = [2,2,_,_]
// Explanation: Your function should return k = 2, with the first two elements of nums being 2.
// It does not matter what you leave beyond the returned k (hence they are underscores).

// var maxProfit = function(prices) {
//   let profit = 0;
//   let kecil = Math.min(...prices)
//   let besar = Math.min(...prices)
//     for(let i = 0; i < prices.length;i++){
//         if(kecil === prices[i] || besar === prices[i]){
//             profit = prices[i]
//             profit++
//             console.log(profit)
//             return
//         }
//   }
// };

// function tambah(nums){
// let nilai = 0;
//     for(i = 0;i<nums.length;i++){
//         if(i % 2 === 0){
//             nilai = nums[i] * 2
//         }else{

//             nilai = nums[i] + 1
//         }console.log([i],'=',nums[i],'=',nilai)
//     }return nilai

// }
// tambah([7,1,5,3,6,4])

// var maxProfit = function(prices) {

// };

// console.log(maxProfit([7,1,5,3,6,4]))

// console.log(tambah([7,1,5,3,6,4]))
//                 [14,2,10,4,12,5]

// Memeriksa isi array
// Mengambil index dengan nilai terkecil
// Mengambil index dengan nilai terbesar
// kurangin index dengan nilai terbesar - index nilai terkecil

// Input: prices = [7,1,5,3,6,4]
// Tidak boleh mengambil angka yang sudah dilewati
// lowes = 1
// highest = 6
// Output: 5
// Explanation: Buy on day 2 (price = 1) and sell on day 5 (price = 6), profit = 6-1 = 5.
// Note that buying on day 2 and selling on day 1 is not allowed because you must buy before you sell.

// function tambah(nums){
// let nilai = 0;
// let result = [];
//     for(i = 0;i<nums.length;i++){
//         if(i % 2 === 0){
//             nums[i] = nums[i] * 2
//         result.push(nilai);
//         }else{
//             nums[i] = nums[i] + 1
//         result.push(nilai);
//         }console.log([i],'=',nums[i],'=',nilai)
//     }return nums
// }
// tambah([7,1,5,3,6,4])

var maxProfit = function (prices) {
  let minimumPrice = prices[0];
  let maxProfit = 0;

  for (let i = 1; i < prices.length; i++) {
    if (prices[i] < minimumPrice) {
      minimumPrice = prices[i];
    }

    let profit = prices[i] - minimumPrice;
    if (profit > maxProfit) {
      maxProfit = profit;
    }
  }
  return maxProfit;
};
// EXPEKTASI OUTPUT
console.log(maxProfit([7, 1, 5, 3, 6, 4])); // Output 5
console.log(maxProfit([7, 6, 4, 3, 1])); // Output 0
console.log(maxProfit([2, 1, 2, 1, 0, 1, 2])); // Output 2
console.log(maxProfit([2, 1, 2, 0, 1])); // Output 1
console.log(maxProfit([3, 2, 6, 5, 0, 3])); // Output 4
console.log(maxProfit([1, 2])); // Output 1
// function maxProfit(prices){
//   let max = 0;
//     for(i = 0;i < prices.length;i++){
//       for(j = i+1 ; j < prices.length;j++){
//         const profit = prices[j] - prices[i]
//             if(profit > max){
//             max = profit
//             }
//         }
//     }return max
// }

// Jika minimmal lebih kecil dari harga sekarang maka update harga sekarang
// jika 1 lebih kecil dari 0 maka update harga sekarang

// min > prices[i]
