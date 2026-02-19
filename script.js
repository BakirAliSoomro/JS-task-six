// Arrow functions problems

// task(1)

const result = (num) => {
  return num * 2;
};
console.log(result(20));

// task (2)

const tempr = (celsius) => {
  let fahrenheit = (celsius * 9) / 5 + 32;
  return fahrenheit;
};
let clarify = tempr("30");
console.log(clarify);

// task (3)

const myfunction = (number) => {
  if (number > 0) {
    return "positive";
  } else if (number < 0) {
    return "negative";
  } else {
    return "zero";
  }
};
let prove = myfunction(2);
console.log(prove);
// --------------------------------------------------------------

// Anonymous function problems

// task (1)

let subtraction = function (num1, num2) {
  return num1 - num2;
};
let example = subtraction(10, 4);
console.log(subtraction(10, 4));

// task (2)

setTimeout(function () {
  console.log("hi! i am a beginner web developer ");
}, 3000);

// task (3)

let areaofcircle = function (radius) {
  return Math.PI * radius * radius;
};
let solution = areaofcircle(7);
console.log(solution);

// IIFE problems

// task (1)

(function () {
  console.log("031238481278");
})();
  // task (2)

  (function (num) {
    console.log(num);

})("087654654564");

// task (3)

(function (square) {
  console.log(square * square);
})(5);

// Closure problems

// task (1)

function createfunction() {
  let count = 0;
  return function () {
    count++;
    return count;
  };
}
let counter = createfunction();
console.log(counter());
console.log(counter());
console.log(counter());
console.log(counter());
console.log(counter());
console.log(counter());

// task (2)

function managerpassward() {
  let passward = ""; //secret variable bahir se access nhi hoga
  return {
    set(newpass) {
      passward = newpass; // new passward update
    },
    get() {
      return passward; //current passward return
    },
  };
}
let manager = managerpassward(); // store
manager.set("bakir12345"); // set passward
console.log(manager.get()); // passward milega

// task  (3)

function multipler(x) {
  return function (y) {
    return x * y;
  };
}
let multi = multipler(2);
console.log(multi(2));
console.log(multi(5));
console.log(multi(10));

// Recursive problems

// task (1)

function sum(n) {
  if (n === 1) {
    //stop condition
    return 1;
  }
  return n + sum(n - 1); //recursive case
}
console.log(sum(5)); //15

// task (2)

function pow(x, n) {
  if (n === 0) {
    return 1;
  }
  return x * pow(x, n - 1);
}
console.log(pow(5, 3)); //(5,3) = 5 x pow(5,2) then (5,3) = 5 x pow(5,1) then (5,3) = 5 x pow(5,0) now stop now it will give result

// task (3)

function reversestr(str) {
  if (str === "") {
    return "";
  }
  return reversestr(str.slice(1)) + str[0];
}

console.log(reversestr("bakir"));
