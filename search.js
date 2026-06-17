// // Linear Search
// function linearSearch(arr,target){
//     for(let i=0;i<arr.length;i++){
//         if(target === arr[i])return arr[i]
//     }
//     return -1
// }
// console.log(linearSearch([324,45,6,78,23,1,2,3,45,34],41))


// Binary search
function binarySearch(arr,target){
    let low = 0,high = arr.length-1;
    while(low<=high){
        let mid = Math.floor((low+high)/2);
        if(arr[mid] === target) return mid;
        else if(arr[mid]<target)low = mid + 1;
        else high = mid - 1;
    }
    return -1;
}
console.log(binarySearch([1,2,3,4,5,6,7,8,9,96,556],96))


// // Recursive binary search
function recurBinarySearch(arr,target,low = 0, high = arr.length-1){
    if (low > high) return -1;
    let mid = Math.floor((low+high)/2);
    if(arr[mid] === target) return mid;
    else if (arr[mid]<target) return recurBinarySearch(arr,target,mid+1,high);
    else return recurBinarySearch(arr,target,low,mid-1)
}
console.log(recurBinarySearch([1,2,3,4,5,6,87,123],2))

