const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

rl.question("Enter the first number: ", (input1) => {
  rl.question("Enter the second number: ", (input2) => {
    rl.question("Enter the third number: ", (input3) => {
      let num1 = Number(input1);
      let num2 = Number(input2);
      let num3 = Number(input3);

      let largest;
      let middle;
      let smallest;

      // Case 1: all numbers are equal
      if (num1 === num2 && num2 === num3) {
        console.log("All numbers are equal.");

        // Case 2: num1 is the largest
      } else if (num1 >= num2 && num1 >= num3) {
        largest = num1;

        if (num2 >= num3) {
          middle = num2;
          smallest = num3;
        } else {
          middle = num3;
          smallest = num2;
        }

        // Case 3: num2 is the largest
      } else if (num2 >= num1 && num2 >= num3) {
        largest = num2;

        if (num1 >= num3) {
          middle = num1;
          smallest = num3;
        } else {
          middle = num3;
          smallest = num1;
        }

        // Case 4: num3 is the largest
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

      // Print only if the three numbers are not all equal
      if (!(num1 === num2 && num2 === num3)) {
        console.log("\nDescending:", largest, middle, smallest);
        console.log("Ascending:", smallest, middle, largest);
      }

      rl.close();
    });
  });
});
