let folder = ["movies", "pictures", "files", "Games"]

const action = folder.filter((fol)=>{
    if(folder[0] === "movies"){
        return fol
    }

})

console.log(action)

let school = ["st gregs", "st saviours", "Aguda grammar", "community grammer"]

school.forEach((sch)=>{
    console.log("my school is," + sch)
})

const mapping = school.map((list)=>{
    return "he doesnt like," + list
})
console.log(mapping)

console.log(school[3])
console.log(school.length)
console.log(school)


school.pop();
console.log(school)
school.push("Avalon schools")
console.log(school)
school.unshift("Baruch schools");
console.log(school)
school.shift()
console.log(school)


let grades = [86, 65, 45, 76, 48, 37, 25, 46 ,39,79, 89]

let passingGrade = grades.filter((score)=>{
    if(score >= 70){
     return score
    }
    else{
     return score
    }
    
})
console.log(passingGrade)

let scores = [40, 56, 68, 37, 205, 78, 57, 56, 28, 79, 202, 75, 100, 36666, 3562, 214]

const findScore = scores.find((num)=>{
    return num > 200 ;
})
console.log(findScore)


let medScores = ["gloria", "Emmanuel", "Jesse", "Chilaka", "saviour", "lucy", "ntebri", "Atte"]

let firstQuizzer = medScores.find((num)=>{
    
})
