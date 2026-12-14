// In maths,a percentage is a number or ratio that can be expressed as a fraction of 100.


// // 10% of 80

// let percentage = 10;
// let number = 80;
// let result = (percentage / 100) * number;
// console.log(result); // Output: 8


// // 20% of 150

// percentage = 20;
// number = 150;
// result = (percentage / 100) * number;
// console.log(result); // Output: 30



// 12% of 500

// let percentage = 12;
// let number = 500;
// let result = (percentage / 100) * number;
// console.log(result); // Output: 60

//==========================================

//comparing two numbers on the basis of their value percentage, just assume you are given two numbers and we need to find the percent of first number in comparison to another number.

// // 20 is what percent of 80

// let part = 20;
// let whole = 80;
// let percentage = (part / whole) * 100;
// console.log(percentage); // Output: 25

// // 30 is what percent of 90

// part = 30;
// whole = 90;
// percentage = (part / whole) * 100;
// console.log(percentage.toFixed(2)); // Output: 33.33

// // 50 is what percent of 200

// part = 50;
// whole = 200;
// percentage = (part / whole) * 100;
// console.log(percentage.toFixed(2)); // Output: 25.00


//==========================================

// specific percentage is given of a number find the original number. For this approach we will assume the original number to be X. 

// 40% of a number is 50. find the original number 

// let percentage = 40;
// let part = 50;
// let whole = (part * 100) / percentage;
// console.log(whole); // Output: 125





//==========================================
// incresing or decreasing a number using percentage short trick

// increase 20% in 80

// let percent = 20
// let number = 80;
// let increasedNumber = number + (number * percent / 100);
// console.log(increasedNumber); // Output: 96

// // decrease 20% in 80
// let decreasedNumber = number - (number * percent / 100);
// console.log(decreasedNumber); // Output: 64


// // increase 30% in 200.

// let percent2 = 30;
// let number2 = 200;

// let increasedNumber2 = number2 + ((30*200)/100);
// console.log(increasedNumber2); // Output: 260


// // decrease 12% in 200

// let per = 12
// let mainNumber = 200;
// let decreasedNumber3 = mainNumber - ((per * mainNumber) / 100);
// console.log(decreasedNumber3); // Output: 176





//==========================================


// 40% of 280

// let a = 40;
// let b = 280;
// let result = (a * b) / 100;
// console.log(result); // Output: 112




// 35% of a number is 280, whats the number?

// let num  = 35;
// let part = 280;
// let original = "x";


// original = (part * 100) / num;
// console.log(original); // Output: 800



// if 40% of a number is 250. what will be 60% of that amount.

// let per = 40;
// let num = 250;
// let original = (num * 100) / per;
// let sixtyPercent = (original * 60) / 100;
// console.log(sixtyPercent); // Output: 375






//==========================================


// if  30% of 1520 + 40% of 800 = x% of 5000 , find x

// Calculate the known left-hand side values
// const part1 = (30 / 100) * 1520; // 456
// const part2 = (40 / 100) * 800;  // 320
// const total = part1 + part2;     // 776

// // Solve for x: 776 = (x / 100) * 5000
// const x = (total / 5000) * 100;

// console.log(x); // 15.52


//==========================================

// if the height if ramesh is less by 20% than suresh, the height of suresh will be grater than that of ramesh by how many percent?


// Assume Suresh's height is 100 for easy comparison
// const sureshHeight = 100;

// // Ramesh is 20% shorter than Suresh
// const rameshHeight = sureshHeight - (20 / 100) * sureshHeight; // 80

// // Calculate how much taller Suresh is compared to Ramesh
// const difference = sureshHeight - rameshHeight; // 20
// const percentageGreater = (difference / rameshHeight) * 100;

// console.log(`${percentageGreater}%`); // 25%



//==========================================

// let inc = 4000;
// let initialPopulation = 54500;

// let percentIncrease = (inc / initialPopulation) * 100;
// console.log(percentIncrease); // Output: 7.34

//==========================================


// two students appeared at an exam. one of them secured 9 marks more than the other and his marks was 56% of the sum of their marks. the marks obtained by them is::


// // Let the lower marks be x, and higher marks be x + 9
// // The higher marks (x + 9) equal 56% of the total marks (2x + 9)

// const difference = 9;
// const percentage = 0.56;

// // Simplified equation: (x + 9) = 0.56 * (2x + 9)
// // x + 9 = 1.12x + 5.04
// // 9 - 5.04 = 1.12x - x
// // 3.96 = 0.12x

// const student1 = (difference - percentage * difference) / (2 * percentage - 1);
// const student2 = student1 + difference;

// console.log(`Marks obtained: ${student2} and ${student1}`); // 42 and 33


//==========================================

// the value of a machine depreciates at the rate of 10% each year. It was purchesed 3yrs ago . if the present value is 8748, its purchase price was:   

// const presentValue = 8748;
// const rate = 0.10; // 10%
// const years = 3;

// const purchasePrice = presentValue / Math.pow(1 - rate, years);

// console.log(Math.round(purchasePrice)); // 12000



//==========================================

// the population increase 5% per annum. percent increase in population after 2 years is:

//==========================================
//==========================================
//==========================================
//==========================================
//==========================================
//==========================================
//==========================================
//==========================================
//==========================================
//==========================================
//==========================================
//==========================================
//==========================================
//==========================================
//==========================================
//==========================================