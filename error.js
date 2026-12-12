try{
    //code that might fail goes here
    let result = 10/0;
    console.log(result);
    undefinedFunction(); //This will cause an error;
    console.log("This line will Not run");
}
catch (error){
    //This runs ONLY if something goes wrong
    console.log("An error occurred: " + error.message)
}
console.log("The Program continues here")





function registerStudent(name, age){
    try{
        if( !name || name.trim()=== ""){
            throw new Error ("Name cannot be empty")
        }
        if ( age < 16 || age > 60){
            throw new Error ("Age must be between 16 and 60. Got: "+ age);

        }
        console.log("Student registered: " + name + ",Age:" + age)

    }
catch (error){
    //This runs ONLY if something goes wrong
    console.log("An error occured: " + error.message);
    console.log("Error name is : " + error.name);
    console.log("Error stack trace: " + error.stack);
}

console.log("The program continues here.")

}

//Custom errors
function registerStudent(name, age){
}
registerStudent ("Bola Okafor", 22); //Student registered
registerStudent("", 22);            //Registration failed
registerStudent("Kemi", 12);        //Registration failed


//not complete code