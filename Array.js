let students =[ "Ada", "Bayo", "Chisom", "David", "Emeka"];
console.log(students[0]);
console.log(students[2])
console.log(students[4])

console.log(students.length)//how many items in the array

//last item using length
console.log(students[students.length -1]); //Emeka

//array methods - methods are inbuilt functions used to manipulate arrays
//push()- adds an ite, to the end of an array
students.push("femi")
console.log(students)

//pop()- removes the last item from an array
students.pop()
console.log(students);

//shift() - removes the first item from an array
students.shift()

//unshift() - add an item to the beginning of an array
students.unshift("Ola")

//higher order array method
let fruits =["mango", "orange", "banana", "pawpaw"]

fruits.forEach(function(fruit){
    console.log("i love" + fruit);
})
fruits.forEach((fruit) => {
    console.log("i like" + fruit);
});

let arrOfNums = [1, 2, 3, 4, 5, 6,];
arrOfNums.forEach((num)=>{
    console.log(num * 2);
})

//Map method
let doubleNums = arrOfNums.map((num)=>{
    return num * 2
})
console.log(doubleNums)

let prices =[500, 1200, 880, 3000];
let pricesWithVat = prices.map(function(price){
    return price * 1.1;
});
console.log(prices)
console.log(pricesWithVat);

//Filter
const studentsScores = [22, 45, 67, 78, 62, 56, 73, 89, 48, 27]
const passingScores = studentsScores.filter(function(score){
    return score >=70
});
console.log(passingScores);

const failingScores = studentsScores.filter((score)=> score < 70);
console.log(failingScores) 

//Find

//find first student who scored above 70
let topStudent = studentsScores.find(s => s > 70);
console.log(topStudent);

//findindex
// let topStudentIndex = students.Scores.findIndex()

// let myNumbers = [10, 15, 20,25, 30, 35, 40, 45, 50];

// console.log(myNumbers[myNumbers.length -1]);
// myNumbers.shift()
// myNumbers.unshift();
// myNumbers.pop();
// myNumbers.unshift("5");

// myNumbers
// const add5 = myNumbers.filter(function(score){
//     return score > 25
// })
// const findMe = myNumbers.findIndex(function(scr){
//     return scr > 30
// })
// let num = myNumbers.map(function(p){
//     return p;
// });
//  myNumbers = [10, 15, 20,25, 30, 35, 40, 45, 50];
//  console.log(myNumbers)



let myNumbers = [10, 15, 20,25, 30, 35, 40, 45, 50];

//Display the first and last numbers
console.log(myNumbers[0])
console.log(myNumbers[8])

//Add 55 to the end of the array
myNumbers.push("55")
console.log(myNumbers)

//Remove the first number
myNumbers.shift()
console.log(myNumbers)

//Add 5 to the beginning
myNumbers.unshift("5")
console.log(myNumbers)

//use forEach()to print every number multiplied by 3
myNumbers.forEach(function(mul){
    console.log(mul * 3)
})

//use map() to create a new array containing every number multiplied by 2
let mapping = myNumbers.map((numbers)=>{
    return numbers * 2
})
console.log(mapping)

//use filter() to create an array containing only numbers greater than 25

const filter = myNumbers.filter((fil)=>{
    return fil > 25
})
console.log(filter)

//use find() to find the first number greater than 30
const find = myNumbers.find((find)=>{
    return find > 30
})
console.log(find)

//use findindex() to find the index of the first number greater than 30.
const findIndex = myNumbers.findIndex((ind)=>{
    return ind > 30
})
console.log(findIndex)

//display the final original array and its length
console.log(myNumbers)
console.log(myNumbers.length)




let stuDents = ["chioma", "bayo", "tobi", "jesse", "toba", "Shalom", "Joe"]
console.log(stuDents.length)
console.log(stuDents[2])
console.log(stuDents)

// console.log(stuDents.shift())
// console.log(stuDents.pop())

stuDents.forEach((student)=>{
    console.log(student + " is present")
})
let studentID = stuDents.map((student)=>{
    return student + "ID101"
})
console.log(studentID)

let examScore = [30, 67,68, 78, 79, 58 ,89, 54]

let passingScore = examScore.filter((score)=>{
    return score > 69
})
console.log(passingScore);

let myScores = [
    {name : "Amara", score : 45},
    {name : "Favour", score: 60},
    {name : "Bayo", score : 70},
    {name : "Dayo", score : 69},
    {name : "Timi", score : 74},
    {name : "Sade", score : 62},
]

let firstScores = myScores.find((score)=>{
    return score.score > 60
});
  console.log(firstScores)

  let cartPrices = [ 1500, 800, 2200, 450, 1000];

  let total = cartPrices.reduce((runningTotal, currentPrice)=>{
    return runningTotal + currentPrice
  })
  console.log(total)
  
