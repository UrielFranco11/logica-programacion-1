let num1 = 4;
let num2 = 4;
let num3 = 2;

let largest;
let middle;
let smallest;

if (num1 === num2 && num2 === num3) {
  console.log("All numbers are equal");
} else if (num1 >= num2 && num1 >= num3) {
  largest = num1;
  if (num2 >= num3) {
    middle = num2;
    smallest = num3;
  } else {
    middle = num3;
    smallest = num2;
  }
} else if (num2 >= num1 && num2 >= num3) {
  largest = num2;
  if (num1 >= num3) {
    middle = num1;
    smallest = num3;
  } else {
    middle = num3;
    smallest = num1;
  }
} else {
  largest = num3;

  if (num1 >= num2) {
    middle = num1;
    smallest = num2;
  } else {
    middle = num2;
    smallest = num1;
  }
}

if (!(num1 === num2 && num2 === num3)) {
  console.log("Descending:", largest, middle, smallest);
  console.log("Ascending:", smallest, middle, largest);
}
