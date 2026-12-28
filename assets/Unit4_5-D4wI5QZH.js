import{j as e,r as h}from"./index-bKGtgwdj.js";import{L as v,P as d,K as p,C as f,N as S}from"./Lesson-BnauvtxQ.js";import{T as t,C as c,M as j,t as y}from"./CodeExercise-Cgpj2cX0.js";import"./programs-BSGSBUqq.js";import"./grade-CIlBGfYX.js";const o=(n,i=t.navy)=>({padding:"7px 13px",borderRadius:999,cursor:"pointer",fontFamily:"inherit",fontSize:13.5,border:`1.5px solid ${n?i:t.border}`,background:n?i:t.card,color:n?"#fff":t.slate}),k=[{text:"if (marks > ",v:"max",after:") marks = ",v2:"max",end:";"},{text:'System.out.println(marks + "/" + ',v:"max",end:");"},{text:"double pct = marks * ",v:"pct",after:".0 / ",v2:"max",end:";"}];function A(){const[n,i]=h.useState("magic"),[s,a]=h.useState(!1),m=s?50:100,l=r=>{if(n==="const")return r==="pct"?e.jsx("span",{style:{color:t.num},children:"100"}):e.jsx("strong",{style:{color:t.purple},children:"MAX_MARKS"});const x=s?50:100,g=s&&r==="pct";return e.jsx("span",{style:{color:g?t.red:s?t.green:t.num,fontWeight:s?700:400,textDecoration:g?"underline wavy":"none"},children:x})};return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap",marginBottom:10},children:[e.jsx("button",{onClick:()=>{i("magic"),a(!1)},style:o(n==="magic",t.orange),children:"100 typed everywhere"}),e.jsx("button",{onClick:()=>{i("const"),a(!1)},style:o(n==="const",t.green),children:"one named constant"})]}),e.jsxs("pre",{style:{margin:0,border:`1px solid ${t.border}`,borderRadius:10,background:t.codeBg,padding:"10px 14px",fontFamily:c,fontSize:14,lineHeight:1.7,whiteSpace:"pre-wrap"},children:[n==="const"&&e.jsxs(e.Fragment,{children:["final int MAX_MARKS = ",e.jsx("strong",{style:{color:s?t.green:t.num},children:m}),";",`

`]}),k.map((r,x)=>e.jsxs("div",{children:[r.text,l(r.v),r.after,r.v2&&l(r.v2),r.end]},x))]}),e.jsx("div",{style:{display:"flex",gap:8,marginTop:10,flexWrap:"wrap",alignItems:"center"},children:s?e.jsx("button",{onClick:()=>a(!1),style:o(!1),children:"↺ Undo"}):e.jsx("button",{onClick:()=>a(!0),style:o(!0,t.blue),children:n==="magic"?"Exam is now out of 50: replace every 100 with 50":"Exam is now out of 50: change MAX_MARKS"})}),e.jsx("div",{style:{fontSize:13.5,color:s&&n==="magic"?t.red:t.slate,marginTop:8},children:s?n==="magic"?"Find-and-replace also changed the 100 in the percentage formula. Now every percentage is half what it should be, and nothing warns you.":"One edit, at the top. The percentage's 100 was never touched because it was never MAX_MARKS.":"100 appears five times, but one of them means something different: 'per cent'."})]})}function M(){const[n,i]=h.useState(!0),[s,a]=h.useState(!1);return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:{display:"flex",gap:6,marginBottom:10},children:[e.jsx("button",{onClick:()=>{i(!0),a(!1)},style:o(n,t.purple),children:"with final"}),e.jsx("button",{onClick:()=>{i(!1),a(!1)},style:o(!n,t.orange),children:"without final"})]}),e.jsxs("div",{style:{display:"flex",gap:14,flexWrap:"wrap",alignItems:"center"},children:[e.jsxs("div",{style:{border:`2px solid ${n?t.purple:t.teal}`,borderRadius:12,padding:"8px 16px",background:y(n?t.purple:t.teal,"0A")},children:[e.jsx("div",{style:{fontFamily:j,fontSize:10.5,color:n?t.purple:t.teal,letterSpacing:1.2},children:n?"🔒 final double PI":"double PI"}),e.jsx("div",{style:{fontFamily:c,fontSize:26,fontWeight:700},children:s&&!n?"3.0":"3.14159"})]}),e.jsx("button",{onClick:()=>a(!0),style:{...o(!0,t.blue),fontFamily:c},children:"PI = 3.0;"}),s&&e.jsx("button",{onClick:()=>a(!1),style:o(!1),children:"↺"})]}),s&&e.jsx("div",{style:{marginTop:10,background:t.termBg,color:n?t.termErr:t.termText,fontFamily:c,fontSize:13,borderRadius:10,padding:"10px 12px",whiteSpace:"pre-wrap"},children:n?`Main.java:5: error: cannot assign a value to final variable PI
        PI = 3.0;
        ^
1 error`:`(compiles fine)
Every circle area in the program is now wrong, and nobody was told.`})]})}const w=[["Math.PI","3.141592653589793","The ratio of a circle's circumference to its diameter."],["Integer.MAX_VALUE","2147483647","The biggest int: the edge you hit in Lesson 4.1."],["Integer.MIN_VALUE","-2147483648","Where the odometer wrapped to."],["Long.MAX_VALUE","9223372036854775807","The biggest long."]];function T(){const[n,i]=h.useState({});return e.jsx("div",{style:{margin:"6px 0 10px",display:"grid",gap:8,gridTemplateColumns:"repeat(auto-fit, minmax(220px, 1fr))"},children:w.map(([s,a,m],l)=>e.jsxs("div",{onClick:()=>i({...n,[l]:!n[l]}),style:{cursor:"pointer",border:`1.5px solid ${t.purple}`,borderRadius:10,padding:"10px 12px",background:n[l]?y(t.purple,"0C"):t.card},children:[e.jsx("div",{style:{fontFamily:c,fontSize:14.5,fontWeight:700,color:t.purple},children:s}),n[l]?e.jsxs(e.Fragment,{children:[e.jsx("div",{style:{fontFamily:c,fontSize:13.5,marginTop:4},children:a}),e.jsx("div",{style:{fontSize:12.5,color:t.slate,marginTop:4},children:m})]}):e.jsx("div",{style:{fontSize:12.5,color:t.muted,marginTop:4},children:"Guess its value, then tap"})]},s))})}const b=`public class Main {
    public static void main(String[] args) {
        final int MAX_MARKS = 50;
        final int PASS_MARK = 20;

        int marks = 38;
        double percent = marks * 100.0 / MAX_MARKS;

        System.out.println("Marks: " + marks + "/" + MAX_MARKS);
        System.out.println("Percent: " + percent);
        System.out.println("Passed: " + (marks >= PASS_MARK));
    }
}`,R={report:{id:"report",kind:"type",title:"Marks with named limits",task:e.jsxs(e.Fragment,{children:["Type it and press ▶ Run. Two constants, used by name. ",e.jsx("code",{children:"marks >= PASS_MARK"})," gives ",e.jsx("code",{children:"true"})," or ",e.jsx("code",{children:"false"})," (Module 5 has all the operators)."]}),show:b,typeLines:[1,3,4,7],solution:b,hints:["final int MAX_MARKS = 50;","100.0 (with .0) keeps the division a double.","The brackets around (marks >= PASS_MARK) matter: they make Java compare first, then join the text."],tests:[{expect:`Marks: 38/50
Percent: 76.0
Passed: true`}],requires:[{re:/final\s+int\s+MAX_MARKS/,msg:"MAX_MARKS must be a final int."},{re:/final\s+int\s+PASS_MARK/,msg:"PASS_MARK must be a final int."}]},predict:{id:"predict",kind:"predict",title:"Predict: constants at work",task:e.jsx(e.Fragment,{children:"A constant is used exactly like a variable, it just can't be changed. Type exactly what Java prints."}),code:`public class Main {
    public static void main(String[] args) {
        final int DAYS_IN_WEEK = 7;
        int weeks = 3;
        System.out.println(DAYS_IN_WEEK * weeks);

        final double PI = 3.14;
        int r = 2;
        System.out.println(PI * r * r);
    }
}`,hintCount:2,served:!0},fixFinal:{id:"fixFinal",kind:"fix",title:"Bug: changing the unchangeable",task:e.jsxs(e.Fragment,{children:["A shop adds 18% GST. During a festival the rate drops to 8%, so someone tried to change the GST rate itself. It should print ",e.jsx("code",{children:"Price: 1180.0"})," and then ",e.jsx("code",{children:"Festival price: 1080.0"}),". Keep ",e.jsx("code",{children:"GST_RATE"})," final; add a second constant ",e.jsx("code",{children:"FESTIVAL_GST"})," for the festival rate instead."]}),starter:`public class Main {
    public static void main(String[] args) {
        final double GST_RATE = 0.18;
        double base = 1000;

        System.out.println("Price: " + base * (1 + GST_RATE));

        GST_RATE = 0.08;
        System.out.println("Festival price: " + base * (1 + GST_RATE));
    }
}`,tests:[{expect:`Price: 1180.0
Festival price: 1080.0`},{hidden:!0,change:[["base = 1000","base = 500"]]}],hintCount:3,served:!0},myConst:{id:"myConst",kind:"make",title:"Your own rule book",task:e.jsxs(e.Fragment,{children:["Pick a real rule with fixed numbers: hostel fees per month, a bus fare per km, minimum attendance percent. Store at least ",e.jsx("strong",{children:"two"})," fixed values as ",e.jsx("code",{children:"final"})," constants with ",e.jsx("code",{children:"UPPER_CASE"})," names, and use both in a calculation that you print."]}),starter:`public class Main {
    public static void main(String[] args) {
        // two final constants

        // a calculation that uses both, printed
    }
}`,tests:[{}],hintCount:3,served:!0}},u=R,_=[{label:"The Need",kicker:"WHY CONSTANTS?",title:"The 100 that wasn't",blocks:[e.jsx(d,{children:"A marks program uses the number 100 in several places. The university changes the exam to be out of 50. Try updating it both ways:"}),e.jsx(A,{}),e.jsxs(p,{children:["A bare number in code is a ",e.jsx("strong",{children:"magic number"}),": nobody can tell what it means. Give a fixed value a name once, and both humans and find-and-replace stop making mistakes."]})]},{label:"final",kicker:"THE KEYWORD",title:"A box with a lock",blocks:[e.jsxs(d,{children:["Add ",e.jsx("code",{children:"final"})," before the type, and the variable gets its value once and can never be changed. Try to change PI:"]}),e.jsx(M,{}),e.jsxs("div",{className:"fh-two",children:[e.jsx(f,{title:"Java",code:`final double PI = 3.14159;
final int MAX_MARKS = 100;

PI = 3.14;  // ✗ compile error`}),e.jsx(f,{title:"C (what you used before)",code:`#define MAX_MARKS 100
/* text pasted in by the preprocessor,
   no type, no checks */

const double PI = 3.14159;`})]}),e.jsx(S,{color:t.blue,icon:"ℹ️",children:`The browser's compiler words it differently: "The final local variable PI cannot be assigned". Same meaning.`}),e.jsxs(p,{children:["A ",e.jsx("strong",{children:"constant"})," is a variable declared with ",e.jsx("code",{children:"final"}),": its value cannot change after it is set. By convention its name is in ",e.jsx("code",{children:"UPPER_CASE"}),", with ",e.jsx("code",{children:"_"})," between words."]})]},{label:"Constants Everywhere",kicker:"STATIC FINAL",title:"Java's own constants",blocks:[e.jsxs(d,{children:["Java's libraries are full of constants. They are written ",e.jsx("code",{children:"static final"})," inside a class: one shared copy (Lesson 4.4) that can never change. Guess each value before you tap:"]}),e.jsx(T,{}),e.jsx(f,{title:"A class constant, shared by every object",code:`class Student {
    static final int MAX_MARKS = 100;  // one copy, locked
    String name;                       // one per object
}

// anywhere: Student.MAX_MARKS`}),e.jsxs(p,{children:[e.jsx("code",{children:"final"})," on a local: one locked value inside a method. ",e.jsx("code",{children:"static final"})," on a field: one locked value for the whole class. You'll use the second in the capstone."]})]},{label:"Code It",kicker:"HANDS ON",title:"Lock your numbers",blocks:[e.jsx(d,{children:"Constants in real Java, then a bug where someone tried to change one."}),u.report,u.predict,u.fixFinal,e.jsx(d,{children:"Your turn:"}),u.myConst,e.jsx(p,{children:"Types, casting, variables of three kinds, constants: that is everything a box can be. The capstone puts all of it into one Student Report."})]}],C=[{q:"Which keyword makes a Java variable a constant?",options:["const","static","final","#define"],served:!0},{q:"final int MAX = 10; MAX = 20; What happens?",options:["MAX becomes 20","MAX stays 10, no error","Compile error: cannot assign a value to final variable MAX","Run-time crash"],served:!0},{q:"By convention, how is a constant named?",options:["maxMarks","MaxMarks","MAX_MARKS","max-marks"],served:!0},{q:"Why use a named constant instead of typing 100 everywhere?",options:["It runs faster","One change updates every use, and the name explains what the number means","Java won't accept plain numbers","It saves memory"],served:!0}];function X(n){return e.jsx(v,{...n,unitId:"Unit4_5",crumb:"MODULE 4 › LESSON 4.5",title:"Locked Boxes: Constants",sections:_,quiz:C,next:{title:"Lesson 4.6 — Capstone: Student Report",text:"Every type, a cast, three kinds of variables and a constant, in one report card you build step by step."}})}export{R as EXERCISES,X as default};
