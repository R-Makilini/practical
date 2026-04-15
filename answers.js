//Q1

var x;
console.log(x);
var x=10;
console.log(x);
10

//Q2

let num=5;
console.log(num++);
5
console.log(++num);
7

//Q3

let about={
   name:"shara",
   age:25
};
about.age=27;
about.city="London";
console.log(about);

//Q4

let a=10;
let b="10";
console.log(a == b);
True
console.log(a === b);
False

//Q5

let num1=25;
let num2=5;
let sum=num1+num2;
console.log(sum)
30

//Q6

let items =["pen" , "book"];
items.push("bag");
items.splice(items.indexOf("book"), 1);
console.log(items);
[ "pen","bag"]

//Q7

let value=false;
console.log(value);
value=true;
console.log(value);
False
True

//Q8

let marks1=20+5*2;
console.log(marks1);
30
let marks2=(20+5)*2;
console.log(marks2);
50

//Q9

let data = null;
console.log(data); 
null
data = 10;
console.log(data);
10
data = "hello";
console.log(data); 
hello

//Q10
let student = {
  name: "John",
  subjects: ["Math", "Science"]
};
student.subjects.push("English");
console.log(student);
let secondSubject = student.subjects[1];
console.log(secondSubject);

//Q11

let a=true;
let b= false;
console.log(a&&b);
 False
console.log(a || b);
 True
console.log(!a);
 False

 //Q12

 let x="25";
 let y="5";
 let result=x+y
 console.log(result);
 255
let result1=Number(x)+y;
console.log(result1)
 30

//Q13

let a = 10;
let b = a;
let b=50;
console.log(a)
10
console.log(b);
50