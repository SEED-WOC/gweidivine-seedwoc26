const isLoggedIn = true;
const isAdmin = true;
const verified = true;
const experience = 0;
const specialist = false;

const canAccessTheAdminPanel = isLoggedIn === true && isAdmin === true && verified === true && (specialist || experience >=5);

if (canAccessTheAdminPanel){
    console.log("Welcome, Admin!");
}
    else {
        console.log("You need 5+ years experience or special privileges!");
    }