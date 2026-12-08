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