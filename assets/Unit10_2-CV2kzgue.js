import{j as e,r as f}from"./index-bKGtgwdj.js";import{L as F,P as x,K as y,N as w,b as k}from"./Lesson-BnauvtxQ.js";import{T as t,C as l,t as u,M as O}from"./CodeExercise-Cgpj2cX0.js";import"./programs-BSGSBUqq.js";import"./grade-CIlBGfYX.js";const j=(n,o=t.navy)=>({padding:"7px 13px",borderRadius:999,cursor:"pointer",fontFamily:"inherit",fontSize:13.5,border:`1.5px solid ${n?o:t.border}`,background:n?o:t.card,color:n?"#fff":t.slate}),N={fontFamily:l,fontSize:13.5,background:t.codeBg,border:`1px solid ${t.border}`,borderRadius:10,padding:"8px 12px",margin:"8px 0",lineHeight:1.6,overflowX:"auto",whiteSpace:"pre"},I=[{sig:"Student()",body:'name = "Unknown"; roll = 0;'},{sig:"Student(String name)",body:"this.name = name; roll = 0;"},{sig:"Student(String name, int roll)",body:"this.name = name; this.roll = roll;"}],C=[{call:"new Student()",hit:0,name:'"Unknown"',roll:0,say:"A new admission with no details yet."},{call:'new Student("Asha")',hit:1,name:'"Asha"',roll:0,say:"Name known, roll number not given yet."},{call:'new Student("Ravi", 15)',hit:2,name:'"Ravi"',roll:15,say:"Everything known up front."},{call:"new Student(15)",hit:-1,say:"No constructor takes just an int: compile error 'The constructor Student(int) is undefined'."}];function E(){const[n,o]=f.useState(0),s=C[n];return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsx("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:C.map((a,r)=>e.jsx("button",{onClick:()=>o(r),style:{...j(n===r,t.blue),fontFamily:l},children:a.call},a.call))}),e.jsxs("div",{style:{display:"flex",gap:14,flexWrap:"wrap",alignItems:"flex-start",marginTop:10},children:[e.jsx("div",{style:{display:"grid",gap:6,flex:"1 1 300px"},children:I.map((a,r)=>e.jsxs("div",{style:{fontFamily:l,fontSize:13,padding:"6px 10px",borderRadius:8,border:`2px solid ${s.hit===r?t.green:t.border}`,background:s.hit===r?u(t.green,"12"):t.card},children:[e.jsx("div",{style:{fontWeight:700},children:a.sig}),e.jsx("div",{style:{color:t.slate},children:a.body})]},a.sig))}),e.jsxs("div",{style:{border:`2px solid ${s.hit===-1?t.red:t.purple}`,borderRadius:10,padding:10,minWidth:170,background:u(s.hit===-1?t.red:t.purple,"08")},children:[e.jsx("div",{style:{fontFamily:O,fontSize:11,color:s.hit===-1?t.red:t.purple},children:s.hit===-1?"no object made":"heap: Student object"}),s.hit!==-1&&e.jsxs(e.Fragment,{children:[e.jsxs("div",{style:{fontFamily:l,fontSize:14},children:["name = ",s.name]}),e.jsxs("div",{style:{fontFamily:l,fontSize:14},children:["roll = ",s.roll]})]})]})]}),e.jsx("div",{style:{fontSize:14,color:s.hit===-1?t.red:t.slate,marginTop:8},children:s.say})]})}const b=[{at:0,say:'new Student("Asha") matches Student(String name).'},{at:1,say:"Its only line is this(name, 0): hand over to the two-parameter constructor."},{at:2,say:'Student(String, int) does the real work: this.name = "Asha"; this.roll = 0;'},{at:3,say:"Back in Student(String): nothing left to do. The object is ready. The setting-up code lives in ONE place."}],L=[["Student(String name) {",0],["    this(name, 0);",1],["}",3],["",-1],["Student(String name, int roll) {",2],["    this.name = name;",2],["    this.roll = roll;",2],["}",2]];function q(){const[n,o]=f.useState(0),s=b[n],a=n===b.length-1;return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsx("div",{style:{...N,padding:"6px 0"},children:L.map(([r,m],p)=>e.jsx("div",{style:{padding:"0 12px",background:m===s.at?u(t.amber,"30"):"transparent",minHeight:"1.6em"},children:r},p))}),e.jsx("div",{style:{fontSize:14,color:t.slate,margin:"6px 0"},children:s.say}),e.jsxs("div",{style:{display:"flex",gap:8},children:[e.jsx("button",{onClick:()=>o(Math.max(0,n-1)),style:k(t.card,t.navy),children:"◀ Back"}),e.jsx("button",{disabled:a,onClick:()=>o(n+1),style:k(a?t.muted:t.navy,"#fff",a),children:"Step ▶"}),e.jsxs("span",{style:{fontFamily:O,fontSize:12,color:t.muted,alignSelf:"center"},children:[n+1," / ",b.length]})]})]})}const h=["byte","short","int","long","float","double"],T=[{arg:"5",type:"int"},{arg:"'A'",type:"char"},{arg:"5L",type:"long"},{arg:"2.5f",type:"float"},{arg:"(byte) 3",type:"byte"}],R={"int + double":["int","double"],"long + double":["long","double"],"only double":["double"]};function z(){const[n,o]=f.useState(0),[s,a]=f.useState("int + double"),r=T[n],m=R[s],p=r.type==="char"?2:h.indexOf(r.type);let d=null;for(let i=p;i<h.length;i++)if(m.includes(h[i])){d=h[i];break}return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsx("div",{style:{fontSize:13,color:t.muted,marginBottom:4},children:"Versions of f() that exist:"}),e.jsx("div",{style:{display:"flex",gap:6,flexWrap:"wrap",marginBottom:8},children:Object.keys(R).map(i=>e.jsx("button",{onClick:()=>a(i),style:j(s===i,t.purple),children:i},i))}),e.jsx("div",{style:{fontSize:13,color:t.muted,marginBottom:4},children:"The call:"}),e.jsx("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:T.map((i,c)=>e.jsxs("button",{onClick:()=>o(c),style:{...j(n===c,t.blue),fontFamily:l},children:["f(",i.arg,")"]},i.arg))}),e.jsxs("div",{style:{display:"flex",gap:4,flexWrap:"wrap",alignItems:"center",margin:"12px 0"},children:[r.type==="char"&&e.jsxs(e.Fragment,{children:[e.jsx("div",{style:{fontFamily:l,fontSize:13,padding:"6px 10px",borderRadius:8,border:`2px solid ${t.orange}`,background:u(t.orange,"10")},children:"char"}),e.jsx("span",{style:{color:t.muted},children:"→"})]}),h.map((i,c)=>{const S=c>=p&&(d===null||c<=h.indexOf(d)),v=i===d;return e.jsxs("span",{style:{display:"flex",alignItems:"center",gap:4},children:[e.jsxs("div",{style:{fontFamily:l,fontSize:13,padding:"6px 10px",borderRadius:8,border:`2px solid ${v?t.green:S?t.amber:t.border}`,background:v?u(t.green,"14"):S?u(t.amber,"14"):t.card,color:c<p?t.muted:t.text},children:[i,m.includes(i)&&e.jsx("span",{style:{color:t.purple},children:" ●"})]}),c<h.length-1&&e.jsx("span",{style:{color:t.muted},children:"→"})]},i)})]}),e.jsx("div",{style:{fontSize:14,color:d?t.green:t.red},children:d?e.jsxs(e.Fragment,{children:["f(",r.arg,") runs ",e.jsxs("strong",{style:{fontFamily:l},children:["f(",d," x)"]}),d===r.type?": an exact match.":`: no f(${r.type}), so Java climbed the ladder to the first version that exists.`]}):e.jsxs(e.Fragment,{children:["Compile error: no version of f() is at or above ",r.type," on the ladder. Java never narrows on its own."]})}),e.jsx("div",{style:{fontSize:12.5,color:t.muted,marginTop:4},children:"● = a version of f() exists for that type. A char climbs in at int."})]})}const A=`class Student {
    String name;
    int roll;

    Student() {
        this("Unknown", 0);
    }

    Student(String name) {
        this(name, 0);
    }

    Student(String name, int roll) {
        this.name = name;
        this.roll = roll;
    }

    void show() {
        System.out.println(name + " " + roll);
    }
}

public class Main {
    public static void main(String[] args) {
        new Student().show();
        new Student("Asha").show();
        new Student("Ravi", 15).show();
    }
}`,W={studentTyped:{id:"studentTyped",kind:"type",title:"Three constructors, one does the work",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," a ",e.jsx("code",{children:"Student"})," can be made with no details, with a name only, or with a name and roll number, and only one constructor does the real work. Type the two ",e.jsx("code",{children:"this(...)"})," calls, the full constructor's header, and ",e.jsx("code",{children:"main"}),"'s header."]}),show:A,typeLines:[6,10,13,24],solution:A,hints:['this("Unknown", 0);',"this(name, 0);","Student(String name, int roll) {","public static void main(String[] args) {"],tests:[{expect:`Unknown 0
Asha 0
Ravi 15`}],requires:[{re:/this\s*\(\s*name\s*,\s*0\s*\)/,msg:"Let Student(String name) hand over with this(name, 0);"}]},widen:{id:"widen",kind:"predict",title:"Predict: climb the ladder",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," only ",e.jsx("code",{children:"f(int)"})," and ",e.jsx("code",{children:"f(double)"})," exist. ",e.jsx("code",{children:"main"})," calls ",e.jsx("code",{children:"f"})," with an ",e.jsx("code",{children:"int"}),", a ",e.jsx("code",{children:"char"}),", a ",e.jsx("code",{children:"long"})," and a ",e.jsx("code",{children:"float"}),". Which version runs each time? Four lines."]}),code:`public class Main {
    static void f(int x) {
        System.out.println("int");
    }

    static void f(double x) {
        System.out.println("double");
    }

    public static void main(String[] args) {
        f(5);
        f('A');
        f(5L);
        f(2.5f);
    }
}`,hintCount:2,served:!0},fixPay:{id:"fixPay",kind:"fix",title:"Bug: Java can't decide",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," pay a bill of 250 with a tip of 20 by calling the right ",e.jsx("code",{children:"pay"})," method. It should print ",e.jsx("code",{children:"Bill 250, tip 20.0"}),". Java says the call is ",e.jsx("em",{children:"ambiguous"}),". Change the call (not the methods) so only one version fits exactly."]}),starter:`public class Main {
    static void pay(int bill, double tip) {
        System.out.println("Bill " + bill + ", tip " + tip);
    }

    static void pay(double amount, int table) {
        System.out.println("Amount " + amount + " at table " + table);
    }

    public static void main(String[] args) {
        pay(250, 20);
    }
}`,tests:[{expect:"Bill 250, tip 20.0"},{hidden:!0,change:[["pay(250,","pay(400,"]]}],hintCount:2,served:!0},rect:{id:"rect",kind:"make",title:"Make: a square is a rectangle",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," a square is a rectangle whose sides are equal: make a ",e.jsx("code",{children:"Rect"})," from one number as well as from two. Add a constructor ",e.jsx("code",{children:"Rect(int side)"})," that uses ",e.jsx("code",{children:"this(...)"})," to call the two-number constructor. Expected: ",e.jsx("code",{children:"25"})," then ",e.jsx("code",{children:"12"}),"."]}),starter:`class Rect {
    int w;
    int h;

    Rect(int w, int h) {
        this.w = w;
        this.h = h;
    }

    // add Rect(int side) here

    int area() {
        return w * h;
    }
}

public class Main {
    public static void main(String[] args) {
        System.out.println(new Rect(5).area());
        System.out.println(new Rect(3, 4).area());
    }
}`,tests:[{expect:`25
12`},{hidden:!0,probe:'Rect a = new Rect(7), b = new Rect(2, 9); System.out.println(a.area()); System.out.println(a.w + " x " + a.h); System.out.println(b.area());'}],hintCount:2,served:!0}},g=W,B=[{label:"Many Ways In",kicker:"CONSTRUCTOR OVERLOADING",title:"Three ways to admit a student",blocks:[e.jsx(x,{children:"Constructors are overloaded the same way methods are (Lesson 10.1): same name, different parameters. Pick how the student arrives:"}),e.jsx(E,{}),e.jsx(y,{children:"Overloaded constructors let callers create an object with as much or as little detail as they have."})]},{label:"this(...)",kicker:"CHAINING",title:"Write the setting-up code once",blocks:[e.jsxs(x,{children:["Three constructors could each repeat ",e.jsx("code",{children:"this.name = …; this.roll = …;"}),". Instead, the shorter ones pass their values to the full one with ",e.jsx("code",{children:"this(...)"}),". Step through ",e.jsx("code",{children:'new Student("Asha")'}),":"]}),e.jsx(q,{}),e.jsxs(w,{color:t.blue,icon:"↪️",children:[e.jsx("code",{children:"this(...)"})," calls another constructor of the ",e.jsx("em",{children:"same"})," class; ",e.jsx("code",{children:"super(...)"})," (Lesson 9.2) calls the ",e.jsx("em",{children:"parent's"}),". Both must be the first line, so a constructor can have one or the other, not both."]}),e.jsx(y,{children:"Short constructors fill in defaults and call the full one. A change to the setting-up code is made in one place."})]},{label:"Closest Match",kicker:"TYPE PROMOTION",title:"No exact match? Java climbs",blocks:[e.jsx(x,{children:"If no version takes exactly the argument's type, Java widens it step by step (Lesson 4.2) and takes the first version it reaches. Choose which versions exist, then try each call:"}),e.jsx(z,{}),e.jsxs(w,{color:t.red,icon:"🤷",children:["If two versions are equally close, for example ",e.jsx("code",{children:"pay(int, double)"})," and ",e.jsx("code",{children:"pay(double, int)"})," called as ",e.jsx("code",{children:"pay(250, 20)"}),', Java refuses: "The method pay is ambiguous". You fix that one in Code It.']}),e.jsx(y,{children:"Exact match, else the nearest widening. Never narrowing, and never a guess between two equal choices."})]},{label:"Code It",kicker:"HANDS ON",title:"Chain, predict, decide",blocks:[e.jsx(x,{children:"Type a three-constructor Student, predict the ladder, fix an ambiguous call, then build a square from a rectangle."}),g.studentTyped,g.widen,g.fixPay,g.rect,e.jsx(y,{children:"All of this was decided at compile time. Lesson 10.3: a call where Java waits until the program runs to decide."})]}],M=[{q:"What does this(name, 0) do inside a constructor?",options:["Calls the parent's constructor","Calls another constructor of the same class","Creates a second object","Sets this to null"],served:!0},{q:"Only f(int) and f(double) exist. Which runs for f('B')?",options:["f(int)","f(double)","Compile error","Neither; it prints B"],served:!0},{q:"Only f(int) exists. What happens with f(5L)?",options:["f(int) runs with 5","Compile error","Runtime error","It is rounded"],served:!0},{q:"Where can this(...) appear?",options:["Anywhere in a method","First line of a constructor","Last line of a constructor","Only in main"],served:!0}];function $(n){return e.jsx(F,{...n,unitId:"Unit10_2",crumb:"MODULE 10 › LESSON 10.2",title:"Overloaded Constructors and this(...)",sections:B,quiz:M,next:{title:"Lesson 10.3 — Overriding: One Call, Many Behaviours",text:"Animal a = new Dog(); a.sound(); prints Woof. The variable says Animal; the object decides."}})}export{W as EXERCISES,$ as default};
