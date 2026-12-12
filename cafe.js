// Step 1: Corner Cafe opening message
console.log("Corner Cafe is open");

// Step 2: Order details in variables (const for fixed values, let for values that will change)
const cafeName = "Corner Cafe";
const customer = "Nino";
const drink = "Latte";
let cupCount = 1;
let totalPrice = 6;
let isPaid = false;

// Step 3: Order card using + concatenation
console.log("Customer: " + customer);
console.log("Order: " + cupCount + " x " + drink);
console.log("Total: " + totalPrice + " GEL");
console.log("Paid: " + isPaid);

// Step 4: Checking data types in one console.log
console.log(typeof customer, typeof cupCount, typeof isPaid);

// Step 5: Same 4 lines rewritten using template literals
console.log(`Customer: ${customer}`);
console.log(`Order: ${cupCount} x ${drink}`);
console.log(`Total: ${totalPrice} GEL`);
console.log(`Paid: ${isPaid}`);

// Bonus 1 (Setup before Step 6 changes): Capturing orderLine while cupCount is still 1
const orderLine = `Order: ${cupCount} x ${drink}`;

// Step 6: Order changes — Nino ordered 1 more cup (+6 GEL) and paid for the order
cupCount = cupCount + 1;
totalPrice = totalPrice + 6;
isPaid = true;

console.log("--- after changes ---");
console.log(`Order: ${cupCount} x ${drink}`);
console.log(`Total: ${totalPrice} GEL`);
console.log(`Paid: ${isPaid}`);

// Step 7: Full visual receipt built with a multi-line template literal (all data from variables)
console.log(`
============================
        ${cafeName}
============================
Customer:  ${customer}
Order:     ${cupCount} x ${drink}
Total:     ${totalPrice} GEL
Paid:      ${isPaid}
============================
      Thank you, ${customer}!
`);

// Bonus 1 (Output & Explanation):
// 1 cup ("Order: 1 x Latte") was printed because template literals evaluate variables at the exact moment the string is created (before cupCount changed to 2).
console.log(orderLine);

// Bonus 2: Phone number (string) vs Table number (number)
// phone is a string because phone numbers are identifiers (we don't do math with them and leading zeros/symbols like +995 must stay intact), while tableNumber is a number because it represents a numeric count/order.
const phone = "+995555123456";
const tableNumber = 7;
console.log(typeof phone, typeof tableNumber);
