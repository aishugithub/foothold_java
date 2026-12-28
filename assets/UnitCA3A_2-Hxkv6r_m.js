import{j as t}from"./index-bKGtgwdj.js";import{A as r}from"./AssignmentShell-BKKUvytB.js";import"./Lesson-BnauvtxQ.js";import"./CodeExercise-Cgpj2cX0.js";import"./grade-CIlBGfYX.js";import"./programs-BSGSBUqq.js";import"./TestShell-CRXFZ9eh.js";const e=({children:n})=>t.jsxs(t.Fragment,{children:[t.jsx("strong",{children:"The question:"})," ",n]}),i=[{q:"What does this print?",code:`int sum = 0;
for (int i = 1; i <= 10; i += 3) {
    sum += i;
}
System.out.println(sum);`,options:["12","21","22","55"]},{q:"What does this print?",code:`int n = 4071, count = 0;
while (n > 0) {
    n = n / 10;
    count++;
}
System.out.println(count);`,options:["12","3","4","4071"]},{q:"What does this print?",code:`int marks = 85;
if (marks >= 40) {
    System.out.println("Pass");
} else if (marks >= 75) {
    System.out.println("Distinction");
} else {
    System.out.println("Fail");
}`,options:["Distinction","Fail","Pass","Pass, then Distinction on the next line"]},{q:"What does this print?",code:`int day = 2;
switch (day) {
    case 1: System.out.print("A");
    case 2: System.out.print("B");
    case 3: System.out.print("C");
        break;
    default: System.out.print("D");
}`,options:["ABC","B","BC","BCD"]},{q:"What does this print?",code:`for (int i = 1; i <= 6; i++) {
    if (i == 3) continue;
    if (i == 5) break;
    System.out.print(i + " ");
}`,options:["1 2","1 2 3 4","1 2 4","1 2 4 5"]},{q:"What does this print?",code:`for (int i = 1; i <= 3; i++) {
    for (int j = 1; j <= i; j++) {
        System.out.print(j);
    }
    System.out.println();
}`,options:[`1
12
123`,`1
22
333`,`111
222
333`,`123
12
1`]},{q:"What does this print?",code:`int[] a = {3, 8, 2, 9, 4};
int pos = 0;
for (int i = 1; i < a.length; i++) {
    if (a[i] < a[pos]) pos = i;
}
System.out.println(pos + " " + a[pos]);`,options:["0 3","1 2","2 2","4 4"]},{q:"This loop is meant to reverse the array. What does it print?",code:`int[] a = {1, 2, 3, 4};
for (int i = 0; i < a.length; i++) {
    int t = a[i];
    a[i] = a[a.length - 1 - i];
    a[a.length - 1 - i] = t;
}
System.out.println(a[0] + " " + a[1] + " " + a[2] + " " + a[3]);`,options:["1 2 3 4","4 2 3 1","4 3 2 1","An ArrayIndexOutOfBoundsException"]},{q:"What does this print?",code:`int[][] m = {{1, 2, 3},
             {4, 5, 6},
             {7, 8, 10}};
int s = 0;
for (int i = 0; i < 3; i++) {
    s += m[i][2 - i];
}
System.out.println(s);`,options:["12","15","16","45"]},{q:"This program should say whether n is prime. Which condition goes in the blank?",code:`int n = 21;
boolean prime = n > 1;
for (int d = 2; ______; d++) {
    if (n % d == 0) {
        prime = false;
        break;
    }
}`,options:["d * d <= n","d < n / 2","d <= n","n % d != 0"]},{q:"Program: The largest of three",program:{kind:"write",id:"a2Largest",title:"The largest of three",task:t.jsxs(t.Fragment,{children:[t.jsx(e,{children:"read three whole numbers and print the largest."})," Ask with ",t.jsx("code",{children:"First: "}),", ",t.jsx("code",{children:"Second: "})," and ",t.jsx("code",{children:"Third: "}),", then print ",t.jsx("code",{children:"Largest: ..."})]}),tests:[{inputs:["4","9","2"],expect:`First: 4
Second: 9
Third: 2
Largest: 9`},{inputs:["7","3","5"],hidden:!0},{inputs:["2","6","8"],hidden:!0},{inputs:["5","5","1"],hidden:!0}],hintCount:2,served:!0,chars:343}},{q:"Program: Marks to grade",program:{kind:"write",id:"a2Grade",title:"Marks to grade",task:t.jsxs(t.Fragment,{children:[t.jsx(e,{children:"read marks out of 100 and print the grade: 90 or more A, 75 or more B, 60 or more C, 40 or more D, below 40 F."})," Ask with ",t.jsx("code",{children:"Marks: "}),", print ",t.jsx("code",{children:"Grade: ..."})]}),tests:[{inputs:["82"],expect:`Marks: 82
Grade: B`},{inputs:["95"],hidden:!0},{inputs:["75"],hidden:!0},{inputs:["60"],hidden:!0},{inputs:["40"],hidden:!0},{inputs:["39"],hidden:!0}],hintCount:2,served:!0,chars:331}},{q:"Program: Sum of the digits",program:{kind:"write",id:"a2Digits",title:"Sum of the digits",task:t.jsxs(t.Fragment,{children:[t.jsx(e,{children:"read a whole number and add up its digits (4071 gives 4 + 0 + 7 + 1 = 12)."})," Ask with ",t.jsx("code",{children:"Number: "}),", print ",t.jsx("code",{children:"Sum of digits: ..."})]}),tests:[{inputs:["4071"],expect:`Number: 4071
Sum of digits: 12`},{inputs:["98765"],hidden:!0},{inputs:["9"],hidden:!0},{inputs:["1000"],hidden:!0}],hintCount:2,served:!0,chars:232}},{q:"Program: Palindrome number",program:{kind:"write",id:"a2Pal",title:"Palindrome number",task:t.jsxs(t.Fragment,{children:[t.jsx(e,{children:"read a whole number and say whether it reads the same backwards (1221 does, 1234 does not)."})," Ask with ",t.jsx("code",{children:"Number: "}),". Print, for example, ",t.jsx("code",{children:"1221 is a palindrome"})," or ",t.jsx("code",{children:"1234 is not a palindrome"}),"."]}),tests:[{inputs:["1221"],expect:`Number: 1221
1221 is a palindrome`},{inputs:["1234"],hidden:!0},{inputs:["12321"],hidden:!0},{inputs:["7"],hidden:!0}],hintCount:2,served:!0,chars:331}},{q:"Program: Factorial",program:{kind:"write",id:"a2Fact",title:"Factorial",task:t.jsxs(t.Fragment,{children:[t.jsx(e,{children:"read n and print n! = 1 x 2 x ... x n (and 0! is 1)."})," Ask with ",t.jsx("code",{children:"n: "}),", print for example ",t.jsx("code",{children:"5! = 120"}),". It must work up to 15! = 1307674368000, which is too big for an int."]}),tests:[{inputs:["5"],expect:`n: 5
5! = 120`},{inputs:["0"],hidden:!0},{inputs:["10"],hidden:!0},{inputs:["15"],hidden:!0}],hintCount:2,served:!0,chars:223}},{q:"Program: Prime or not",program:{kind:"write",id:"a2Prime",title:"Prime or not",task:t.jsxs(t.Fragment,{children:[t.jsx(e,{children:"read a whole number and say whether it is prime (only divisible by 1 and itself; 1 is not prime)."})," Ask with ",t.jsx("code",{children:"Number: "}),". Print for example ",t.jsx("code",{children:"13 is prime"})," or ",t.jsx("code",{children:"15 is not prime"}),"."]}),tests:[{inputs:["13"],expect:`Number: 13
13 is prime`},{inputs:["15"],hidden:!0},{inputs:["1"],hidden:!0},{inputs:["2"],hidden:!0},{inputs:["49"],hidden:!0}],hintCount:2,served:!0,chars:279}},{q:"Program: Fibonacci series",program:{kind:"write",id:"a2Fib",title:"Fibonacci series",task:t.jsxs(t.Fragment,{children:[t.jsx(e,{children:"read how many terms to print and print the Fibonacci series on one line: each term is the sum of the two before it (0 1 1 2 3 5 8 ...)."})," Ask with ",t.jsx("code",{children:"How many terms: "}),". Put a space after every term."]}),tests:[{inputs:["7"],expect:`How many terms: 7
0 1 1 2 3 5 8`},{inputs:["1"],hidden:!0},{inputs:["10"],hidden:!0}],hintCount:2,served:!0,chars:269}},{q:"Program: Number triangle",program:{kind:"write",id:"a2Tri",title:"Number triangle",task:t.jsxs(t.Fragment,{children:[t.jsxs(e,{children:["read the number of rows and print a triangle: row 1 is ",t.jsx("code",{children:"1"}),", row 2 is ",t.jsx("code",{children:"12"}),", row 3 is ",t.jsx("code",{children:"123"}),", and so on."]})," Ask with ",t.jsx("code",{children:"Rows: "}),". Use a loop inside a loop."]}),tests:[{inputs:["4"],expect:`Rows: 4
1
12
123
1234`},{inputs:["2"],hidden:!0},{inputs:["6"],hidden:!0}],hintCount:2,served:!0,chars:244}},{q:"Program: Five marks: total, average, highest",program:{kind:"write",id:"a2Marks",title:"Five marks: total, average, highest",task:t.jsxs(t.Fragment,{children:[t.jsx(e,{children:"read five marks into an array and print their total, their average (with the decimal part) and the highest mark."})," Ask with ",t.jsx("code",{children:"Mark 1: "})," to ",t.jsx("code",{children:"Mark 5: "}),", then print ",t.jsx("code",{children:"Total: ..."}),", ",t.jsx("code",{children:"Average: ..."})," and ",t.jsx("code",{children:"Highest: ..."})]}),tests:[{inputs:["72","85","64","90","58"],expect:`Mark 1: 72
Mark 2: 85
Mark 3: 64
Mark 4: 90
Mark 5: 58
Total: 369
Average: 73.8
Highest: 90`},{inputs:["95","30","61","77","88"],hidden:!0},{inputs:["40","40","40","40","40"],hidden:!0}],hintCount:2,served:!0,chars:481}},{q:"Program: Class topper from a 2-D array",program:{kind:"write",id:"a2Topper",title:"Class topper from a 2-D array",task:t.jsxs(t.Fragment,{children:[t.jsx(e,{children:"three students have marks in three subjects. Print each student's total, then the number of the student with the highest total."})," Start with ",t.jsx("code",{children:"int[][] marks = {{70, 80, 90}, {55, 65, 75}, {88, 92, 79}};"})," (one row per student). Print ",t.jsx("code",{children:"Student 1 total: ..."})," for each student, then ",t.jsx("code",{children:"Class topper: Student ..."}),". Let Java do all the adding."]}),tests:[{inputs:[],expect:`Student 1 total: 240
Student 2 total: 195
Student 3 total: 259
Class topper: Student 3`},{hidden:!0,change:[["{88, 92, 79}","{10, 10, 10}"]]}],hintCount:2,served:!0,chars:358}}];function c(n){return t.jsx(r,{...n,unitId:"UnitCA3A_2",crumb:"CA3 COMPONENT 2 › ASSIGNMENT 2",title:"Assignment 2: Logic and Coding",about:"Syllabus Unit I: trace programs the way Java does (loops, if, switch, break and continue, arrays), then write ten programs that think: largest, grades, digits, palindromes, factorial, primes, Fibonacci, patterns and arrays.",minutes:120,quiz:i})}const l=i,m=Object.fromEntries(i.filter(n=>n.program).map(n=>[n.program.id,n.program]));export{m as EXERCISES,l as QUESTIONS,c as default};
