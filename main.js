//1
let age = prompt('Введіть ваш вік');
if (age < 18) {
    alert('Доступ заборонено');
} else if (age >= 18 && age < 60) {
    alert('Доступ дозволено');
} else {
    alert('Рекомендується відпочинок');
}

//2
let num1 = prompt('Введіть перше число');
let num2 = prompt('Введіть друге число');
let operation = prompt('Введіть операцію (+, -, *, /)');
switch (operation) {
    case '+':
        alert('Результат: ' + (num1 + num2));
        break;
    case '-':
        alert('Результат: ' + (num1 - num2));
        break;
    case '*':
        alert('Результат: ' + (num1 * num2));
        break;
    case '/':
        alert('Результат: ' + (num1 / num2));
        break;
    default:
        alert('Невідома операція');
}

//3
for (let i = 1; i <= 50; i++) {
    if (i % 2 === 0) {
        console.log(i);
    }
}

//4
let sum = 0;
for (let i = 1; i <= 100; i++) {
    sum += i;
}
console.log(sum)

//5
while (true) {
    let input = prompt('Для виходу введіть "вихід"');
    if (input === 'вихід') {
        break;
    }
}

//6
function isPrime(n) {
    if (n <= 1) return false;
    for (let i = 2; i < n; i++) {
        if (n % i === 0) return false;
    }
    return true;
}
alert(isPrime(11));

//7
function reverseString(str) {
    let reversed = '';
    for (let i = str.length - 1; i >= 0; i--) {
        reversed += str[i];
    }
    return reversed;
}
alert(reverseString('JavaScript'));

//8
function getFactorial(n) {
    if (n === 0) return 1;
    return n * getFactorial(n - 1);
}
alert(getFactorial(5));

//9
let randomNumber = Math.floor(Math.random() * 100) + 1;
let userNumber
while (userNumber !== randomNumber) {
    userNumber = parseInt(prompt('Вгадайте число від 1 до 100'));
    if (userNumber < randomNumber) {
        alert('Загадане число більше');
    } else if (userNumber > randomNumber) {
        alert('Загадане число менше');
    } else {
        alert('Вітаємо! Ви вгадали число.');
    }
}