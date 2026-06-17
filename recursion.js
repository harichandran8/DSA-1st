// // // // factorial
// function fact(n){
//     if(n === 0)return 1;
//     return n*fact(n-1)
// }
// console.log(fact(5))


// // //reverse the string
// function reverse(str){
//     if(str === '')return '';
//     return reverse(str.slice(1)) + str[0]
// }
// console.log(reverse('hari'))


// // // reverse the array 
// function revArr(arr,start = 0,end = arr.length-1){
// if(start > end) return arr;
// [arr[start],arr[end]] = [arr[end],arr[start]];
// return revArr(arr,start+1,end-1)
// }
// console.log(revArr([2,3,4,2,5,6]))


// // // fibonacci
// // function fibo(n){
// // if(n === 0)return 0;
// // if(n === 1) return 1;
// // return fibo(n-1) + fibo(n-2)
// // }
// // console.log(fibo(6))


// // // sum of numbers
// // function sum(arr,i=0,sume=0){
// // if(i>arr.length-1)return sume;
// // sume+=arr[i];
// // return sum(arr,i+1,sume)
// // }
// // // console.log(sum([1,2,34,4]))


// // // check if the string is palindrome
// // function pali(str,start=0,end=str.length-1){
// //     if(start >= end)return true
// // if(str[start] !== str[end])return false
// // return pali(str,start+1,end-1)
// // }
// // console.log(pali('malaalam'))


// // remove the character i from string
// let name = 'Siuuu'
// function remove(name,target,i=0,res = ''){
//     if(name.length <=i)return res;
//     if(name[i] !== target){
//         res+=name[i]
//     }
//     return remove(name,target,i+1,res)
// }
// console.log(remove(name,'i'))


// // sum of digits
// function sum(num,res = 0){
//     if(num<=0)return res;
//     res+=num%10;
//     return sum(Math.floor(num/10),res)
// }
// console.log(sum(7668))


// // remove vowels from the string
// function nvow(str,i=0,vow = 'aeiouAEIOU',res = ''){
//     if(i>=str.length)return res;
//     if(!vow.includes(str[i])){
//         res+=str[i]
//     }
//     return nvow(str,i+1,vow,res)
// }
// console.log(nvow('brototype'))


// // odd numbers sum and even numbers to 0
// function simple(arr,i=0,sum=0){
//     if(arr.length <=i) return sum,arr
//     if(arr[i]%2===0)arr[i] = 0;
//     if(arr[i]%2!==0) sum+=arr[i]
//     return simple(arr,i+1,sum)
// }
// console.log(simple([12,4,6,7,9,64,3,2]))


// // find the max from the arr
// function min(arr,i=0,maxx = Infinity){
//     if(i>=arr.length)return maxx;
//     if(arr[i]<maxx)maxx = arr[i];
//     return min(arr,i+1,maxx)
// }
// console.log(min([100,34,5,12,45,66,3,22,9,90]))

// // remove the duplicates
// function uni(arr,i=0,res = []){
//     if(i>=arr.length)return res;
//     if(!res.includes(arr[i]))res.push(arr[i])
//     return uni(arr,i+1,res)
// }
// console.log(uni([1,2,3,4,4]))


// // flat the array
// let arr= [1,2,[3],[1,2,3],12];
// function flat(arr,i=0,res = []){
//     if(i>=arr.length)return res;
//     if(Array.isArray(arr[i])) {
//         flat(arr[i],0,res)
//     }else{
//     res.push(arr[i])
//     }
//     return flat(arr,i+1,res)
// }
// console.log(flat(arr))



