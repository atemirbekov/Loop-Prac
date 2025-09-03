let num = 0;
while (num < 10) {
  num++;
  console.log(num);
}
console.log("\n");

let num2 = 0;
while (num2 < 10) {
  num2++;
  if (num2 === 5) continue;
  else if (num2 === 8) break;
  console.log(num2);
}
console.log("\n");

let num3 = 0;
// does the code regardless of condition
// only checks afterwards
// works at least once
do {
  num3++;
  console.log(num3);
} while (num3 < 5);
console.log("\n");

// Uncomment to check task 4
// while (true) {
//   if (prompt() == 10) {
//     console.log("You entered 10");
//     break;
//   }
// }
// console.log("\n");

for (let number = 1; number < 11; number++) {
  console.log(number);
}
console.log("\n");

for (let i = 0; ; i++) {
  if (i == 100) {
    console.log("You reached " + i);
    break;
  }
}
console.log("\n");

let numbers = [1, 2, 3, 4, 5];
for (let i = 0; i < numbers.length; i++) {
  console.log(numbers[i]);
}
console.log("\n");

// while when you don't know when it ends
let entered;
while (entered !== "") {
  entered = prompt("Enter something (or 'no'):");
  if (entered === "no" || entered === null || entered === "") {
    console.log("You left :-P");
    break;
  } else {
    console.log("Your input: " + entered);
  }
}
// for when you know for how long it's gonna work
let arr = [5, 24, 95, 43];
for (let idx = 0; idx < arr.length; idx++) {
  console.log(arr[idx]);
}
console.log("\n");

for (let num4 = 10; num4 > 0; num4--) {
  console.log(num4);
}
console.log("\n");

for (let num5 = 1; num5 <= 10; num5++) {
  if (num5 % 2 !== 0) {
    continue;
  }
  console.log(num5);
}
