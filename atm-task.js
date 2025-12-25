/*
================================================
 JavaScript Practical Exam — ATM System
 Rules:
 - Plain JavaScript only (no libraries)
 - Do NOT change the given object structure
 - Use console.log for output
 - Code must run without errors
================================================
*/

// ===============================
// GIVEN DATA (DO NOT MODIFY)
// ===============================
const atmAccount = {
    owner: "Nugo Natroshvili",
    pin: 1234,
    balance: 500,
    dailyLimit: 400,
    failedAttempts: 0,
    isLocked: false,
    transactions: []
};

// ===============================
// TASK 1 — AUTHENTICATION
// ===============================
// Write authenticate(account, enteredPin)
//
// Rules:
// - If account is locked → return false
// - If PIN correct → reset failedAttempts, return true
// - If PIN incorrect → increase failedAttempts
// - Lock account after 3 failed attempts

function authenticate(account, enteredPin) {
    if (account.isLocked===true){
        console.log("Account is locked");
    }
    if (enteredPin===atmAccount.pin){
        atmAccount.failedAttempts=0;
        console.log("pin correct,successfully logged in");
    }
    if (enteredPin!==atmAccount.pin){
        atmAccount.failedAttempts++;
        console.log("wrong pin,please try again");
    }
    if (atmAccount.failedAttempts===3){
        atmAccount.islocked=true;
        console.log("your account has been locked");
    }
}

// ===============================
// TASK 2 — CHECK BALANCE
// ===============================
// Write checkBalance(account)
// Return current balance

function checkBalance(account) {
    console.log("current balance: "+account.balance);
}

// ===============================
// TASK 3 — DEPOSIT MONEY
// ===============================
// Write deposit(account, amount)
//
// Rules:
// - amount must be positive number
// - update balance
// - store transaction:
//   { type: "DEPOSIT", amount: <amount> }
// - return updated balance

function deposit(account, amount) {
    if (amount<=0){
        console.log("amount must be positive")
    }
    if (amount>0){
        atmAccount.balance=atmAccount.balance+amount;
        console.log("Your balance is "+atmAccount.balance);
        atmAccount.transactions.push({type:"DEPOSIT",amount:amount})
    }
}

// ===============================
// TASK 4 — WITHDRAW MONEY
// ===============================
// Write withdraw(account, amount)
//
// Rules:
// - amount must be positive
// - cannot withdraw more than balance
// - cannot exceed dailyLimit (sum of withdrawals per day)
// - update balance
// - store transaction:
//   { type: "WITHDRAW", amount: <amount> }
// - if invalid → return "Transaction failed"

function withdraw(account, amount) {
    if (amount<=0){
        console.log("amount must be positive")
    } else if (amount>atmAccount.balance){
        console.log("You don't have enough funds")
    } else if (amount>atmAccount.dailyLimit){
        console.log("You are out of the daily limit")
    } else{
        atmAccount.balance=atmAccount.balance-amount;
        console.log("successfully withdrawn,your current balance is "+atmAccount.balance);
        atmAccount.transactions.push({type:"WITHDRAW",amount:amount})
    }

}

// ===============================
// TASK 5 — DAILY LIMIT CALCULATION
// ===============================
// Write getTodayWithdrawTotal(account)
// Return total amount withdrawn today

function getTodayWithdrawTotal(account) {
    let totalToday=0;
    for (let i=0;i<atmAccount.transactions;i++){
        if (atmAccount.transactions[i].type==="WITHDRAW"){
            totalToday=totalToday+atmAccount.transactions[i].amount;
        }
    }
    console.log(totalToday);
}

// ===============================
// TASK 6 — TRANSACTION HISTORY
// ===============================
// Write printTransactions(account)
//
// Output format:
// 1. DEPOSIT: +200
// 2. WITHDRAW: -100

function printTransactions(account) {
    let totalWithdraw=0
    let totalDeposit=0
    for (let i=0;i<atmAccount.transactions;i++){
        if (atmAccount.transactions[i].type==="WITHDRAW"){
            totalWithdraw=atmAccount.transactions[i].amount;
        } else if (atmAccount.transactions[i].type==="DEPOSIT"){
            totalDeposit=atmAccount.transactions[i].amount;
        }
    }
    console.log("DEPOSIT: +"+totalDeposit);
    console.log("WITHDRAW: +"+totalWithdraw);
}

// ===============================
// TASK 7 — LAST N TRANSACTIONS
// ===============================
// Write printLastTransactions(account, count)
//
// Print last <count> transactions
// If count > available, print all

function printLastTransactions(account, count) {
    if (count<atmAccount.transactions.length){
        for (let i=atmAccount.transactions;count!==0;count--){
            console.log(atmAccount.transactions[i]);
    }
    } else if (count>atmAccount.transactions.length){
        for (let i=atmAccount.transactions;i!==0;i--){
            console.log(atmAccount.transactions[i]);
        }
    }
}

// ===============================
// TASK 8 — ATM FLOW
// ===============================
// Write atmMenu(account, pin)
//
// Flow example:
// - authenticate
// - show balance
// - deposit
// - withdraw
// - show balance
// - print transactions

function atmMenu(account, pin) {
    authenticate(atmAccount,1234);
    checkBalance(account);
    deposit(account,500)
    withdraw(account,300)
    getTodayWithdrawTotal(account)
    printTransactions(account,1);
    printLastTransactions(account,2);
}

// ===============================
// TEST AREA (DO NOT MODIFY)
// ===============================
atmMenu(atmAccount, 1234);