//Створити масив з трьох чисел. Змінити значення другого елемента масиву на 10.
const num = [3, 6, 5];
num[1] = 10;
console.log(num);

// Створити масив із трьох рядків. Додати до масиву ще одну рядків.
const str = ["fortnan", "sigma", "natural"];
str[3] = "natural";
console.log(str);

//Створити скрипт який поверне суму всіх чисел в масиві
const sum = [5, 9, 2, 4];
let total = 0;
for (const elem of sum) {
    total += elem;
}
console.log(total);

// Створити масив з 5-ти чисел. Вивести на екран всі елементи масиву за допомогою циклу for.
const numbers = [1, 2, 3, 4, 5];
for (let i = 0; i < numbers.length; i++) {
    console.log(numbers[i]);
}

//Створити масив із 5-ти рядків. Вивести на екран кожен рядокз масиву, який містить більше 5-ти символів.
const names = ["pavlo", "nazar", "mama", "energi", "boom"];
for (const elem of names) {
    if (elem.length >= 5) {
        console.log(elem);
    } else {
        continue;
    }
}

// Створити масив з 10-ти чисел. Знайти та вивести на екран максимальне значення з масиву.
const numArray = [23, 34, 67, 20, 80, 2000, 60000, 900000, 5000000, 1];
let max = numArray[0];
for (let i = 0; i < numArray.length; i++) {
if (max < numArray[i]) {
    max = numArray[i];
}
}
console.log(max);  


// Створити масив з 10-ти чисел. Знайти всі парні числа в масиві та вивести їх на екран.
const array = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
for (const elem of array) {
    if (elem % 2 === 0) {
        console.log(elem);
    } else {
        continue;
    }
}