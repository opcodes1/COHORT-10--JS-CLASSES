for (let i=1; i<=5; i++){
    console.log(i)
}

for (let j=0; j<=12; j++){
    console.log(j)
}

for (let x=0; x<=20; x++){
    console.log(`2 times ${x} = ${x * 2} `)
}

//primitive and non primitive data types learn it

let arrayOFNames =["Esther", "John", "Emmanuel", "titi"]
console.log(arrayOFNames[0])
console.log(arrayOFNames[1])
console.log(arrayOFNames[2])
console.log(arrayOFNames[3])
console.log(arrayOFNames.length)
console.log(arrayOFNames)

for(let names= 0; names < arrayOFNames.length; names++){
    console.log(arrayOFNames[names])
}

//Array of cars practise
let arrayOfCars =["Toyata", "Camry", "Benz", "Hillux", "Ferrari", "Bugatti"]


for (let cars = 0; cars < arrayOfCars.length; cars++){
    console.log(arrayOfCars[cars])
}

//Array of snacks practice
let arrayOfSnacks = ["Doughnuts", "Buns", "Fishpie", "Eggrolls", "Sausage", "Hotdog", "Shawarma", "Chickenpie", "Meatpie"]

for (let snacks = 0; snacks < arrayOfSnacks.length; snacks++){
    console.log(arrayOfSnacks[snacks])
}

//Array of Phones practice

let arrayOfPhones = ["Itel", "Blackberry", "Iphone", "Samsung", "Infinix", "Nokia", "Huawei"]

for (let phones=0; phones < arrayOfPhones.length; phones++){
    console.log(arrayOfPhones[phones])
}

//array of food in class

let arrayOfItems =["Rice", "Beans", "Garri", "Yam"]

for(let items = 0; items < arrayOfItems.length; items++){
    console.log(`I need ${arrayOfItems[items]}`)
}


//While loops - as long as a condition is true keep running it

let attempts = 0;
while(attempts < 3){
    console.log("Attempt number: " + (attempts +1));
    attempts++;
}

let num = 1
while (num <=5){
    console.log(num);
    num++
}

let number = 10;
while(number >=0){
    console.log(number)
    number--
}

let count = 1
while(count <=12 ){
    console.log(`5 x ${count} = ${5 * count}`)
    count++
}

let students = ["Esther", "John", "Emmanuel", "titi", "Clinton"]

let i = 0;
while(i < students.length){
    console.log(students[i])
    i++
}



//practise forn quiz

let ticket = "valid"
ticket = "free";
ticket = "valid"

if(ticket === "valid"){
 console.log("No Entry")
}
else{
    console.log("Enter")
}
