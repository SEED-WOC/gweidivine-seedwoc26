let username = "gweidivine41-krypto";
let password = "incorrect";
let email = "divine40@gmail.com";
let age = 19;
let accountBalance = -5000;
let isEmailVerified = true;
let isPhoneVerified = false;
let loginAttempts = 2;
let daysSinceLastLogin = 10;

let errors = [];

if (username.length < 3 || username.length > 20) {
    errors.push("Password must be at least 8 characters");
}
    if (age < 13){
        errors.push("User must be at least 13 years old");
    }
        if (!email.includes("@")) {
            errors.push("Invalid email format");
        }


const isValid = errors.length === 0;

let status = "";

if (loginAttempts > 5 || accountBalance < -500) {
    status = "SUSPENDED";
}
    else if (daysSinceLastLogin >= 90){
        status = "INACTIVE";
    }
        else if (age < 18 && (!isEmailVerified || !isPhoneVerified)){
            status = "RESTRICTED";
        }
            else if (isValid && isEmailVerified && password.length >= 8){
                status = "ACTIVE";
            }
                else {
                    status = "PENDING";
                }

                let securityScore = 0;

                if (password.length >= 8) securityScore += 10;
                if (password.length >= 12) securityScore += 20;
                if (email.includes("@")) securityScore += 10;
                if (isEmailVerified) securityScore += 20;
                if (isPhoneVerified) securityScore += 20;
                if (loginAttempts <= 3) securityScore += 10;
                if (daysSinceLastLogin < 30) securityScore += 10;

                if (securityScore > 100) securityScore = 100;

                console.log("Validation Errors:", errors);
                console.log("Is Valid:", isValid);
                console.log("Account Status:", status);
                console.log("Security Score:", securityScore + "%");