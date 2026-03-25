let purchase = 500;
let member = true;
let vipMember = true;
let holiday = true;

let discount = 0;

if (purchase > 500 || vipMember) {
    discount = 0.15;
} 
    else if (purchase > 250 && member) {
        discount = 0.10;
        } 
            else if (purchase > 100) {
                discount = 0.05;
            }

             if (holiday) {
                discount += 0.05;
                }

let finalPrice = purchase - (purchase * discount);

console.log("Original Price = $", purchase);
console.log("Discount = ", discount * 100 + "%");
console.log("Final Price = $", finalPrice);