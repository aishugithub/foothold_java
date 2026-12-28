import{j as e,r as u}from"./index-bKGtgwdj.js";import{L as A,P as m,K as b,C as w,N as B}from"./Lesson-BnauvtxQ.js";import{T as t,C as h,t as f,M as T}from"./CodeExercise-Cgpj2cX0.js";import"./programs-BSGSBUqq.js";import"./grade-CIlBGfYX.js";const d=(n,r=t.navy)=>({padding:"7px 13px",borderRadius:999,cursor:"pointer",fontFamily:"inherit",fontSize:13.5,border:`1.5px solid ${n?r:t.border}`,background:n?r:t.card,color:n?"#fff":t.slate});function N(){const[n,r]=u.useState(!1),[s,c]=u.useState("ABC"),[o,i]=u.useState(0),a=60,l=()=>{c("ABC University"),i(n?a:0)},p=()=>i(Math.min(a,o+1)),g=()=>{c("ABC"),i(0)};return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap",marginBottom:10},children:[e.jsx("button",{onClick:()=>{r(!1),g()},style:d(!n,t.orange),children:"college in every object"}),e.jsx("button",{onClick:()=>{r(!0),g()},style:d(n,t.green),children:"static college (one shared copy)"})]}),e.jsx("div",{style:{display:"flex",gap:3,flexWrap:"wrap",maxWidth:640},children:Array.from({length:a}).map((v,x)=>{const S=s!=="ABC"&&x<o;return e.jsx("div",{title:S?s:"ABC",style:{width:18,height:18,borderRadius:4,background:s==="ABC"?t.deep:S?t.green:t.red}},x)})}),e.jsx("div",{style:{display:"flex",gap:8,marginTop:10,flexWrap:"wrap",alignItems:"center"},children:s==="ABC"?e.jsx("button",{onClick:l,style:d(!0,t.blue),children:'The college is renamed "ABC University"'}):e.jsxs(e.Fragment,{children:[!n&&o<a&&e.jsxs("button",{onClick:p,style:d(!0,t.orange),children:["Update student ",o+1,"…"]}),e.jsx("button",{onClick:g,style:d(!1),children:"↺ Reset"})]})}),e.jsx("div",{style:{fontSize:13.5,color:t.slate,marginTop:8},children:s==="ABC"?"60 student objects, each showing the college name. Press the blue button.":n?"One change to the one shared copy: all 60 students see the new name at once.":`${o} of ${a} updated. Each object has its own copy, so you must change every single one. Miss one, and that student is still at "ABC".`})]})}const k=[{line:0,note:"Before main runs, the class is loaded. Its static variable is made ONCE, in the class's own area.",cls:"ABC",objs:[],local:null,out:[]},{line:1,note:"new Student() builds an object. Its instance variables get default values: null for String, 0 for int.",cls:"ABC",objs:[{name:null,age:0}],local:null,out:[]},{line:2,note:"s1's own copies are filled in.",cls:"ABC",objs:[{name:"Arun",age:20}],local:null,out:[]},{line:3,note:"A second object, with its own name and age. Still only one college.",cls:"ABC",objs:[{name:"Arun",age:20},{name:"Priya",age:21}],local:null,out:[]},{line:4,note:"showDetails() starts running on s1. Its local variable marks is born on the stack.",cls:"ABC",objs:[{name:"Arun",age:20},{name:"Priya",age:21}],local:{who:"s1",marks:90},out:["Arun, 20, ABC, 90"]},{line:5,note:"The method ends. marks is gone. Locals live only while their method runs.",cls:"ABC",objs:[{name:"Arun",age:20},{name:"Priya",age:21}],local:null,out:["Arun, 20, ABC, 90"]},{line:6,note:"Change the static variable once…",cls:"XYZ",objs:[{name:"Arun",age:20},{name:"Priya",age:21}],local:null,out:["Arun, 20, ABC, 90"]},{line:7,note:"…and every object sees it. A brand-new marks is born for this call.",cls:"XYZ",objs:[{name:"Arun",age:20},{name:"Priya",age:21}],local:{who:"s2",marks:90},out:["Arun, 20, ABC, 90","Priya, 21, XYZ, 90"]}],D=["// class Student is loaded","Student s1 = new Student();",'s1.name = "Arun"; s1.age = 20;',"Student s2 = new Student(); // Priya, 21","s1.showDetails();","// showDetails() returns",'Student.college = "XYZ";',"s2.showDetails();"];function E(){const[n,r]=u.useState(0),s=k[n],c=(i,a,l)=>e.jsxs("div",{style:{border:`1.5px solid ${a}`,borderRadius:12,padding:"8px 10px",background:f(a,"08"),minHeight:92},children:[e.jsx("div",{style:{fontFamily:T,fontSize:10.5,color:a,letterSpacing:1.2,marginBottom:6},children:i}),l]}),o=i=>i===null?e.jsx("span",{style:{color:t.muted},children:"null"}):typeof i=="string"?e.jsxs("span",{style:{color:t.str},children:['"',i,'"']}):i;return e.jsx("div",{style:{margin:"6px 0 10px"},children:e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"minmax(250px, 1fr) minmax(280px, 1.3fr)",gap:14},children:[e.jsxs("div",{children:[e.jsx("div",{style:{border:`1px solid ${t.border}`,borderRadius:10,background:t.codeBg,padding:"8px 0",fontFamily:h,fontSize:13.5},children:D.map((i,a)=>e.jsx("div",{style:{padding:"3px 12px",background:a===s.line?f(t.amber,"33"):"transparent",color:a>s.line?t.muted:t.text},children:i},a))}),e.jsxs("div",{style:{display:"flex",gap:6,marginTop:8},children:[e.jsx("button",{onClick:()=>r(Math.max(0,n-1)),style:d(!1),children:"◀ Back"}),e.jsx("button",{onClick:()=>r(Math.min(k.length-1,n+1)),style:d(!0,t.blue),children:"Next ▶"})]}),e.jsx("div",{style:{fontSize:13.5,color:t.slate,marginTop:8},children:s.note})]}),e.jsxs("div",{style:{display:"grid",gap:8},children:[c("CLASS AREA: static (one copy)",t.purple,e.jsxs("div",{style:{fontFamily:h,fontSize:14},children:["college = ",o(s.cls)]})),c("HEAP: instance (one copy per object)",t.blue,e.jsxs("div",{style:{display:"flex",gap:8,flexWrap:"wrap"},children:[s.objs.length===0&&e.jsx("span",{style:{fontSize:12.5,color:t.muted},children:"no objects yet"}),s.objs.map((i,a)=>e.jsxs("div",{style:{border:`1px solid ${t.blue}`,borderRadius:8,background:t.card,padding:"5px 9px",fontFamily:h,fontSize:13},children:[e.jsxs("div",{style:{color:t.blue,fontSize:11},children:["s",a+1]}),"name = ",o(i.name),e.jsx("br",{}),"age = ",i.age]},a))]})),c("STACK: local (only while the method runs)",t.teal,s.local?e.jsxs("div",{style:{fontFamily:h,fontSize:13.5},children:["showDetails() on ",s.local.who,": marks = ",s.local.marks]}):e.jsx("span",{style:{fontSize:12.5,color:t.muted},children:"no method running"})),s.out.length>0&&e.jsx("div",{style:{background:t.termBg,color:t.termText,fontFamily:h,fontSize:12.5,borderRadius:8,padding:"7px 10px",whiteSpace:"pre"},children:s.out.join(`
`)})]})]})})}const I=[["int","0"],["double","0.0"],["boolean","false"],["char","'\\u0000' (an invisible blank)"],["String","null"]];function L(){const[n,r]=u.useState("field");return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:{display:"flex",gap:6,marginBottom:10},children:[e.jsx("button",{onClick:()=>r("field"),style:d(n==="field",t.blue),children:"declared as an instance / static field"}),e.jsx("button",{onClick:()=>r("local"),style:d(n==="local",t.teal),children:"declared as a local variable"})]}),e.jsx("div",{style:{display:"grid",gap:6,gridTemplateColumns:"repeat(auto-fit, minmax(240px, 1fr))"},children:I.map(([s,c])=>e.jsxs("div",{style:{border:`1.5px solid ${n==="field"?t.green:t.red}`,borderRadius:10,background:t.card,padding:"8px 12px",fontFamily:h,fontSize:13.5},children:[e.jsxs("div",{children:[s," x;  ",e.jsx("span",{style:{color:t.com},children:"// never assigned"})]}),e.jsx("div",{style:{marginTop:4,color:n==="field"?t.green:t.red},children:n==="field"?`println(x) → ${c}`:"✗ variable x might not have been initialized"})]},s))})]})}const y=[{id:"count",ans:"static",why:"Declared with static: one copy for the whole class."},{id:"name",ans:"instance",why:"Inside the class, outside every method, no static: each object has its own."},{id:"fare",ans:"instance",why:"Same as name: one per object."},{id:"discount",ans:"local",why:"Declared inside a method: it lives only while printTicket() runs."},{id:"pay",ans:"local",why:"Also inside the method: local."}],P={local:t.teal,instance:t.blue,static:t.purple};function F(){const[n,r]=u.useState("count"),[s,c]=u.useState({}),o=l=>{const p=s[l],g=y.find(x=>x.id===l),v=p?p===g.ans?t.green:t.red:t.blue;return e.jsx("span",{onClick:()=>r(l),style:{cursor:"pointer",borderBottom:`2px solid ${v}`,background:n===l?f(t.amber,"33"):"transparent",borderRadius:3,padding:"0 2px"},children:l})},i=y.find(l=>l.id===n),a=s[n];return e.jsxs("div",{style:{margin:"6px 0 10px",display:"grid",gridTemplateColumns:"minmax(280px, 1.2fr) minmax(220px, 1fr)",gap:14},children:[e.jsxs("pre",{style:{margin:0,border:`1px solid ${t.border}`,borderRadius:10,background:t.codeBg,padding:"10px 14px",fontFamily:h,fontSize:14,lineHeight:1.65},children:["class BusPass ","{",`
`,"    ","static int ",o("count")," = 0;",`
`,"    ","String ",o("name"),";",`
`,"    ","double ",o("fare"),";",`

`,"    ","void printTicket() ","{",`
`,"        ","double ",o("discount")," = 0.5;",`
`,"        ","double ",o("pay")," = fare * discount;",`
`,"        ",'System.out.println(name + ": " + pay);',`
`,"    ","}",`
`,"}"]}),e.jsxs("div",{children:[e.jsxs("div",{style:{fontSize:14,color:t.slate,marginBottom:8},children:["Click a variable in the code, then choose. Now: ",e.jsx("strong",{style:{fontFamily:h,color:t.navy},children:n})]}),e.jsx("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:["local","instance","static"].map(l=>e.jsx("button",{onClick:()=>c({...s,[n]:l}),style:d(a===l,P[l]),children:l},l))}),a&&e.jsxs("div",{style:{fontSize:13.5,marginTop:8,color:a===i.ans?t.green:t.red},children:[a===i.ans?"✓ ":`✗ It's ${i.ans}. `,i.why]}),e.jsxs("div",{style:{fontSize:12.5,color:t.muted,marginTop:8},children:[y.filter(l=>s[l.id]===l.ans).length," / ",y.length," right"]})]})]})}const C=`class Student {
    String name;
    int age;
    static String college = "ABC";

    void showDetails() {
        int marks = 90;
        System.out.println("Name: " + name);
        System.out.println("Age: " + age);
        System.out.println("College: " + college);
        System.out.println("Marks: " + marks);
    }
}

public class Main {
    public static void main(String[] args) {
        Student s1 = new Student();
        s1.name = "Arun";
        s1.age = 20;

        Student s2 = new Student();
        s2.name = "Priya";
        s2.age = 21;

        s1.showDetails();
        s2.showDetails();
    }
}`,R={student:{id:"student",kind:"type",title:"All three kinds in one class",task:e.jsx(e.Fragment,{children:"This is the classic syllabus example. Type it and press ▶ Run. Spot the instance variables, the static one and the local one as you type."}),show:C,typeLines:[2,4,7,12],solution:C,hints:["Instance: String name; int age; (no static).",'Static: static String college = "ABC";',"Local: int marks = 90; inside showDetails()."],tests:[{expect:`Name: Arun
Age: 20
College: ABC
Marks: 90
Name: Priya
Age: 21
College: ABC
Marks: 90`}],requires:[{re:/static\s+String\s+college/,msg:"college must be static."},{re:/void\s+showDetails\s*\(\s*\)\s*\{[^}]*int\s+marks\s*=/,msg:"marks is a local variable inside showDetails()."}]},predict:{id:"predict",kind:"predict",title:"Predict: shared or own?",task:e.jsxs(e.Fragment,{children:[e.jsx("code",{children:"boarded"})," is static; ",e.jsx("code",{children:"trips"})," is an instance variable. Each line prints the name, that person's trips, and the total boarded. Type exactly what Java prints."]}),code:`class Bus {
    static int boarded = 0;
    int trips = 0;
    String who;

    void ride() {
        boarded = boarded + 1;
        trips = trips + 1;
        System.out.println(who + " " + trips + " " + boarded);
    }
}

public class Main {
    public static void main(String[] args) {
        Bus a = new Bus();
        a.who = "Asha";
        Bus b = new Bus();
        b.who = "Ravi";
        a.ride();
        b.ride();
        a.ride();
    }
}`,hintCount:2,served:!0},fixStatic:{id:"fixStatic",kind:"fix",title:"Bug: the college that didn't change",task:e.jsxs(e.Fragment,{children:["The college is renamed once, through ",e.jsx("code",{children:"s1"}),", and ",e.jsx("em",{children:"both"})," students should show it: ",e.jsx("code",{children:"Arun: XYZ"})," and ",e.jsx("code",{children:"Priya: XYZ"}),". Right now Priya still shows ABC. Fix the class with one word (don't add a line for s2)."]}),starter:`class Student {
    String name;
    String college = "ABC";
}

public class Main {
    public static void main(String[] args) {
        Student s1 = new Student();
        s1.name = "Arun";
        Student s2 = new Student();
        s2.name = "Priya";

        s1.college = "XYZ";

        System.out.println(s1.name + ": " + s1.college);
        System.out.println(s2.name + ": " + s2.college);
    }
}`,tests:[{expect:`Arun: XYZ
Priya: XYZ`},{hidden:!0,change:[['"XYZ"','"PQR"']]}],hintCount:2,served:!0},myCounter:{id:"myCounter",kind:"make",title:"Your own counter class",task:e.jsxs(e.Fragment,{children:["Write a class (a library book, a cinema ticket, a hostel room…) with ",e.jsx("strong",{children:"one static"})," variable shared by all objects, ",e.jsx("strong",{children:"one instance"})," variable, and a method that uses ",e.jsx("strong",{children:"one local"})," variable. Make two objects in ",e.jsx("code",{children:"main"}),", call the method on both, and print something that shows the static variable is shared."]}),starter:`class Ticket {
    // a static variable

    // an instance variable

    void show() {
        // a local variable, then print
    }
}

public class Main {
    public static void main(String[] args) {
        // two objects, call show() on both
    }
}`,tests:[{}],hintCount:3,served:!0}},j=R,z=[{label:"The Need",kicker:"WHY THREE KINDS?",title:"60 students, one college",blocks:[e.jsx(m,{children:"In Lesson 3.1 every field belonged to one object. That's right for a name, but what about the college name, which is the same for every student? Try renaming the college both ways:"}),e.jsx(N,{}),e.jsxs(b,{children:["Some data belongs to ",e.jsx("strong",{children:"each object"})," (name, age), some to the ",e.jsx("strong",{children:"whole class"})," (college), and some is just a ",e.jsx("strong",{children:"scratch value"})," inside one method (marks). Java has a kind of variable for each."]})]},{label:"Three Homes",kicker:"LOCAL · INSTANCE · STATIC",title:"Where each variable lives",blocks:[e.jsx(m,{children:"Step through the syllabus example and watch three memory areas. Notice which boxes appear once, which once per object, and which come and go."}),e.jsx(E,{}),e.jsxs("div",{className:"fh-two",children:[e.jsx(w,{title:"Where you declare it decides its kind",code:`class Student {
    String name;                  // instance
    static String college = "ABC"; // static

    void showDetails() {
        int marks = 90;           // local
    }
}`}),e.jsx(w,{title:"Lifetime",code:`local    → born when the method starts,
           gone when it returns
instance → born with new, lives as
           long as its object
static   → born when the class loads,
           one copy for the program`})]}),e.jsxs(b,{children:[e.jsx("strong",{children:"Local"}),": inside a method, gone when it ends. ",e.jsx("strong",{children:"Instance"}),": in the class, one per object. ",e.jsx("strong",{children:"Static"}),": in the class with ",e.jsx("code",{children:"static"}),", one shared by all objects."]})]},{label:"Defaults",kicker:"WHAT'S IN AN EMPTY BOX?",title:"Default values",blocks:[e.jsxs(m,{children:["Remember the ",e.jsx("code",{children:"null"})," you saw in Lesson 3.1 when a field was never set? Fields get a default value automatically. Local variables don't. Switch between the two:"]}),e.jsx(L,{}),e.jsx(B,{color:t.orange,icon:"🔧",children:"In C, a local variable you forget to set holds leftover garbage, and the program uses it silently. Java gives fields a safe default and stops the compile if a local is read before it is set. No garbage either way."}),e.jsx(m,{children:"Now classify every variable in this class:"}),e.jsx(F,{}),e.jsxs(b,{children:["Only ",e.jsx("strong",{children:"local"})," variables must be initialised before use. Instance and static variables start at ",e.jsx("code",{children:"0"}),", ",e.jsx("code",{children:"0.0"}),", ",e.jsx("code",{children:"false"})," or ",e.jsx("code",{children:"null"}),"."]})]},{label:"Code It",kicker:"HANDS ON",title:"Shared, own, temporary",blocks:[e.jsx(m,{children:"The syllabus example in real Java, then a shared counter."}),j.student,j.predict,j.fixStatic,e.jsx(m,{children:"Your turn:"}),j.myCounter,e.jsx(b,{children:"Next: a variable that is not allowed to vary. Values like a maximum mark or the number of days in a week should never change, and Java can enforce that."})]}],M=[{q:"A variable declared inside a method is a…",options:["static variable","instance variable","local variable","constant"],served:!0},{q:"100 Student objects exist. How many copies of a static variable college are there?",options:["0","1","100","101"],served:!0},{q:"An instance variable int age; is never assigned. What does printing it show?",options:["Garbage","0","null","A compile error"],served:!0},{q:"Which variable is created fresh every time a method is called?",options:["Static","Instance","Local","All three"],served:!0}];function H(n){return e.jsx(A,{...n,unitId:"Unit4_4",crumb:"MODULE 4 › LESSON 4.4",title:"Local, Instance, Static",sections:z,quiz:M,next:{title:"Lesson 4.5 — Locked Boxes: Constants",text:"Some values must never change. One keyword, final, turns a variable into a constant, and javac guards it for you."}})}export{R as EXERCISES,H as default};
