class Account {

    balance = 1000;

    seeBalance() {
        return this.balance;
    }
}


class User extends Account {

    deposit(amount) {

        this.balance += amount;

    }

    withdraw(amount) {

        if (amount > this.balance) {
            return "Insufficient Balance!";
        }

        this.balance -= amount;

        return "";
    }

}


const user = new User();


const amount = document.getElementById("amount");
const balance = document.getElementById("balance");
const error = document.getElementById("error");


document.getElementById("depositBtn").addEventListener("click", function () {

    error.innerText = "";

    let money = Number(amount.value);

    if (money <= 0) {
        error.innerText = "Please enter a valid amount.";
        return;
    }

    user.deposit(money);

    amount.value = "";

    balance.innerText = "Balance : ******";

});


document.getElementById("withdrawBtn").addEventListener("click", function () {

    error.innerText = "";

    let money = Number(amount.value);

    if (money <= 0) {
        error.innerText = "Please enter a valid amount.";
        return;
    }

    let message = user.withdraw(money);

    if (message != "") {
        error.innerText = message;
        return;
    }

    amount.value = "";

    balance.innerText = "Balance : ******";

});


document.getElementById("balanceBtn").addEventListener("click", function () {

    error.innerText = "";

    balance.innerText = "Balance : $" + user.seeBalance();

});