const isLoggedIn=true;
const hasPermission=false;
const isAdmin=true;
const age=25;

const isLoggedInAndAdmin=isLoggedIn && isAdmin;

console.log("Logged in and has permission:", isLoggedInAndAdmin);

if(isLoggedInAndAdmin){
    console.log("Welcome, Admin!");
    console.log("Edit user files...");
}

const isLoggedInAndCanAccessAResource = isLoggedIn && hasPermission;

if(isLoggedInAndCanAccessAResource){
    console.log("User can acces a resource");
}

const userIsGreaterThan18OrUserIsAnAdmin = age>=18 || isAdmin;

if (userIsGreaterThan18OrUserIsAnAdmin){
    console.log("User is greater than 18 or is an Admin");
}
const isNOtLoggedIn = !isLoggedIn;

if (isNOtLoggedIn){
    console.log("User is not logged in");
}