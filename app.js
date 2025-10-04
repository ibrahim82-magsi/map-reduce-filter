// 🗺️ map() Practice Questions

// Double each number

// const numbers = [2, 4, 6, 8];

// let doubledNumbers = numbers.map((item)=>{
//     return item * 2
// });


// ➤ Create a new array with each number doubled.

// Convert to uppercase



// ➤ Return a new array with all fruits in uppercase.



// const fruits = ["apple", "banana", "mango"];

// let uppercase = fruits.map((item)=>{
//     return item.toUpperCase()
// })




// Find squares

// const nums = [1, 3, 5, 7];


// // ➤ Return a new array with squares of each number.


// let sqNums = nums.map((items)=>{
//     return items ** 2
// })



// Add “Mr.” before each name



// ➤ Add "Mr. " before each name.



// const names = ["Ali", "Bilal", "Hassan"];


// let accName = names.map((item)=>{
//     return ` Mr. ${item}`  
// })





// // Convert Celsius to Fahrenheit
// const celsius = [0, 10, 20, 30];


// // ➤ Convert each temperature to Fahrenheit using the formula (C * 9/5) + 32.


// let Fahrenheit = celsius.map((val)=>{

//     return (val * 9/5) + 32
// })




// 🔍 filter() Practice Questions

// Even numbers only



// ➤ Return only even numbers.

// const numbers = [1, 2, 3, 4, 5, 6];

// let evenNum = numbers.filter((even)=>{
//     return even % 2 === 0 
// })

// Ages greater than 18



// ➤ Return only ages greater than 18.
// const ages = [12, 25, 17, 30, 19];

// let greaterAge = ages.filter((val)=> val > 18 )

// Words longer than 5 letters



// ➤ Return only words with more than 5 letters.

// const words = ["pen", "computer", "sun", "elephant"];

// let longerWords = words.filter((val)=> val.length > 5)





// // Positive numbers only
// const nums = [-2, 5, -7, 10, 3];
// ➤ Return only positive numbers.

// let posNum = nums.filter((val)=> val > 0 )



// Words starting with “A”

// const cities = ["Lahore", "Islamabad", "Amsterdam", "Ankara"];
// // ➤ Return only words starting with the letter “A”.

// let StartA = cities.filter((names) => names.startsWith("A"))




// 🔁 forEach() Practice Questions

// Print each element

// const items = ["pen", "pencil", "eraser"];
// ➤ Print each element in the console.
// let pElements = items.forEach((val)=>  console.log(val));
// Welcome each name


// const names = ["Ali", "Sara", "Khalid"];


// ➤ Print “Hello, name!” for each.

// let greeting = names.forEach((val)=>{
//     console.log(`hello, ${val}!`);
    
// })
// Square each number

// const numbers = [1, 2, 3, 4];


// ➤ Print the square of each number.

// let sqNums = numbers.forEach((val)=>{
//     console.log(val ** 2);
    
// })


// Print index + value

// const fruits = ["apple", "banana", "grape"];


// let vFruits = fruits.forEach((val, idx)=>{
//     console.log(val, idx);
    
// })

// ➤ Print “Index 0: apple” etc.

// Calculate total sum

// const numbers = [5, 10, 15];
// sum = 0
// numbers.forEach((val)=>{
//     sum +=  val;
// })

//     console.log(sum);



// ➤ Use forEach() to calculate and print the total sum.

// ➕ reduce() Practice Questions

// Find total sum

// const numbers = [10, 20, 30, 40];


// let sum = numbers.reduce((res, curr) => {
//     return res + curr
// })

// ➤ Find the sum using reduce().




// Find largest number

// const nums = [4, 9, 1, 7, 3];



// ➤ Return the largest number.

// let largestNum = nums.reduce((prev, curr)=>{
    // return prev > curr ? prev: curr
// })
// Count item frequency

// const fruits = ["apple", "banana", "apple", "orange", "banana"];


// ➤ Count how many times each fruit appears.

// let frequency = fruits.reduce((prev, curr)=>{
//     if(prev[curr]){
//         prev[curr] += 1
//     }else{
//         prev[curr] = 1
//     }
//     return prev
// }, {}) 

// Find total cost

// const prices = [100, 250, 50, 300];


// ➤ Add them all to get total cost.

// let total = prices.reduce((prev, curr)=>{
//     return prev + curr 
// });


// Join words into a sentence

const words = ["JavaScript", "is", "fun"];


// ➤ Combine into one string: "JavaScript is fun".


let sentence = words.reduce((item, curr) =>{
    return item + " " + curr;
    
})

console.log(sentence);
