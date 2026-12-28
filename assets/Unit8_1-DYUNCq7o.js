import{j as e,r as l}from"./index-bKGtgwdj.js";import{L as T,P as h,K as m,N as A,b as y}from"./Lesson-BnauvtxQ.js";import{T as n,C as p,t as b,M as j}from"./CodeExercise-Cgpj2cX0.js";import"./programs-BSGSBUqq.js";import"./grade-CIlBGfYX.js";const x=(t,i=n.navy)=>({padding:"7px 13px",borderRadius:999,cursor:"pointer",fontFamily:"inherit",fontSize:13.5,border:`1.5px solid ${t?i:n.border}`,background:t?i:n.card,color:t?"#fff":n.slate}),f={fontFamily:p,fontSize:13.5,background:n.codeBg,border:`1px solid ${n.border}`,borderRadius:10,padding:"8px 12px",margin:"8px 0",lineHeight:1.6,overflowX:"auto"},k=["asha","ravi","kavya","arjun"];function G(){const[t,i]=l.useState(!1),[r,o]=l.useState(40),a=({v:s})=>e.jsx("span",{style:{background:b(n.amber,"44"),borderRadius:4,padding:"0 3px",fontWeight:700},children:s});return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap",marginBottom:8},children:[e.jsx("button",{onClick:()=>i(!1),style:x(!t,n.red),children:"Copy-paste the rule"}),e.jsx("button",{onClick:()=>i(!0),style:x(t,n.green),children:"Write a method once"})]}),e.jsxs("div",{style:{display:"flex",gap:6,alignItems:"center",flexWrap:"wrap",fontSize:14},children:["The college changes the pass mark to:",[40,45,50].map(s=>e.jsx("button",{onClick:()=>o(s),style:x(r===s,n.amber),children:s},s))]}),e.jsx("div",{style:f,children:t?e.jsxs(e.Fragment,{children:[e.jsxs("div",{children:["String result(int m) ","{"]}),e.jsxs("div",{children:["    ","if (m >= ",e.jsx(a,{v:r}),') return "PASS";']}),e.jsxs("div",{children:["    ",'return "FAIL";']}),e.jsx("div",{children:"}"}),k.map(s=>e.jsxs("div",{children:['System.out.println("',s,': " + result(',s,"));"]},s))]}):k.map(s=>e.jsxs("div",{children:["if (",s," >= ",e.jsx(a,{v:r}),') System.out.println("',s,': PASS");']},s))}),e.jsx("div",{style:{fontSize:14,color:t?n.green:n.red},children:t?"1 place to edit. Every student gets the new rule at once.":"4 places to edit (60 for a whole class). Miss one and one student is graded on the old rule."})]})}const v=[["public",n.purple,"Access: who may call it. public = anyone. (Lesson 8.4)"],["double",n.blue,"Return type: what kind of value comes back. void = nothing comes back."],["average",n.green,"Name: a verb in camelCase, saying what it does."],["(int a, int b, int c)",n.teal,"Parameters: the inputs. Each has a type and a name, like local variables."],["{ return (a + b + c) / 3.0; }",n.orange,"Body: the steps. return hands the answer back and ends the method."]];function q(){const[t,i]=l.useState(null),[r,o]=l.useState(!1);return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsx("div",{style:{fontFamily:p,fontSize:16,display:"flex",gap:6,flexWrap:"wrap"},children:v.map(([a,s],d)=>e.jsx("span",{onClick:()=>i(d),style:{cursor:"pointer",padding:"4px 7px",borderRadius:6,border:`2px solid ${t===d?s:"transparent"}`,background:b(s,t===d?"22":"10"),color:s,fontWeight:700},children:a},d))}),e.jsx("div",{style:{minHeight:44,fontSize:14.5,marginTop:8,color:t===null?n.muted:v[t][1]},children:t===null?"Tap each part of the header.":v[t][2]}),e.jsx("button",{onClick:()=>o(!r),style:y(r?n.card:n.navy,r?n.navy:"#fff"),children:r?"Hide the call":"Now call it ▶"}),r&&e.jsxs("div",{style:{...f,fontSize:14.5},children:[e.jsxs("div",{children:["double r = m.average(",e.jsx("span",{style:{color:n.teal,fontWeight:700},children:"70, 80, 90"}),");"]}),e.jsx("div",{style:{color:n.muted,fontFamily:"inherit",fontSize:13},children:"// a = 70, b = 80, c = 90  (arguments copied into parameters, in order)"}),e.jsx("div",{style:{color:n.muted,fontSize:13},children:"// (70 + 80 + 90) / 3.0 = 80.0 comes back and is stored in r"})]})]})}const M=["class Calc {","    int square(int n) {","        int r = n * n;","        return r;","    }","}","","public class Main {","    public static void main(String[] args) {","        Calc c = new Calc();","        int x = 4;","        int y = c.square(x + 1);","        System.out.println(y);","    }","}"],u=[{line:8,frames:[["main",[]]],say:"main starts. Its stack frame (its own box of local variables) is created."},{line:9,frames:[["main",[["c","→ Calc object"]]]],say:"new Calc() makes an object on the heap; c holds the arrow to it."},{line:10,frames:[["main",[["c","→ Calc"],["x",4]]]],say:"x = 4 goes into main's frame."},{line:11,frames:[["main",[["c","→ Calc"],["x",4]]],["square",[["n",5]]]],say:"The call: x + 1 = 5 is worked out first, then COPIED into the parameter n. A new frame for square sits on top."},{line:2,frames:[["main",[["c","→ Calc"],["x",4]]],["square",[["n",5],["r",25]]]],say:"r is a local of square. It lives only in square's frame."},{line:3,frames:[["main",[["c","→ Calc"],["x",4],["y",25]]]],say:"return r: the value 25 goes back to the caller and square's frame is thrown away. n and r are gone."},{line:12,frames:[["main",[["c","→ Calc"],["x",4],["y",25]]]],say:"println(y) prints 25.",out:"25"}];function R(){const[t,i]=l.useState(0),r=u[t];return e.jsxs("div",{style:{margin:"6px 0 10px",display:"flex",gap:12,flexWrap:"wrap"},children:[e.jsxs("div",{style:{flex:"1 1 280px"},children:[e.jsx("div",{style:{...f,margin:0},children:M.map((o,a)=>e.jsx("div",{style:{background:a===r.line?b(n.amber,"33"):"transparent",borderRadius:4,whiteSpace:"pre",minHeight:20},children:o},a))}),e.jsxs("div",{style:{display:"flex",gap:8,marginTop:8},children:[e.jsx("button",{onClick:()=>i(Math.max(0,t-1)),style:y(n.card,n.navy),children:"◀ Back"}),e.jsx("button",{disabled:t===u.length-1,onClick:()=>i(t+1),style:y(t===u.length-1?n.muted:n.navy,"#fff",t===u.length-1),children:"Step ▶"}),e.jsxs("span",{style:{fontFamily:j,fontSize:12,color:n.muted,alignSelf:"center"},children:[t+1," / ",u.length]})]})]}),e.jsxs("div",{style:{flex:"1 1 220px"},children:[e.jsx("div",{style:{fontFamily:j,fontSize:11,color:n.bronze,letterSpacing:1.2,marginBottom:4},children:"THE STACK (top = running now)"}),e.jsx("div",{style:{display:"flex",flexDirection:"column-reverse",gap:6},children:r.frames.map(([o,a],s)=>e.jsxs("div",{style:{border:`2px solid ${s===r.frames.length-1?n.teal:n.border}`,borderRadius:10,padding:"6px 10px",background:s===r.frames.length-1?b(n.teal,"10"):n.card},children:[e.jsxs("div",{style:{fontFamily:j,fontSize:12,color:n.teal,fontWeight:700},children:[o,"()"]}),a.length===0&&e.jsx("div",{style:{fontSize:12.5,color:n.muted},children:"(empty)"}),a.map(([d,C])=>e.jsxs("div",{style:{fontFamily:p,fontSize:14},children:[d," = ",e.jsx("strong",{children:C})]},d))]},o))}),e.jsx("div",{style:{fontSize:13.5,color:n.slate,marginTop:8,lineHeight:1.5},children:r.say}),r.out&&e.jsx("div",{style:{background:n.termBg,color:n.termText,fontFamily:p,borderRadius:8,padding:"6px 10px",marginTop:6},children:r.out})]})]})}const g=t=>`public class Main {
    public static void main(String[] args) {
${t.map(i=>"        "+i+`
`).join("")}    }
}`,S=[{k:"Missing return",bad:`class Calc {
    int square(int n) {
        int r = n * n;
    }
}`,err:"error: missing return statement",good:`class Calc {
    int square(int n) {
        int r = n * n;
        return r;
    }
}`,why:"The header promises an int. Every path through the body must return one."},{k:"Using a void result",bad:`class Greeter {
    void greet() {
        System.out.println("Hi");
    }
}

${g(["Greeter g = new Greeter();","String s = g.greet();"])}`,err:"error: incompatible types: void cannot be converted to String",good:`class Greeter {
    String greet() {
        return "Hi";
    }
}

${g(["Greeter g = new Greeter();","String s = g.greet();","System.out.println(s);"])}`,why:"void means nothing comes back, so there is nothing to store. Return a value if the caller needs one."},{k:"Changing a parameter",bad:`class Box {
    void addTen(int x) {
        x = x + 10;
    }
}

${g(["Box b = new Box();","int n = 5;","b.addTen(n);   // n is still 5!","System.out.println(n);"])}`,err:"No error. The program just doesn't do what you meant: it prints 5.",good:`class Box {
    int addTen(int x) {
        return x + 10;
    }
}

${g(["Box b = new Box();","int n = 5;","n = b.addTen(n);   // n is 15","System.out.println(n);"])}`,why:"Java copies the argument's value into the parameter (pass by value). Changing the copy never changes the caller's variable. Return the new value instead."}];function F(){const[t,i]=l.useState(0),[r,o]=l.useState(!1),a=S[t];return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsx("div",{style:{display:"flex",gap:6,flexWrap:"wrap",marginBottom:8},children:S.map((s,d)=>e.jsx("button",{onClick:()=>{i(d),o(!1)},style:x(t===d,n.blue),children:s.k},s.k))}),e.jsx("div",{style:{...f,borderColor:r?n.green:n.red,whiteSpace:"pre"},children:r?a.good:a.bad}),!r&&e.jsx("div",{style:{fontFamily:p,fontSize:13,color:n.red,marginBottom:6},children:a.err}),e.jsx("button",{onClick:()=>o(!r),style:y(r?n.card:n.green,r?n.navy:"#fff"),children:r?"Show the broken one":"Fix it ✓"}),r&&e.jsx("div",{style:{fontSize:14,color:n.green,marginTop:8},children:a.why})]})}const w=`class Calc {
    int square(int n) {
        return n * n;
    }

    void greet(String name) {
        System.out.println("Hello, " + name);
    }
}

public class Main {
    public static void main(String[] args) {
        Calc c = new Calc();
        c.greet("Asha");
        int s = c.square(7);
        System.out.println("Square: " + s);
    }
}`,E={calc:{id:"calc",kind:"type",title:"Two kinds of method",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," give a ",e.jsx("code",{children:"Calc"})," class two methods: ",e.jsx("code",{children:"greet"})," prints a greeting for a name, and ",e.jsx("code",{children:"square"})," works out a number times itself and hands it back. One method ",e.jsx("strong",{children:"returns"})," a value, the other just ",e.jsx("strong",{children:"does"})," something (",e.jsx("code",{children:"void"}),")."]}),show:w,typeLines:[2,3,6,11,15],solution:w,hints:["int square(int n) {  then  return n * n;","void greet(String name) {","int s = c.square(7);  stores the returned value."],tests:[{expect:`Hello, Asha
Square: 49`}],requires:[{re:/return\s+n\s*\*\s*n/,msg:"square should return n * n."}]},pred:{id:"pred",kind:"predict",title:"Predict: inside and outside",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," ",e.jsx("code",{children:"main"})," passes ",e.jsx("code",{children:"n"})," to a method that adds 10 to its parameter ",e.jsx("code",{children:"x"}),'. What do the "inside" and "outside" lines print? Does ',e.jsx("code",{children:"n"})," in main change too?"]}),code:`class Box {
    void addTen(int x) {
        x = x + 10;
        System.out.println("inside: " + x);
    }
}

public class Main {
    public static void main(String[] args) {
        Box b = new Box();
        int n = 5;
        b.addTen(n);
        System.out.println("outside: " + n);
    }
}`,hintCount:2,served:!0},fixAvg:{id:"fixAvg",kind:"fix",title:"Bug: the average that never comes back",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," a ",e.jsx("code",{children:"Marks"})," class has a method that works out the average of three marks for ",e.jsx("code",{children:"main"})," to print. It should print ",e.jsx("code",{children:"Average: 80.0"}),". The method works the answer out... and then keeps it."]}),starter:`class Marks {
    void average(int a, int b, int c) {
        double avg = (a + b + c) / 3.0;
    }
}

public class Main {
    public static void main(String[] args) {
        Marks m = new Marks();
        double r = m.average(70, 80, 90);
        System.out.println("Average: " + r);
    }
}`,tests:[{expect:"Average: 80.0"},{hidden:!0,probe:"Marks m = new Marks(); System.out.println(m.average(50, 61, 72)); System.out.println(m.average(1, 2, 2));"}],hintCount:3,served:!0},grade:{id:"grade",kind:"make",title:"Make: a grading method",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," write a method that turns a mark into a grade letter. Give ",e.jsx("code",{children:"Grader"})," a method ",e.jsx("code",{children:"char grade(int marks)"}),": 90 or more → ",e.jsx("code",{children:"'A'"}),", 75 or more → ",e.jsx("code",{children:"'B'"}),", 50 or more → ",e.jsx("code",{children:"'C'"}),", else ",e.jsx("code",{children:"'F'"}),". main is written; it should print ",e.jsx("code",{children:"95 A"}),", ",e.jsx("code",{children:"80 B"}),", ",e.jsx("code",{children:"40 F"}),"."]}),starter:`class Grader {
    // char grade(int marks) { ... }
}

public class Main {
    public static void main(String[] args) {
        Grader g = new Grader();
        int[] marks = {95, 80, 40};
        for (int m : marks) {
            System.out.println(m + " " + g.grade(m));
        }
    }
}`,tests:[{expect:`95 A
80 B
40 F`},{hidden:!0,probe:'Grader g = new Grader(); for (int m : new int[] { 90, 89, 75, 74, 50, 49 }) System.out.println(m + " " + g.grade(m));'}],hintCount:3,served:!0},rect:{id:"rect",kind:"make",title:"Make: area and perimeter",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," work out the area and the perimeter of a rectangle from its own length and width. Methods can use the object's own fields. Add ",e.jsx("code",{children:"int area()"})," and ",e.jsx("code",{children:"int perimeter()"})," to ",e.jsx("code",{children:"Rectangle"}),", using ",e.jsx("code",{children:"length"})," and ",e.jsx("code",{children:"width"}),". Expected: ",e.jsx("code",{children:"Area: 24"})," and ",e.jsx("code",{children:"Perimeter: 20"}),"."]}),starter:`class Rectangle {
    int length;
    int width;

    // int area() ...
    // int perimeter() ...
}

public class Main {
    public static void main(String[] args) {
        Rectangle r = new Rectangle();
        r.length = 6;
        r.width = 4;
        System.out.println("Area: " + r.area());
        System.out.println("Perimeter: " + r.perimeter());
    }
}`,tests:[{expect:`Area: 24
Perimeter: 20`},{hidden:!0,probe:"Rectangle r = new Rectangle(); r.length = 3; r.width = 7; System.out.println(r.area()); System.out.println(r.perimeter());"}],hintCount:3,served:!0},studentGrade:{id:"studentGrade",kind:"make",title:"Make: a Student who knows the grade",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," write a ",e.jsx("code",{children:"Student"})," class with fields and methods: one method shows the student's details, another works out and returns the grade (the question-bank program). Give ",e.jsx("code",{children:"Student"})," two methods. ",e.jsx("code",{children:"void display()"})," prints ",e.jsx("code",{children:"Asha, roll 12, marks 92"})," from the fields. ",e.jsx("code",{children:"char getGrade()"})," returns ",e.jsx("code",{children:"'A'"})," for 90 or more, ",e.jsx("code",{children:"'B'"})," for 75 or more, ",e.jsx("code",{children:"'C'"})," for 50 or more, else ",e.jsx("code",{children:"'F'"}),". main is written; it should print ",e.jsx("code",{children:"Asha, roll 12, marks 92"}),", ",e.jsx("code",{children:"Grade: A"}),", ",e.jsx("code",{children:"Ravi, roll 15, marks 64"}),", ",e.jsx("code",{children:"Grade: C"}),"."]}),starter:`class Student {
    String name;
    int rollNo;
    int marks;

    // void display() here
    // char getGrade() here
}

public class Main {
    public static void main(String[] args) {
        Student a = new Student();
        a.name = "Asha";
        a.rollNo = 12;
        a.marks = 92;
        Student b = new Student();
        b.name = "Ravi";
        b.rollNo = 15;
        b.marks = 64;
        a.display();
        System.out.println("Grade: " + a.getGrade());
        b.display();
        System.out.println("Grade: " + b.getGrade());
    }
}`,tests:[{expect:`Asha, roll 12, marks 92
Grade: A
Ravi, roll 15, marks 64
Grade: C`},{hidden:!0,probe:`Student s = new Student(); s.name = "Zoya"; s.rollNo = 7;
for (int m : new int[] { 90, 75, 74, 49 }) { s.marks = m; s.display(); System.out.println("Grade: " + s.getGrade()); }`}],hintCount:3,served:!0}},c=E,I=[{label:"The Need",kicker:"WHY METHODS?",title:"One rule, written once",blocks:[e.jsxs(h,{children:["In Lesson 3.1 your ",e.jsx("code",{children:"Student"})," could ",e.jsx("code",{children:"introduce()"})," itself. That was a ",e.jsx("strong",{children:"method"}),". Now see why every program needs them: change the pass mark below."]}),e.jsx(G,{}),e.jsxs(m,{children:["A ",e.jsx("strong",{children:"method"})," is a named block of steps inside a class. Write the steps once, call them by name as often as you like."]})]},{label:"Anatomy",kicker:"THE HEADER",title:"Five parts of a method",blocks:[e.jsx(h,{children:"A method is a little machine: values go in (parameters), work happens (body), one value comes out (return type)."}),e.jsx(q,{}),e.jsxs(A,{color:n.orange,icon:"🔁",children:["C vs Java: in C, ",e.jsx("code",{children:"float average(int a, int b, int c)"})," is a free-standing function. In Java every method lives ",e.jsx("strong",{children:"inside a class"})," and is usually called ",e.jsx("strong",{children:"on an object"}),": ",e.jsx("code",{children:"m.average(…)"}),". The object brings its own data along."]}),e.jsxs(m,{children:["Header = access + return type + name + (parameters). ",e.jsx("code",{children:"void"}),' means "does something, returns nothing".']})]},{label:"Trace It",kicker:"SEE IT RUN",title:"A call gets its own stack frame",blocks:[e.jsx(h,{children:"Remember the stack and heap from Lesson 2.3? Every method call gets a fresh box on the stack for its parameters and locals. Step through:"}),e.jsx(R,{}),e.jsx(m,{children:"Call = copy arguments into a new frame, run the body, send back the return value, throw the frame away."})]},{label:"Gotchas",kicker:"CLASSIC MISTAKES",title:"Three ways methods trip you up",blocks:[e.jsx(h,{children:"Each one below is in almost every first-year lab. Read the broken code, guess the problem, then fix it."}),e.jsx(F,{}),e.jsxs(m,{children:["If the caller needs an answer, ",e.jsx("strong",{children:"return"})," it. Changing a parameter changes only the method's own copy."]})]},{label:"Code It",kicker:"HANDS ON",title:"Write your own methods",blocks:[e.jsx(h,{children:"Returning methods, void methods, and methods that use the object's fields, including the question-bank Student."}),c.calc,c.pred,c.fixAvg,c.grade,c.studentGrade,c.rect,e.jsx(m,{children:"Parameters and locals vanish when the method ends, but fields stay with the object. Which variable lives where, and for how long? Lesson 8.2."})]}],B=[{q:"Which header is right for a method that takes two ints and gives back their sum?",options:["void sum(int a, int b)","int sum(int a, int b)","sum int(int a, int b)","int sum(a, b)"],served:!0},{q:"A method header says double. Its body has no return line. What happens?",options:["It returns 0.0","Compile error: missing return statement","It returns null","It runs fine"],served:!0},{q:"int n = 5; obj.change(n); where change does x = 99 on its parameter. What is n after?",options:["99","5","0","Compile error"],served:!0},{q:"What happens to a method's local variables when it returns?",options:["They stay for the next call","They move to the heap","Its stack frame is removed, and they are gone","They become fields"],served:!0}];function P(t){return e.jsx(T,{...t,unitId:"Unit8_1",crumb:"MODULE 8 › LESSON 8.1",title:"Teach It to Do Things: Methods",sections:I,quiz:B,next:{title:"Lesson 8.2 — Where Variables Live: Scope and Lifetime",text:"Why can't main see a method's local? Why does name = name do nothing? Fields, locals and blocks, and how long each one lives."}})}export{E as EXERCISES,P as default};
