// function declaration = define a reusable block of code 
//                        that performs a specific task

/*
const numbers = [1, 2, 3, 4, 5];
const squares = numbers.map(square);
const cubes = numbers.map(cube);
const even = numbers.filter(evenNums);
const odd = numbers.filter(oddNums);
const total = numbers.reduce(totalNums);

console.log(squares);

function square(element){
    return Math.pow(element, 2);
}
function cube(element){
    return Math.pow(element, 3);
}
function evenNums(element){
    return element % 2 === 0;
}
function oddNums(element){
    return element % 2 !== 0;
}
function totalNums(accumulator, element){
    return accumulator + element;
}
*/


// function expressions = a way to define functions as
//                        values or variables


const numbers = [1, 2, 3, 4, 5];
const squares = numbers.map(function(element){
    return Math.pow(element, 2);
});
const cubes = numbers.map(function(element){
    return Math.pow(element, 3);
});
const even = numbers.filter(function(element){
    return element % 2 === 0;
});
const odd = numbers.filter(function(element){
    return element % 2 !== 0;
});
const total = numbers.reduce(function(accumulator, element){
    return accumulator + element;
})

console.log(total);

