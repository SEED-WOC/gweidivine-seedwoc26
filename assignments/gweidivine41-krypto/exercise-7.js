let totalSpent = 600;
let monthsAsUser = 6;
let refferals = 4;
let isVerified = true;
let hasPremiumCode = true;

const premiumAccess = (totalSpent >= 500 && monthsAsUser >= 6) || (refferals >=3 && isVerified === true) || hasPremiumCode === true;

if (premiumAccess){
    console.log("You can access premium!");
}
    else{
        console.log("You can't access premium! Check if you have done the neccessities to access premium");
    }