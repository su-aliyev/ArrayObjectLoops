// Verilmiş array: let arr = [203, 19, 2, 13, 196, 86, 35, 77,]
let arr = [203, 19, 2, 13, 196, 86, 35, 77,]

let c=arr[0];
for (let i=0; i<arr.length; i++){
    if (c<arr[i]) {
        c=arr[i]
    }
    
}
console.log(c)