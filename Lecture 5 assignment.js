const prompt = require('prompt-sync')();

let people = ["Greg", "Mary", "Devon", "James"]
let n = people[0]

//LOOP OF PEOPLE

// for(let i = 1; i<5; i++){

//     console.log(n)

//     n = people[0+i]

// }

//____________________________________

//REMOVE GREG

// people.splice(0, 1)

// console.log(people)

//____________________________________

//REMOVE JAMES

// people.splice(2, 1)
    
// console.log(people)

//_____________________________________

//ADD MATT

// people.unshift("Matt")

// console.log(people)

//_____________________________________

//ADD YOUR NAME

// people.push("Daunevin")

// console.log(people)

//_____________________________________

//COPY W/O MATT AND MARY

// let copyPeople = people.slice(2)

// console.log(copyPeople)

//_____________________________________

//FIND MARY AND FOO

// console.log(people.indexOf("Mary"))

// console.log(people.indexOf("Foo"))

//____________________________________

//REMOVE DEVON ADD ELIZABETH AND ARTIE

// people.splice(2, 1)

// people.splice(2, 0, "Elizabeth", "Artie")

// console.log(people)

//____________________________________

let withBob = people.splice(4, 0, "Bob")

console.log(withBob)