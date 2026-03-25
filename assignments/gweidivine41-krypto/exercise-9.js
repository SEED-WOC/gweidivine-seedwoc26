let age = 26;
let income = 50000;
let creditScore = 700;

const meetsMinimum = age >= 21 && income >= 30000 && creditScore >= 600;

let status = "";
let rate = 0;

if (!meetsMinimum) {
    status = "Rejected";

    if (age < 21) {
        console.log("Rejected: Age must be at least 21");
    } else if (income < 30000) {
        console.log("Rejected: Income must be at least $30,000");
    } else if (creditScore < 600) {
        console.log("Rejected: Credit score must be at least 600");
    }

} else {
    if (income >= 80000 || (creditScore >= 750 && age >= 25)) {
        rate = 3;
    } else if (creditScore >= 650 && income >= 40000) {
        rate = 5;
    } else {
        rate = 7;
    }

    status = "Approved";

    console.log("Status:", status);
    console.log("Interest Rate:", rate + "%");
}
