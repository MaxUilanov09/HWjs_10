// 1
function countItems(array, condition) {
    let count = 0;
    for (const element of array) {
        if (condition(element)) {
            count++;
        }
    }
    return count;
}

const numbers = [1, 5, 8, 12, 3, 15, 7, 20];
const words = ['кіт', 'собака', 'миша', 'папуга', 'хомяк'];


const isEven = num => num % 2 === 0;
const isLarge = num => num > 10;
const isShort = word => word.length <= 3;


console.log('Парних чисел:', countItems(numbers, isEven));
console.log('Чисел більше 10:', countItems(numbers, isLarge));
console.log('Коротких слів:', countItems(words, isShort));



// 2
function Add(a, b) {
    return a + b;
}
function Sub(a, b) {
    return a - b;
}
function Mul(a, b) {
    return a * b;
}
function Div(a, b) {
    return (b === 0) ? console.error("Division by zero") : a / b; 
}
// в мене вони вже були 

function calculate(a, b, operation) {
    return operation(a, b);
}

console.log(calculate(10, 5, Add));      
console.log(calculate(10, 5, Sub)); 
console.log(calculate(10, 5, Mul)); 
console.log(calculate(10, 5, Div));
console.log(calculate(10, 0, Div));



// 3
function repeatMessage(times, messageCreator) {
    let result = '';
    for (let i = 0; i < times; i++) {
        result += messageCreator(i);
    }
    return result;
}

const letters = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ ';

const pseudoRandomLetter = idx => letters[parseInt((Math.pow(idx, 9) + Math.random() * 7) % letters.length)]

console.log(repeatMessage(20, pseudoRandomLetter));


// 4
function processMovies(movies, action) {
    for (let idx = 0; idx < movies.length; idx++) {
        const movie = movies[idx];
        action(movie, idx);
    }
}

function testA(movie, idx) {
    console.log(`Movie number ${idx + 1} is ${movie}`);
}

function testB(movie, idx) {
    console.log(`Movie ${movie} has ratings of ${Math.round(2 * 4.9 / (idx + 2) * 100) / 100}/5`);
}

processMovies(['Harry Potter and the philosopher stone', 'Armageddon', 'Interstellar', 'Inseption'], testA);
processMovies(['Harry Potter and the philosopher stone', 'Armageddon', 'Interstellar', 'Inseption'], testB);