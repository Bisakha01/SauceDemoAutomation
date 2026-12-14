// const a = 5;
// const b = 3;
// const c = 2;
// const d = 4;
// const sum = (a+b)*(c-d);
// console.log(sum);

//spllit name and reverse it
// let name = "Bisakha Pati"
// let reversedName = name.split("").reverse().join("")
// console.log(reversedName)

// //node tests/calculator.js

// //for loop
// let name1 = "Bisakha Pati"
// let reversedName1 = ""
// for(let i=name1.length-1;i>=0;i--){
//     reversedName1 =reversedName1+name1[i]
// }
// console.log(reversedName1)

//fibonacci series
//let n=10
//let a=0
//let b=1
//for(let i=0;i<n;i++){
    //console.log(a)
    //let next =a+b
    //a=b
    //b=next

//}

//palindrome
let word='madam'
let reversedWord = ""
for(let i=word.length-1;i>=0;i--){
    reversedWord=reversedWord+word[i]
}

if(word===reversedWord){
    console.log("It is a palindrome")
}
else{
    console.log("It is not a palindrome")
}











