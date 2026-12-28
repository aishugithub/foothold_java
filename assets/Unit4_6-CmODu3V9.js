import{j as e,r as i}from"./index-bKGtgwdj.js";import{L as E,P as h,K as p,N as b,C as I}from"./Lesson-BnauvtxQ.js";import{T as t,M as C,t as z,C as c}from"./CodeExercise-Cgpj2cX0.js";import"./programs-BSGSBUqq.js";import"./grade-CIlBGfYX.js";const f=(n,r=t.navy)=>({padding:"7px 13px",borderRadius:999,cursor:"pointer",fontFamily:"inherit",fontSize:13.5,border:`1.5px solid ${n?r:t.border}`,background:n?r:t.card,color:n?"#fff":t.slate}),F=[["Name, roll number, section, three marks","String, int, char","Lesson 4.1",t.blue],["An average with decimals","(double) cast","Lesson 4.2",t.orange],["A running total","a local variable","Lesson 4.3",t.teal],["One college name for every student","static variable","Lesson 4.4",t.purple],["Maximum marks that nobody can change","static final constant","Lesson 4.5",t.purple],["Pass or fail","boolean","Lesson 4.1",t.green]];function O(){const[n,r]=i.useState({});return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:{border:`1.5px solid ${t.amber}`,background:z(t.amber,"12"),borderRadius:12,padding:"10px 14px",fontSize:14.5,marginBottom:10,color:t.slate,lineHeight:1.6},children:[e.jsx("span",{style:{fontFamily:C,fontSize:11,color:t.bronze,letterSpacing:1.2},children:"THE MISSION"}),e.jsx("br",{}),"The exam cell wants a ",e.jsx("strong",{children:"Student class"})," that prints a report card: name, roll number, section, total, average, percentage and pass/fail, for every student, with the college name on each card."]}),e.jsx("div",{style:{display:"grid",gap:6},children:F.map(([l,o,d,u],a)=>e.jsxs("label",{style:{display:"flex",alignItems:"center",gap:10,border:`1px solid ${n[a]?t.green:t.border}`,borderRadius:10,background:t.card,padding:"8px 12px",cursor:"pointer",flexWrap:"wrap"},children:[e.jsx("input",{type:"checkbox",checked:!!n[a],onChange:()=>r({...n,[a]:!n[a]}),style:{accentColor:t.green,width:17,height:17}}),e.jsx("span",{style:{flex:"1 1 220px",fontSize:14.5},children:l}),n[a]?e.jsxs(e.Fragment,{children:[e.jsx("span",{style:{fontFamily:c,fontSize:13.5,color:u,fontWeight:700},children:o}),e.jsx("span",{style:{fontFamily:C,fontSize:11,color:t.bronze},children:d})]}):e.jsx("span",{style:{fontSize:12.5,color:t.muted},children:"which tool? tick to check"})]},a))})]})}const m=[{t:"v1: the fields",note:"Start with what a student HAS. Each value in the smallest sensible box: int for marks, char for the section letter.",code:`class Student {
    String name;
    int rollNo;
    char section;
    int m1;
    int m2;
    int m3;
}`},{t:"v2: a report method",note:"Add what a student DOES. total and average are local: they're worked out fresh each time the report prints. The cast keeps the average's decimals.",code:`class Student {
    String name;
    int rollNo;
    char section;
    int m1;
    int m2;
    int m3;

    void printReport() {
        int total = m1 + m2 + m3;
        double average = (double) total / 3;
        System.out.println("Name: " + name);
        System.out.println("Total: " + total);
        System.out.println("Average: " + average);
    }
}`},{t:"v3: shared and locked",note:"college is the same for everyone: static. MAX_MARKS must never change: static final. Percentage and pass/fail use both.",code:`class Student {
    static final int MAX_MARKS = 100;
    static String college = "ABC";

    String name;
    int rollNo;
    char section;
    int m1;
    int m2;
    int m3;

    void printReport() {
        int total = m1 + m2 + m3;
        double average = (double) total / 3;
        double percent = total * 100.0 / (3 * MAX_MARKS);
        boolean passed = average >= 40;

        System.out.println(college + " report");
        System.out.println("Name: " + name);
        System.out.println("Roll: " + rollNo + " Section: " + section);
        System.out.println("Total: " + total);
        System.out.println("Average: " + average);
        System.out.println("Percent: " + percent);
        System.out.println("Passed: " + passed);
    }
}`}];function P(){const[n,r]=i.useState(0);return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsx("div",{style:{display:"flex",gap:6,flexWrap:"wrap",marginBottom:10},children:m.map((l,o)=>e.jsx("button",{onClick:()=>r(o),style:f(n===o,t.blue),children:l.t},o))}),e.jsx(b,{color:t.blue,icon:"➕",children:m[n].note}),e.jsx("div",{style:{marginTop:10},children:e.jsx(I,{title:`Student.java (${m[n].t})`,code:m[n].code})})]})}function L(){const[n,r]=i.useState("Asha"),[l,o]=i.useState(21),[d,u]=i.useState("B"),[a,T]=i.useState([80,90,85]),[g,M]=i.useState("ABC"),x=a[0]+a[1]+a[2],S=x/3,N=x*100/300,j=s=>Number.isInteger(s)?s+".0":String(s),k=S>=40,w={padding:"6px 9px",fontFamily:c,fontSize:14,border:`1.5px solid ${t.border}`,borderRadius:8,background:t.codeBg,color:t.text};return e.jsxs("div",{style:{margin:"6px 0 10px",display:"grid",gridTemplateColumns:"minmax(250px, 1fr) minmax(260px, 1fr)",gap:16},children:[e.jsxs("div",{style:{display:"grid",gap:8,alignContent:"start"},children:[e.jsxs("label",{style:{fontSize:13,color:t.slate},children:["name (String) ",e.jsx("input",{value:n,onChange:s=>r(s.target.value.slice(0,14)),style:{...w,display:"block",width:160}})]}),e.jsxs("div",{style:{display:"flex",gap:12},children:[e.jsxs("label",{style:{fontSize:13,color:t.slate},children:["rollNo (int) ",e.jsx("input",{type:"number",value:l,onChange:s=>o(Math.max(1,Math.min(999,+s.target.value||1))),style:{...w,display:"block",width:80}})]}),e.jsxs("label",{style:{fontSize:13,color:t.slate},children:["section (char)",e.jsx("div",{style:{display:"flex",gap:4,marginTop:3},children:["A","B","C"].map(s=>e.jsxs("button",{onClick:()=>u(s),style:{...f(d===s,t.teal),padding:"4px 10px",fontFamily:c},children:["'",s,"'"]},s))})]})]}),["m1","m2","m3"].map((s,v)=>e.jsxs("label",{style:{fontSize:13,color:t.slate},children:[s," (int): ",e.jsx("strong",{style:{color:t.navy},children:a[v]}),e.jsx("input",{type:"range",min:0,max:100,value:a[v],onChange:B=>{const A=[...a];A[v]=+B.target.value,T(A)},style:{display:"block",width:220,accentColor:t.blue}})]},s)),e.jsxs("button",{onClick:()=>M(g==="ABC"?"XYZ":"ABC"),style:{...f(!1,t.purple),fontFamily:c,width:"fit-content"},children:['Student.college = "',g==="ABC"?"XYZ":"ABC",'";']})]}),e.jsxs("div",{children:[e.jsxs("div",{style:{background:t.termBg,color:t.termText,fontFamily:c,fontSize:13.5,borderRadius:10,padding:"12px 14px",whiteSpace:"pre",lineHeight:1.7,overflowX:"auto"},children:[`${g} report
Name: ${n}
Roll: ${l} Section: ${d}
Total: ${x}
Average: ${j(S)}
Percent: ${j(N)}
`,e.jsxs("span",{style:{color:k?"#9BE3BC":t.termErr},children:["Passed: ",String(k)]})]}),e.jsx("div",{style:{fontSize:12.5,color:t.muted,marginTop:8,lineHeight:1.6},children:"This is exactly what the v3 program prints. Try: marks that total 100 (average 33.333…: below 40), all 100s, and a total that divides by 3 exactly."})]})]})}const R=`class Student {
    String name;
    int rollNo;
    char section;
    int m1;
    int m2;
    int m3;

    void printReport() {
        int total = m1 + m2 + m3;
        System.out.println("Name: " + name);
        System.out.println("Roll: " + rollNo);
        System.out.println("Section: " + section);
        System.out.println("Total: " + total);
    }
}

public class Main {
    public static void main(String[] args) {
        Student s = new Student();
        s.name = "Asha";
        s.rollNo = 21;
        s.section = 'B';
        s.m1 = 80;
        s.m2 = 90;
        s.m3 = 85;
        s.printReport();
    }
}`,$={v1:{id:"v1",kind:"type",title:"Version 1: fields and a total",task:e.jsx(e.Fragment,{children:"Type it and press ▶ Run. The fields hold the data; the method works out the total in a local variable."}),show:R,typeLines:[10,19,20,27],solution:R,hints:["Six fields: String name; int rollNo; char section; int m1; int m2; int m3;","Inside printReport(): int total = m1 + m2 + m3;","In main, the section is a char: s.section = 'B';"],tests:[{expect:`Name: Asha
Roll: 21
Section: B
Total: 255`}],requires:[{re:/char\s+section/,msg:"section is a char."},{re:/void\s+printReport\s*\(\s*\)\s*\{[^}]*int\s+total\s*=/,msg:"Work out total in a local variable inside printReport()."}]},fix2:{id:"fix2",kind:"fix",title:"Version 2: three bugs",task:e.jsxs(e.Fragment,{children:["Ravi's marks are 80, 91, 76. The report should print ",e.jsx("code",{children:"ABC report"}),", ",e.jsx("code",{children:"Total: 247"}),", ",e.jsx("code",{children:"Average: 82.33333333333333"})," and ",e.jsx("code",{children:"Percent: 82.33333333333333"}),". javac stops on two lines, and one more line gives a wrong average. Fix all three."]}),starter:`class Student {
    static final int MAX_MARKS = 100;
    static String college = "ABC";
    int m1;
    int m2;
    int m3;

    void printReport() {
        int total = m1 + m2 + m3;
        double average = total / 3;
        MAX_MARKS = 300;
        double percent = total * 100.0 / MAX_MARKS;
        System.out.println(college + " report");
        System.out.println("Total: " + total);
        System.out.println("Average: " + average);
        System.out.println("Percent: " + percent);
    }
}

public class Main {
    public static void main(String[] args) {
        Student r = new Student();
        r.m1 = 80;
        r.m2 = 91;
        r.m3 = "76";
        r.printReport();
    }
}`,tests:[{expect:`ABC report
Total: 247
Average: 82.33333333333333
Percent: 82.33333333333333`},{hidden:!0,change:[["m1 = 80","m1 = 50"]]}],hintCount:3,served:!0},full:{id:"full",kind:"make",title:"Version 3: the full report, two students",task:e.jsxs(e.Fragment,{children:["Write the complete ",e.jsx("code",{children:"Student"})," class yourself (use v3 above as your guide, but type it, don't look at every line). It needs a ",e.jsx("code",{children:"static final"})," maximum, a ",e.jsx("code",{children:"static"})," college, instance fields for name, roll number, section and three marks, and a ",e.jsx("code",{children:"printReport()"})," that prints total, average (with decimals), percentage and a ",e.jsx("code",{children:"boolean"})," pass/fail. In ",e.jsx("code",{children:"main"}),", make ",e.jsx("strong",{children:"two students"})," with different marks and print both reports."]}),starter:`class Student {
    // static final maximum, static college

    // instance fields

    void printReport() {
        // total, average, percent, passed
    }
}

public class Main {
    public static void main(String[] args) {
        // two students
    }
}`,tests:[{}],hintCount:3,served:!0}},y=$,X=[{label:"The Mission",kicker:"CAPSTONE",title:"A report card for every student",blocks:[e.jsx(h,{children:"Everything from Module 4 in one program. First, plan it: for each part of the report, which tool do you need? Think, then tick to check."}),e.jsx(O,{}),e.jsxs(p,{children:["Before writing code, list what the program must remember and which box each value needs. That list ",e.jsx("em",{children:"is"})," your class."]})]},{label:"Build in Steps",kicker:"ONE IDEA AT A TIME",title:"Three versions",blocks:[e.jsx(h,{children:"Real programmers don't write the final version first. Each version below adds one idea to the one before:"}),e.jsx(P,{}),e.jsxs(p,{children:["v1: what it ",e.jsx("strong",{children:"has"}),". v2: what it ",e.jsx("strong",{children:"does"}),". v3: what is ",e.jsx("strong",{children:"shared"})," and what is ",e.jsx("strong",{children:"locked"}),"."]})]},{label:"Play It",kicker:"THE FINISHED PROGRAM",title:"Run the report",blocks:[e.jsx(h,{children:"The v3 program, live. Change the fields of this one object, and rename the college through the static variable:"}),e.jsx(L,{}),e.jsxs(b,{color:t.purple,icon:"💡",children:["Watch the average: it shows decimals only because of the ",e.jsx("code",{children:"(double)"})," cast. Without it, 100 ÷ 3 would print 33.0, not 33.333…."]}),e.jsxs(p,{children:["Changing ",e.jsx("code",{children:"m1"})," changes only this student. Changing ",e.jsx("code",{children:"college"})," would change every student's card. That is instance vs static."]})]},{label:"Code It",kicker:"HANDS ON",title:"Build it yourself",blocks:[e.jsx(h,{children:"Three programs, the same three steps."}),y.v1,y.fix2,y.full,e.jsxs(b,{color:t.blue,icon:"🚀",children:["Challenge upgrades: add a ",e.jsx("code",{children:"char grade"})," worked out from the average (you'll need if/else from Module 6), or a ",e.jsx("code",{children:"static int count"})," that counts how many reports were printed."]}),e.jsx(p,{children:"The values are typed into the program for now. Module 5's operators and Module 6's decisions will let the report work out grades and read marks from the keyboard."})]}],_=[{q:"In the Student class, why is college static but name is not?",options:["static fields are faster","college is the same for every student; each student has their own name","Strings must be static","name changes more often"],served:!0},{q:"total and average are declared inside printReport(). They are…",options:["instance variables","static variables","local variables","constants"],served:!0},{q:"Marks are 50, 50, 51. What does (double) total / 3 give?",options:["50.0","50.333333333333336","50.33","51.0"],served:!0},{q:"Which line would javac reject in this class?",options:["boolean passed = average >= 40;","char section = 'B';","MAX_MARKS = 50;","double percent = total * 100.0 / 300;"],served:!0}];function V(n){return e.jsx(E,{...n,unitId:"Unit4_6",crumb:"MODULE 4 › LESSON 4.6",title:"Capstone: Student Report",sections:X,quiz:_,next:{title:"Module 4 Theory Corner",text:'"List and explain the data types" and "Types of variables": the exam answers, built from what you just did.'}})}export{$ as EXERCISES,V as default};
