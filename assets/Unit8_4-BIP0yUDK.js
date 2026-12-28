import{j as e,r as h}from"./index-bKGtgwdj.js";import{L as F,P as b,N as w,K as f,b as g}from"./Lesson-BnauvtxQ.js";import{T as t,C as d,M as C,t as v}from"./CodeExercise-Cgpj2cX0.js";import"./programs-BSGSBUqq.js";import"./grade-CIlBGfYX.js";const k=(n,r=t.navy)=>({padding:"7px 13px",borderRadius:999,cursor:"pointer",fontFamily:"inherit",fontSize:13.5,border:`1.5px solid ${n?r:t.border}`,background:n?r:t.card,color:n?"#fff":t.slate}),B={fontFamily:d,fontSize:13.5,background:t.codeBg,border:`1px solid ${t.border}`,borderRadius:10,padding:"8px 12px",margin:"8px 0",lineHeight:1.6,overflowX:"auto",whiteSpace:"pre"};function I(){const[n,r]=h.useState(!1),[a,l]=h.useState(1e3),[o,s]=h.useState(""),i=()=>{n?s("error: balance has private access in Account. The line doesn't even compile."):(l(-5e3),s("Accepted. The bank now owes nobody anything, and you owe 5000."))};return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:{display:"flex",gap:6,marginBottom:8},children:[e.jsx("button",{onClick:()=>{r(!1),s("")},style:{...k(!n,t.red),fontFamily:d},children:"int balance;"}),e.jsx("button",{onClick:()=>{r(!0),s(""),l(1e3)},style:{...k(n,t.green),fontFamily:d},children:"private int balance;"})]}),e.jsxs("div",{style:{display:"flex",gap:14,flexWrap:"wrap",alignItems:"center"},children:[e.jsxs("div",{style:{border:`2px solid ${a<0?t.red:t.purple}`,borderRadius:12,padding:"8px 14px",background:v(a<0?t.red:t.purple,"0C")},children:[e.jsx("div",{style:{fontFamily:C,fontSize:11,color:t.purple},children:"Account (Asha)"}),e.jsxs("div",{style:{fontFamily:d,fontSize:20,fontWeight:700,color:a<0?t.red:t.text},children:["balance = ",a]})]}),e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:6},children:[e.jsx("span",{style:{fontSize:13,color:t.muted},children:"Some other class, written by someone else:"}),e.jsx("button",{onClick:i,style:{...g(t.red),fontFamily:d},children:"a.balance = -5000;"}),e.jsx("button",{onClick:()=>{l(1e3),s("")},style:g(t.card,t.navy),children:"Reset"})]})]}),o&&e.jsx("div",{style:{fontSize:14,marginTop:8,color:n?t.green:t.red,fontFamily:n?d:"inherit"},children:o})]})}const M=["Same class","Same package","Subclass, other package","Any class, other package"],A=[["private",[1,0,0,0]],["default (no word)",[1,1,0,0]],["protected",[1,1,1,0]],["public",[1,1,1,1]]];function O(){const[n,r]=h.useState({}),[a,l]=h.useState(!1),o=i=>{l(!1),r({...n,[i]:n[i]===1?0:1})},s=A.reduce((i,[,p],y)=>i+p.filter((m,x)=>n[y+"-"+x]===m).length,0);return e.jsxs("div",{style:{margin:"6px 0 10px",overflowX:"auto"},children:[e.jsx("div",{style:{fontSize:13.5,color:t.slate,marginBottom:6},children:"Tap each cell: ✓ = can access, ✗ = can't. Then check."}),e.jsxs("table",{style:{borderCollapse:"collapse",fontSize:13.5,minWidth:520},children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{}),M.map(i=>e.jsx("th",{style:{padding:"6px 8px",fontSize:12.5,color:t.slate,border:`1px solid ${t.border}`,background:t.deep},children:i},i))]})}),e.jsx("tbody",{children:A.map(([i,p],y)=>e.jsxs("tr",{children:[e.jsx("td",{style:{padding:"6px 10px",fontFamily:d,fontWeight:700,border:`1px solid ${t.border}`,background:t.card},children:i}),p.map((m,x)=>{const c=y+"-"+x,u=n[c],E=a&&u===m,S=a&&u!==m;return e.jsxs("td",{onClick:()=>o(c),style:{cursor:"pointer",textAlign:"center",fontSize:18,padding:6,border:`1px solid ${t.border}`,background:E?v(t.green,"1A"):S?v(t.red,"1A"):t.card,color:u===1?t.green:u===0?t.red:t.muted},children:[u===1?"✓":u===0?"✗":"?",S&&e.jsxs("span",{style:{fontSize:11,display:"block",color:t.red},children:["should be ",m?"✓":"✗"]})]},x)})]},i))})]}),e.jsxs("div",{style:{display:"flex",gap:8,marginTop:8,alignItems:"center"},children:[e.jsx("button",{onClick:()=>l(!0),style:g(),children:"Check"}),e.jsx("button",{onClick:()=>{r({}),l(!1)},style:g(t.card,t.navy),children:"Clear"}),a&&e.jsxs("span",{style:{fontSize:14,color:s===16?t.green:t.slate},children:[s," / 16 right",s===16&&" ✓ exam-ready"]})]})]})}function z(){const[n,r]=h.useState(1e3),[a,l]=h.useState(300),[o,s]=h.useState([]),[i,p]=h.useState(null),y=()=>{a>0&&a<=n?(r(n-a),p("ok"),s([`withdraw(${a}) → true`,...o].slice(0,5))):(p("no"),s([`withdraw(${a}) → false (refused)`,...o].slice(0,5)))},m=()=>{a>0?(r(n+a),s([`deposit(${a}) ✓`,...o].slice(0,5))):s([`deposit(${a}) ignored`,...o].slice(0,5)),p(null)},x=c=>({background:i===c?v(c==="ok"?t.green:t.red,"2A"):"transparent",borderRadius:4});return e.jsxs("div",{style:{margin:"6px 0 10px",display:"flex",gap:14,flexWrap:"wrap"},children:[e.jsxs("div",{style:{...B,flex:"1 1 300px",margin:0,whiteSpace:"normal"},children:[e.jsx("div",{style:{whiteSpace:"pre"},children:`private int balance;

public int getBalance() {
    return balance;
}

public boolean withdraw(int amount) {`}),e.jsx("div",{style:{whiteSpace:"pre",...x("ok")},children:`    if (amount > 0 && amount <= balance) {
        balance = balance - amount;
        return true;
    }`}),e.jsx("div",{style:{whiteSpace:"pre",...x("no")},children:"    return false;"}),e.jsx("div",{children:"}"})]}),e.jsxs("div",{style:{flex:"1 1 220px"},children:[e.jsx("div",{style:{fontFamily:C,fontSize:11,color:t.bronze},children:"getBalance()"}),e.jsx("div",{style:{fontFamily:d,fontSize:24,fontWeight:700},children:n}),e.jsxs("div",{style:{display:"flex",gap:6,alignItems:"center",margin:"8px 0",flexWrap:"wrap"},children:[e.jsx("span",{style:{fontSize:13},children:"amount"}),[300,800,5e3,-200].map(c=>e.jsx("button",{onClick:()=>l(c),style:{...k(a===c,t.amber),fontFamily:d},children:c},c))]}),e.jsxs("div",{style:{display:"flex",gap:6},children:[e.jsx("button",{onClick:y,style:g(),children:"withdraw"}),e.jsx("button",{onClick:m,style:g(t.green),children:"deposit"}),e.jsx("button",{onClick:()=>{r(1e3),s([]),p(null)},style:g(t.card,t.navy),children:"Reset"})]}),e.jsx("div",{style:{fontFamily:d,fontSize:12.5,color:t.slate,marginTop:8},children:o.map((c,u)=>e.jsx("div",{children:c},u))})]})]})}const L=[["int balance","private","Data: only the class's own methods may change it."],["int pin","private","Never let outsiders read or write a PIN."],["void deposit(int amt)","public","A service the outside world needs."],["int getBalance()","public","A read-only window onto the private field."],["boolean pinMatches(int p)","private","A helper only withdraw() uses. Outsiders don't need it."]];function P(){const[n,r]=h.useState({});return e.jsx("div",{style:{margin:"6px 0 10px",display:"grid",gap:6},children:L.map(([a,l,o],s)=>e.jsxs("div",{style:{display:"flex",gap:6,alignItems:"center",flexWrap:"wrap",border:`1.5px solid ${n[s]?n[s]===l?t.green:t.red:t.border}`,borderRadius:10,padding:"6px 10px",background:t.card},children:[e.jsx("span",{style:{flex:"1 1 200px",fontFamily:d,fontSize:14},children:a}),["private","public"].map(i=>e.jsx("button",{onClick:()=>r({...n,[s]:i}),style:{...k(n[s]===i,i==="private"?t.purple:t.blue),fontFamily:d},children:i},i)),n[s]&&e.jsxs("div",{style:{flexBasis:"100%",fontSize:13,color:n[s]===l?t.green:t.red},children:[n[s]===l?"✓ ":`✗ It should be ${l}. `,o]})]},a))})}const T=`class Account {
    private int balance;

    public void deposit(int amount) {
        if (amount > 0) {
            balance = balance + amount;
        }
    }

    public int getBalance() {
        return balance;
    }
}

public class Main {
    public static void main(String[] args) {
        Account a = new Account();
        a.deposit(500);
        a.deposit(-200);
        System.out.println("Balance: " + a.getBalance());
    }
}`,R={account:{id:"account",kind:"type",title:"A guarded balance",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," keep a bank balance safe: deposits of a negative amount are refused, and the balance can only be read through a method. The field is ",e.jsx("code",{children:"private"}),"; the only ways in are ",e.jsx("code",{children:"deposit"})," (which refuses negatives) and ",e.jsx("code",{children:"getBalance"}),"."]}),show:T,typeLines:[2,5,10,11,22],solution:T,hints:["private int balance;","if (amount > 0) {","public int getBalance() {  then  return balance;"],tests:[{expect:"Balance: 500"}],requires:[{re:/private\s+int\s+balance/,msg:"Make the field private."}]},thermo:{id:"thermo",kind:"predict",title:"Predict: the setter says no",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," a thermostat starts at 24 and only accepts 16 to 30 degrees. ",e.jsx("code",{children:"main"})," asks for 10, then 18, then 45, and prints the temperature after each. What are the three lines?"]}),code:`class Thermostat {
    private int temp = 24;

    public void setTemp(int t) {
        if (t >= 16 && t <= 30) {
            temp = t;
        }
    }

    public int getTemp() {
        return temp;
    }
}

public class Main {
    public static void main(String[] args) {
        Thermostat th = new Thermostat();
        th.setTemp(10);
        System.out.println(th.getTemp());
        th.setTemp(18);
        System.out.println(th.getTemp());
        th.setTemp(45);
        System.out.println(th.getTemp());
    }
}`,hintCount:2,served:!0},fixGet:{id:"fixGet",kind:"fix",title:"Bug: reaching into private fields",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," print a student's name and mark from a class whose fields are private. It should print ",e.jsx("code",{children:"Kavya scored 88"}),", without making the fields public. Add what's missing and use getters."]}),starter:`class Student {
    private String name;
    private int marks;

    public Student(String name, int marks) {
        this.name = name;
        this.marks = marks;
    }

    public String getName() {
        return name;
    }
}

public class Main {
    public static void main(String[] args) {
        Student s = new Student("Kavya", 88);
        System.out.println(s.name + " scored " + s.marks);
    }
}`,tests:[{expect:"Kavya scored 88"},{hidden:!0,change:[['"Kavya", 88','"Om", 47']]}],hintCount:3,served:!0},player:{id:"player",kind:"make",title:"Make: a setter that checks",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," keep a player's age sensible: only ages 10 to 60 may be stored. Write ",e.jsx("code",{children:"setAge(int a)"})," and ",e.jsx("code",{children:"getAge()"})," for ",e.jsx("code",{children:"Player"}),". Ages 10 to 60 are accepted; anything else prints ",e.jsx("code",{children:"Invalid age: "})," and the value, and leaves age unchanged. Expected output: ",e.jsx("code",{children:"Invalid age: 5"})," then ",e.jsx("code",{children:"Age: 25"}),"."]}),starter:`class Player {
    private int age;

    // setAge and getAge
}

public class Main {
    public static void main(String[] args) {
        Player p = new Player();
        p.setAge(25);
        p.setAge(5);
        System.out.println("Age: " + p.getAge());
    }
}`,tests:[{expect:`Invalid age: 5
Age: 25`},{hidden:!0,probe:'Player p = new Player(); for (int a : new int[] { 10, 9, 60, 61 }) { p.setAge(a); System.out.println("Age: " + p.getAge()); }'}],hintCount:3,served:!0}},j=R,W=[{label:"The Need",kicker:"WHY HIDE DATA?",title:"Anyone can write balance = -5000",blocks:[e.jsxs(b,{children:["Your ",e.jsx("code",{children:"Account"})," from Lesson 8.3 has a perfect constructor. But any other class can still change its fields directly. Try it:"]}),e.jsx(I,{}),e.jsxs(w,{color:t.orange,icon:"🔁",children:["C vs Java: every member of a C ",e.jsx("code",{children:"struct"})," is open to the whole program. Java lets the class decide, field by field, who may touch what."]}),e.jsxs(f,{children:["An ",e.jsx("strong",{children:"access specifier"})," (",e.jsx("code",{children:"private"}),", ",e.jsx("code",{children:"public"}),", …) in front of a field or method says who may use it."]})]},{label:"Four Levels",kicker:"PRIVATE · DEFAULT · PROTECTED · PUBLIC",title:"Who can see what",blocks:[e.jsxs(b,{children:["A ",e.jsx("strong",{children:"package"})," is a folder of related classes (like ",e.jsx("code",{children:"java.util"}),"). A ",e.jsx("strong",{children:"subclass"})," is a child class (Module 9). From tightest to widest:"]}),e.jsx(O,{}),e.jsxs(w,{color:t.purple,icon:"🏠",children:["House analogy. ",e.jsx("strong",{children:"private"}),": your diary, only you. ",e.jsx("strong",{children:"default"}),": things in the house, the whole family (package). ",e.jsx("strong",{children:"protected"}),": the family plus your children who moved out (subclasses elsewhere). ",e.jsx("strong",{children:"public"}),": the notice on the gate, anyone."]}),e.jsx(f,{children:"Each step down the table opens one more column: private → default → protected → public."})]},{label:"Get & Set",kicker:"THE CONTROLLED DOOR",title:"Getters and setters",blocks:[e.jsxs(b,{children:["Make the field ",e.jsx("code",{children:"private"}),", then offer ",e.jsx("code",{children:"public"})," methods that check every request. Try withdrawing too much, or a negative amount:"]}),e.jsx(z,{}),e.jsxs(f,{children:["Getter: ",e.jsx("code",{children:"getX()"})," returns the field. Setter or action method: checks the value first, then changes the field."]})]},{label:"Encapsulation",kicker:"PILLAR 1, IN CODE",title:"Private data, public services",blocks:[e.jsx(b,{children:"This is the encapsulation pillar from Lesson 3.2, now in real code. Decide for each member of a bank account:"}),e.jsx(P,{}),e.jsxs(f,{children:[e.jsx("strong",{children:"Encapsulation"})," = bundle the data and its methods in one class, make the data private, and allow changes only through checked public methods."]})]},{label:"Code It",kicker:"HANDS ON",title:"Lock it, then open a door",blocks:[e.jsx(b,{children:"Private fields, getters, and setters that say no."}),j.account,j.thermo,j.fixGet,j.player,e.jsxs(f,{children:["Every method so far needs an object: ",e.jsx("code",{children:"a.deposit(…)"}),". But ",e.jsx("code",{children:"Math.sqrt(16)"})," doesn't. Lesson 8.5: static methods, and factory methods that build objects for you."]})]}],N=[{q:"Which access specifier allows use only inside the same class?",options:["public","protected","default","private"],served:!0},{q:"A field has no access specifier written. Who can use it?",options:["Only the class","Classes in the same package","Everyone","Only subclasses"],served:!0},{q:"Why make balance private and give withdraw() a check?",options:["To make the program faster","So every change goes through code that can refuse bad values","Because Java requires it","To save memory"],served:!0},{q:"Main writes s.marks where marks is private in Student. What happens?",options:["It prints 0","Compile error: marks is not visible","Run-time exception","It works if Main is public"],served:!0}];function K(n){return e.jsx(F,{...n,unitId:"Unit8_4",crumb:"MODULE 8 › LESSON 8.4",title:"Lock the Fields: Access Specifiers",sections:W,quiz:N,next:{title:"Lesson 8.5 — No Object Needed: Static and Factory Methods",text:"Math.sqrt without a Math object, a counter every student shares, and methods that build objects with a name that says what you get."}})}export{R as EXERCISES,K as default};
