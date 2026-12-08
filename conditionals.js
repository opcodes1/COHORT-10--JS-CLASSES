//if statement
let age = 20;
if(age>= 18){
console.log("you are an adult")
}
else{
console.log("you are a minor")
}

let score = 40;
if(score >=70){
    console.log("Grade A")
}
else if(score >=60 && score < 70){ //60-69
    console.log("Grade B")
}
else if(score >=50 && score < 60){ //50-59
    console.log("Grade C")
}
else{
    console.log("Grade F");
}

let signUpName = "Emmanuel";
let signUpPassword = "1234567";

if(signUpName === "Emmanuel" && signUpPassword === "1234567"){
    console.log(`welcome ${signUpName}`)
}
else if(signUpName!=="Emmanuel" || signUpPassword !=="1234567"){
    console.log("invalid credentials")
}
else{
    console.log("invalid credentials")
}

let votersCard = true;
let citizen = false;

if(votersCard && citizen){
    console.log ("you are eligibile to vote")
}
else if(!votersCard){
    console.log("Get a voter's card")
}
else if(!citizen)
{
console.log("Get a right citizenship")
}
else{
    console.log("you are not eligible to vote")
}

//child teenage adult self practise
let bola = 12;
let simbi = 14;
let adaeze = 20;

if(bola >=13 && bola <=19){
    console.log("Bola is a teenager")
}
else if(bola>=20){
console.log("Bola is an adult")
}
else{
    console.log("Bola is a child")
}
if(simbi >=13 && simbi <=19){
console.log("Simbi is a teenager")
}
else if(
 simbi >=20
){
console.log("Simbi is an adult")
}
else{
    console.log("simbi is a child")
}
if(adaeze >=13 && adaeze <=19){
    console.log("adaeze is a teenager")
}
else if(adaeze >=20){
    console.log("adaeze is an adult")
}
else{
    console.log("adaeze is a child")
}
    