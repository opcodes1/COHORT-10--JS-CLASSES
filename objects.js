let studentData = {
    name : "Ada",
    age : 20,
    course : "frontend Development",

}
console.log(studentData)

//accessing object properties
let student = {
    name : "Opara Emmanuel",
    age : 21,
    department : "Computer Engineering",
    isEnrolled : true
}
console.log(student)


let phone = {
    brand : "Iphone",
    model : "XR",
    price : 230000,
};

//Add a mew property
phone.color = "phantom black";
console.log(phone.color)

//Update an existing property
phone.price = 250000;
console.log(phone.price)

//Delete a property
delete phone.model;
console.log(phone.model);
console.log(phone)


//Object Destructuring
let employee = {
    name : "Opara Emmanuel",
    role : "Backend Developer",
    salary : 550000,
    city : "Lagos"
};

//without destructuring (long way)
let name1 = employee.name;
let role1 = employee.role;
let salary1 = employee.salary;
let city1 = employee.city;

console.log(name1);
console.log(role1);
console.log(salary1);
console.log(city1);

//with destructuring (short and cleaner way)
const {name, role, salary, city} = employee;

console.log(name)
console.log(role)
console.log(salary)
console.log(city)

//Rename while destructuring
const {name: fullName, role : jobRole} = employee;

console.log(fullName);
console.log(jobRole)

//practise

let human = {
    meal : "meat",
    time : "century",
    occupation : "hunters",
    habit : "cohabiting",
    flaws : "Greedy"
}



// console.log(human.meal)
// console.log(human.occupation)
// console.log(human.time)
// console.log(human.habit)
// console.log(human.flaws)
const {meal, time, occupation, habit, flaws} = human;
console.log(human.meal)

let Opara = {
    father : "Charles",
    mother : "Martina",
    maleChild : "Victor",
    femaleChild : "Otito",
}

const {father, mother, maleChild, femaleChild} = Opara;

console.log(Opara.father)
console.log(Opara.mother)
console.log(Opara.maleChild)
console.log(Opara.femaleChild)

Opara.lastBorn = "Shalom"
console.log(Opara.lastBorn)
Opara.cousin = "Oma"
console.log(Opara.cousin)

delete Opara.cousin
console.log(Opara)


let football = {
    winger : "Neymar",
    striker: "Ibrahimovic",
    midfielder : "Modric",
    defender : "Ramos",
    goalie : "Casillas",
    coach : "Allegri"
}

football.president= "Perez",
football.city =  "Spain"
console.log(football)
console.log(football.city)

delete football.coach 
console.log(football)

let {winger, striker, midfielder, defender, goalie, coach} = football;

console.log(football.winger)
console.log(football.coach)
console.log(football.city)
console.log(football.striker);
console.log(football.midfielder)
console.log(football.defender)
console.log(football.goalie)




let footballl = {
    wingerr : "Bale",
    strikerr: "Benzema",
    midfielderr : "Guti",
    defenderr : "Pique",
    goaliee : "Buffon",
    coachh : "Mourinho",
}
    let {wingerr, strikerr, midfielderr, defenderr, goaliee, coachh} = footballl;

    footballl.city = "Turin"
    console.log(footballl)
    footballl.president = "Laporta"
    console.log(footballl)
    delete footballl.city;
    console.log(footballl)


    