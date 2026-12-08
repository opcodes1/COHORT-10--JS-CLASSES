// //parameters are expected values while arguments are values
// //functions without params

// function add(){
//     let a = 10
//     let b = 20
//     let c = a + b
//     console.log(c)
// }
// add()

// //function with params
// function add2(a,b){
//     let c = a + b
//     console.log(c)
// }
// add2(10 , 7)
// add2(7 , 5)

// function displayName(name){
//     console.log(`Hello ${name}`)
// }
// displayName("Esther")
// displayName("Adebimpe")
// displayName("Gift")
// displayName("Michelle")
// displayName("Opara")
















//  //classwork
// function multiplication (a, b){
//     let c = a * b
//     console.log(c)
// }

// multiplication(2, 5)


// function subtraction (a, b){
//     let c = a - b
//     console.log(c)
// }

// subtraction ( 6, 4)

// function division (a, b){
//     let c = a / b
//     console.log(c)
// }

// division ( 6, 2)

// function modulus ( a, b){
//     let c = a%b
//     console.log(c)
// }
// modulus( 10, 5)


// //practice

// function submit (a , b){
//     let result = a + b;
//     console.log(`The addition gives: ${result}`)
// }

// submit(3, 3)
// submit(8, 2)

// function submit1 ( x, y){
//     let answer = x * y
//     console.log (answer)
// }
// submit1(5, 2)
// submit1(4 , 3) 

// //return in function

// function greet(name){
//     console.log(name)
//     return `Welcome to our site dear ${name}`
// }

// console.log(greet("Esther"))
// console.log(greet("Emmanuel"))
// console.log(greet("Shalom"))


// function ageChecker(age){
//     if(age>=18){
//         return "You be Egbon"
//     }
//     else{
//         return "Small pikin"
//     }
// }
// console.log(ageChecker(14))
// console.log(ageChecker(16))
// console.log(ageChecker(18))
// console.log(ageChecker(24))


// //function declaration
// function greet(name){
//     console.log(name)
//     return `Welcome to our site dear ${name}`
// }

// //function Expression
// const greeting = function(name){
//     return "Hi" + name
// }
// //Regular
// function multiply (a,b){return a * b;};

// //Expression
// const multiply2 = function(a,b){return a * b;};

// //Arrow
// const multiply3 = (a, b) => {return a * b};


// //practice

// function subract (x, y){
//   let container = y - x
//   console.log(container)
// }
// subract (3,4)
// subract (4, 8)

// function add (c,d){
//     let cont = c + d;
//     console.log(`Added values : ${cont}`)
// }

// add (4,5)
// add (10, 20)


// function calculateSum(num1, num2){
//     return num1 + num2
// }
// console.log(calculateSum(3,4))

// function calculateMul(num1, num2){
//     return num1*num2
// }
// console.log(calculateMul(3,3))

// //Anonymous Functions
// const sumValue = function (num1, num2){
//     return num1 + num2
// }
// console.log(sumValue(6,7))

// //Default parameters
// function greetings(name = "Guest"){
//     console.log("Hello,"+ name + "!")
// }
// greetings()
// greetings("Anna")

// function hail(name ="echo"){
//     console.log("My Oga"+"!"+"you sabi," + name)
// }
// hail();
// hail("The Game")

// function mystery(a, b =3){
//     return a*b;
// }
// console.log(mystery(4));

// //Arrow Functions
// const hailing = (name) =>{
//     console.log("Hello,"+name+ "!")
// }
// hailing("Adaeze")

// const boyChild = (name)=>{
    
//     console.log("Hello" + name +"Welcome boychild")
// }
// boyChild("Emmanuel")

// const only17 = (name)=>{
//     console.log("Hi"+ name + "You are only 17")
// }
// only17("Taylor Swift")

// const hello = ()=>{
//     console.log("Hello")
// }


// const hi = name => console.log("Hello,"+ name)
// hi("Emmanuel")

// const calculateArea = (width, height)=>{
//     const area = width * height
//     return area;
// }

// console.log(calculateArea(5,3));

// const areaOfcircle = (p, radius)=>{
//    const formulae = p * radius
//    return formulae
// }
// console.log(areaOfcircle(3.142, 2))


// let multiplyer = (a,b = 1)=> a*b;
// console.log(multiplyer(5));
// console.log(multiplyer(5,2))

// function greet(){
//     let message = "Hello, local scope"
//     console.log(message);
// }
// greet()

//live Classes on Arrow fn 
const multiply3 = (a,b) =>{return a*b};
//arrow functions with one line
const oneLine =(name) => `Hi!! ${name}`
//arrow functions with one parameter
const double = num =>num *2;

console.log(multiply3(4,5))
console.log(oneLine("Samuel"))
console.log(double(4))



const grader = (score)=>{
    if(score >=70){
        return "Grade A"
    }
    else if(score >=50){
        return "Grade B"
    }
    else if(score >=30){
        return "Grade C"
    }
    else{
        return "Grade F"
    }
}

console.log(grader(75))
console.log(grader(2))
console.log(grader(20))
console.log(grader(70))

//Global scope
let schoolfees;
const payfees =()=>{
    schoolfees = 5000
    return schoolfees
}
console.log(payfees())
console.log("this is school fees"+ schoolfees)

//Local scope
const payfees2 = ()=>{
    let schoolfees2 = 5000
    return schoolfees2
}
console.log(payfees2())

// write the same line of code over and over again to get it
