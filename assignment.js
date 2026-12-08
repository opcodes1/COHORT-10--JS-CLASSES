
//Movie Ticket Pricing
let age = 11;
if(age < 12)
{
    console.log("Ticket fee is 1000naira" )
}
else if(age >= 12 && age <= 17)
{
    console.log("Ticket fee is 1500naira")
}
else
{
    console.log("Ticket fee is 2500naira")
}



//Temperature Checker
let temperature = 21;
if(temperature < 20){
    console.log("It's cold")
}
else if(temperature >= 20 && temperature <= 30 )
{
    console.log("The weather is warm")
}
else
{
    console.log("It's hot")
}

//Delivery Fee Calculator
let orderAmount = 50000;

if(orderAmount >= 50000)
{
    console.log("Free delivery")
}
else if(orderAmount >= 20000 && orderAmount <= 49999)
{
    console.log("1000 delivery fee")
}
else
{
    console.log("2000 delivery fee")
}


//Employee Salary Bonus
let salary= 50000;
let years = 4;
let bonus;

if(years >=10)
{
    bonus = salary * 0.20
    console.log(`Bonus is ${bonus}`)
}
else if( years >= 5 && years <=9)
{
    bonus = salary * 0.10
    console.log(`Bonus is ${bonus}`)
}
else
{
    console.log("No Bonus")
}


// Water Tank Status
let waterLevel = 81;
if(waterLevel >=0 && waterLevel <=20){
    console.log("Water level is low")
}
else if(waterLevel >=21 && waterLevel <=70 )
{
    console.log("Water level is moderate")
}
else
{
    console.log("Water tank is almost full")
}



//classwork

let gender = "male"

if (gender === "male"){
    console.log("you are male")
}
else if(
    gender === "male"
){
    console.log("you are female")
}
else(
    console.log("you are Trans")
)