// Empty Array..
var emptyArray = [];
document.write("<h3>Empty Array</h3>");
document.write(emptyArray + "<br><br>");

// String Array..
var fruits = ["Apple", "Banana", "Mango"];
document.write("<h3>String Array</h3>");
document.write(fruits + "<br><br>");

// Number Array.
var numbers = [10, 20, 30, 40];
document.write("<h3>Number Array</h3>");
document.write(numbers + "<br><br>");

// Boolean Array....
var boolArray = [true, false, true];
document.write("<h3>Boolean Array</h3>");
document.write(boolArray + "<br><br>");

// Mixed Array..
var mixed = ["Ali", 20, true, 95.5];
document.write("<h3>Mixed Array</h3>");
document.write(mixed + "<br><br>");

// Push..
fruits.push("Orange");
document.write("<h3>After Push</h3>");
document.write(fruits + "<br><br>");

// Pop..
fruits.pop();
document.write("<h3>After Pop</h3>");
document.write(fruits + "<br><br>");

// Unshift
fruits.unshift("Grapes");
document.write("<h3>After Unshift</h3>");
document.write(fruits + "<br><br>");

// Shift
fruits.shift();
document.write("<h3>After Shift</h3>");
document.write(fruits + "<br><br>");

// Sort
var cities = ["Karachi", "Lahore", "Islamabad", "Quetta"];
cities.sort();
document.write("<h3>Sorted Cities</h3>");
document.write(cities + "<br><br>");

// Reverse
cities.reverse();
document.write("<h3>Reverse Cities</h3>");
document.write(cities + "<br><br>");

// Slice
var selected = cities.slice(1,3);
document.write("<h3>Slice</h3>");
document.write(selected + "<br><br>");

// Splice
cities.splice(1,1,"Multan");
document.write("<h3>Splice</h3>");
document.write(cities + "<br><br>");

// Concat
var arr1 = [1,2,3];
var arr2 = [4,5,6];
var arr3 = arr1.concat(arr2);
document.write("<h3>Concat</h3>");
document.write(arr3 + "<br><br>");

// Join
var joinArray = ["JavaScript","is","Easy"];
document.write("<h3>Join</h3>");
document.write(joinArray.join(" ") + "<br><br>");

// Copy Array
var copyArray = [...fruits];
document.write("<h3>Copied Array</h3>");
document.write(copyArray + "<br><br>");

// FIFO Queue
var queue = [];
queue.push("ARIKAH");
queue.push("TARIQUE");
document.write("<h3>FIFO Queue</h3>");
document.write("Queue: " + queue + "<br>");
document.write("Removed: " + queue.shift() + "<br>");

// LIFO Stack
var stack = [];
stack.push("Book");
stack.push("Pen");
stack.push("Bag");

document.write("<h3>LIFO Stack</h3>");
document.write("Stack: " + stack + "<br>");
document.write("Removed: " + stack.pop() + "<br>");
document.write("Remaining: " + stack + "<br><br>");

// User Input
var name = prompt("Enter your name:");
var age = prompt("Enter your age:");

var userData = [];
userData.push(name);
userData.push(age);

document.write("<h3>User Data</h3>");
document.write(userData + "<br><br>");

// Loop
document.write("<h3>Display Using Loop</h3>");

for(var i = 0; i < fruits.length; i++){
    document.write(fruits[i] + "<br>");
}