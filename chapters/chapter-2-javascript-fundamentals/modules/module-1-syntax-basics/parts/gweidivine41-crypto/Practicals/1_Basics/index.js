const name =  "Divine";
// name = "Paul";

const movieTItle = "The Matrix";
const anothermovieTitle = 'Interception';
// for number
// We can int or float -> numbers
const favNumber = 5;
const pi = 3.14;

console.log("TYPE OF FAVNUMBER:", typeof favNumber);
console.log("TYPE OF PI:", typeof pi);

let username=null;
console.log("username:", username);

if (username){
    console.log("Username is defined");
}
    else {
        console.log("Username is undefined")
    }


    // booleans, can either be true or false
    // naming conversion for booleans in js: isLoggedin, hasAccess, isAdmin
    // const login=true;

    // write a program that checks if a user is logged in and print a message accordingly

    
    const isLoggedIn = true;

    if (isLoggedIn){
        console.log("User is logged in");
    }
        else{
            console.log("User is not logged in")
        }

        console.log("Arithmetic operators");

        const a=10;
        const b=3;

        //start doing operations
        console.log('ADDITION OPERATION: (a+b): $(a+b)');
        console.log('SUBTRACTION OPERATION: (a-b): $(a-b)');
        console.log('MULTIPLICATION OPERATION: (a*b): $(a*b)');
        console.log('DIVISION OPERATION: (a/b): $(a/b)');

        // index of a -> a**b (Which means a^b)


        console.log("10 modulus 3 is", 10%3);

        let c=5;
        c=c+5;
        console.log("The new c is: ", c);
        c=c-5;
        console.log("The new c for decrement is: ", c);

        c=c+1;
        c=c++;
        console.log("The new c is ", c++)
        c=c-4;
        c=c--;
        console.log("The new c is ", c--);

        //Assigning operators
     let score = 100;
     console.log("Initial score: ", score);
     score=score+10;
     console.log("Score after addition: ", score);
     score=300;
     console.log("score after assignment: ", score);
     score=score-40;
     console.log("Score after subtraction: ", score);
     
     //COMPARISON OPERATORS IN JS
     //HELP MAKE DECISIONS BY COMPARING VALUES
     //ASSOGMEMTS VS COMPARISONS

     console.log("Comparison operators:");
     const value1=5;
     const value2='5';
     const isEqual=value1==value2;
     console.log("Is value1 equal to value2 (==)? ", isEqual);

     // TYPE CORRECTION IN JS
     //COMPARING VALUES WITH TYPES
     const isStrictlyEqual=value1===value2;
     console.log("is value1 equal to value2? (===)", isStrictlyEqual);

     // more of comparison operators
     const my_age=13;
     const required_age=18;
     const userInput="25";

     const isEligible=my_age>=required_age;
     console.log("Is user eligible? ", isEligible);
     //compare required age with userInput: no type corection
     //compare required age with userInput: with type correction
     //create a simple calculator ( that does +, -, *, /, %, **)
     //exercises
     //say the answer laud:
     //  1. null == undefined
     //  2. null === undefined

     const isEquivalent=my_age==userInput;
     console.log("is my age equivalent to the userInput?", isEquivalent);
     const isStrictlyEquivalent=my_age===userInput;
     console.log("is my age strictly equivalent to the userInput?",  isStrictlyEquivalent);

     const x = 5;
     const y = 10;
     console.log("Taking x and y to be respectively", x, y);

     const addition = x + y;
     console.log("The sum of x and y is ", addition);
     const subtraction = x - y;
     console.log("The difference between x and y is ", subtraction);
     const division = y / x;
     console.log("y divides x ", division ,"times");
     const multiplication = x * y;
     console.log("The product of x and y is ", multiplication);
     const remainder = y % x;
     console.log("The remainder when y is divided by x is ", remainder);
     const index = y ** x;
     console.log("The answer when y is raised to the power x is ", index);