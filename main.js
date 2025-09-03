// console.log("Hello World!");

// Объявление переменных

// Переменная в старом формате ES5
// var lessonTopic = "Учим JavaScript";
// console.log(lessonTopic);

// Переменные ES6 +
// let userName = "John";
// console.log(userName);

// userName = "Bill";
// console.log(userName);

// const birthYear = 1990;
// console.log(birthYear);

// Типы данных

// Строки
// const userName = "John";
// const lessonTopic = "Учим JavaScript";

// // Числа
// const birthYear = 1990;

// // Логические true и false
// const isMarried = true; // false

// Сложение переменных

// let x = 10;
// let y = 5;

// let result = x + y;
// console.log(result);

// console.log(x + y);

// Соединение строк - конкатенация

// let greeting = "Привет, ";
// let userName = "Пётр!";

// let result = greeting + userName;
// console.log(result)

// let userName = "Пётр";
// let greeting = "Привет, " + userName + "! Как дела?";
// console.log(greeting);

// Шаблонные строки
// let userName = "Юрий";
// let greeting = `Привет, ${userName}! Как дела?`;
// console.log(greeting);

// Управляющие конструкции
// Условия
// let x = 10;
// let y = 20;

// if ( x > y) {
//     console.log('X больше, чем Y');
// } else if (x == y) {
//     console.log('X = Y');
// } else {
//     console.log('X меньше, чем Y');
// }

// SWITCH CASE
// const mark = 5;
// switch (mark) {
//     case 1:
//         console.log('Вы плохо подготовились, вам Кол!');
//         break;
//     case 2:
//         console.log('Неудовлетворительно!');
//         break;
//     case 3:
//         console.log('Можно было и лучше!');
//         break;
//     case 4:
//         console.log('Хорошо, постарался!');
//         break;
//     case 5:
//         console.log('Молодец! Отлично!');
//         break;
//     default:
//     console.log('Такой оценки не существует!');
// }

// Массивы
// const fruit1 = "Яблоко";
// const fruit2 = "Груша";
// const fruit3 = "Слива";
// const fruit4 = "Апельсин";

// const fruits = ['Яблоко', 'Груша', 'Слива', 'Апельсин'];
// console.log(fruits[2]);

// Цикл for
// for (let i = 0; i < 10; i++) {
//     console.log('i = ' + i);
// }

// Обход массива с помощью цикла for
// const fruits = ["Яблоко", "Груша", "Слива", "Апельсин", "Виноград"];

// for (let i = 0; i < fruits.length; i++) {
//   console.log(fruits[i]);
// }

// Обход массива с помощью метода .forEach()
// const fruits = ["Яблоко", "Груша", "Слива", "Апельсин", "Виноград"];

// fruits.forEach(function (item, index) {
//     console.log(`Элемент с индексом ${index} = ${item}`);
// })

// Функции


// let userName = "Юрий";
// let greeting = `Привет, ${userName}! Как дела?`;
// console.log(greeting);

// function greeting (name){
//     console.log(`Привет, ${name}! Как дела?`);
// } 

// greeting('Юрий');
// greeting('Пётр');
// greeting('Алексей');

// function calculateSum (x, y){
//     let result = x + y;
//     return result;
// }

// let answer = calculateSum(1, 2);
// console.log(answer);

// let res = calculateSum(calculateSum(10, 20), calculateSum(30, 40));
// console.log(res);

// Функции function Declaration

// calculateSum(10, 15)

// function calculateSum (x, y){
//     let result = x + y;
//     console.log(result);
//     return result;
// }

// calculateSum(20, 25)

// Функции function Expression

// calculateSum(10, 15) - не сработает, будет ошибка

// let calculateSum = function(x, y) {
//     let result = x + y;
//     console.log(result);
//     return result;
// }

// calculateSum(20, 25)

// Объекты
// const petrName = 'Пётр';
// const petrAge = 28;
// const petrSpeciality = 'веб-дизайнер';
// const petrCity = 'Москва';

// function sayHi(name, city, age, speciality) {
//     console.log(`Привет, меня зовут ${name}, мне ${age} лет, я ${speciality} из города ${city}.`)
// }

// const petr = {
//     name: 'Пётр',
//     age: 28,
//     speciality: 'html coder',
//     city: 'Москва',
//     sayHi: function () {
//         console.log(`Привет, меня зовут ${this.name}, мне ${this.age} лет, я ${this.speciality} из города ${this.city}.`)
//     },
// };

// console.log(petr.name);

// petr.sayHi();

// Функция Конструктор - создание объекта (ES5)

// function Person(name, age, spec, city) {
//     this.name = name;
//     this.age = age;
//     this.spec = spec;
//     this.city = city;

//     this.sayHi = function () {
//         console.log(`Привет, меня зовут ${this.name}, мне ${this.age} лет, я ${this.spec} из города ${this.city}.`);
//     }
// }

// const petr = new Person('Пётр', 30, 'веб-дизайнер', 'Самара');
// console.log(petr);

// const mary = new Person('Мария', 35, 'инженер', 'Новосибирск');
// console.log(mary);

// Классы ES6

class Person {
    constructor (name, age, spec, city) {
        this.name = name;
        this.age = age;
        this.spec = spec;
        this.city = city;
    }
    sayHi () {
        console.log(`Привет, меня зовут ${this.name}, мне ${this.age} лет, я ${this.spec} из города ${this.city}.`);
    }
}

const petr = new Person('Пётр', 30, 'веб-дизайнер', 'Самара');
petr.sayHi()