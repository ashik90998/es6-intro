// function add(num1, num2){
//     const total = num1 + num2;
//     console.log(num1, num2, total)
// }

// NaN --> not a number
// add(20)

function add2(num1, num2 = 0 + num1){
    const total = num1 + num2;
    console.log(num1, num2, total)
}
add2(10)

