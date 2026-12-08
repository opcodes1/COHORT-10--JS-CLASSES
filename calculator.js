function addition(num1,num2){
    return num1 + num2
}
console.log(addition(4,7))
console.log(addition(5,9))

function subtraction(num1,num2){
    return num1 - num2
}
console.log(subtraction(7,2))
console.log(subtraction(4,8))

function multiplication(num1, num2){
    return num1 * num2
}
console.log(multiplication(5,3))
console.log(multiplication(3,2))

const division = (num1, num2)=>{
    return num1 / num2
}
console.log(division(6,3))
console.log(division(8,2))

const squareRoot =(num1)=>{
    return Math.sqrt(num1)
}
console.log(squareRoot(25))

const squared = (num1)=>{
    return num1 * num1 
}
console.log(squared(8))


const grade =()=>{
    let score = 30;
    if (score >=70){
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
console.log(grade())

const students = ["Bola","Doyin", "Ahmed", "Bisi", "Charles"]

console.log(students.length)
console.log(students[3])
console.log(students[0])
console.log(students[students.length-1])