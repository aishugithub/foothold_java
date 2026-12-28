import{j as e,r as f}from"./index-bKGtgwdj.js";import{L as P,P as u,K as m,N as T,b as M}from"./Lesson-BnauvtxQ.js";import{T as n,C as g,t as v}from"./CodeExercise-Cgpj2cX0.js";import"./programs-BSGSBUqq.js";import"./grade-CIlBGfYX.js";const j=(t,l=n.navy)=>({padding:"7px 13px",borderRadius:999,cursor:"pointer",fontFamily:"inherit",fontSize:13.5,border:`1.5px solid ${t?l:n.border}`,background:t?l:n.card,color:t?"#fff":n.slate}),E={fontFamily:g,fontSize:13.5,background:n.codeBg,border:`1px solid ${n.border}`,borderRadius:10,padding:"8px 12px",margin:"8px 0",lineHeight:1.6,overflowX:"auto",whiteSpace:"pre"};function W({nodes:t,edges:l,bad:s}){const d=a=>({x:a.x*360,y:a.y*200});return e.jsxs("svg",{viewBox:"0 0 360 200",style:{width:"100%",maxWidth:380,height:"auto",display:"block"},children:[e.jsxs("defs",{children:[e.jsx("marker",{id:"ah",markerWidth:"8",markerHeight:"8",refX:"7",refY:"4",orient:"auto",children:e.jsx("path",{d:"M0,0 L8,4 L0,8 z",fill:n.slate})}),e.jsx("marker",{id:"ahr",markerWidth:"8",markerHeight:"8",refX:"7",refY:"4",orient:"auto",children:e.jsx("path",{d:"M0,0 L8,4 L0,8 z",fill:n.red})})]}),l.map(([a,i],o)=>{const p=d(t[a]),x=d(t[i]),b=s&&s.includes(o);return e.jsx("line",{x1:p.x,y1:p.y-34/2,x2:x.x,y2:x.y+34/2+2,stroke:b?n.red:n.slate,strokeWidth:"2",strokeDasharray:b?"5 4":"0",markerEnd:b?"url(#ahr)":"url(#ah)"},o)}),Object.entries(t).map(([a,i])=>{const o=d(i);return e.jsxs("g",{children:[e.jsx("rect",{x:o.x-96/2,y:o.y-34/2,width:96,height:34,rx:"8",fill:i.iface?v(n.teal,"18"):n.card,stroke:i.iface?n.teal:n.purple,strokeWidth:"2",strokeDasharray:i.iface?"4 3":"0"}),e.jsx("text",{x:o.x,y:o.y+5,textAnchor:"middle",fontSize:"13",fontFamily:"ui-monospace, Consolas, monospace",fill:n.navy,children:a})]},a)})]})}const C={single:{name:"Single",ok:!0,nodes:{Person:{x:.5,y:.22},Student:{x:.5,y:.78}},edges:[["Student","Person"]],code:`class Person { }
class Student extends Person { }`,say:"One parent, one child. The simplest family."},multi:{name:"Multilevel",ok:!0,nodes:{Vehicle:{x:.5,y:.13},Car:{x:.5,y:.5},ECar:{x:.5,y:.87}},edges:[["Car","Vehicle"],["ECar","Car"]],code:`class Vehicle { }
class Car extends Vehicle { }
class ECar extends Car { }`,say:"A chain: grandparent → parent → child. ECar gets everything from Car AND Vehicle."},hier:{name:"Hierarchical",ok:!0,nodes:{Person:{x:.5,y:.22},Student:{x:.2,y:.78},Staff:{x:.8,y:.78}},edges:[["Student","Person"],["Staff","Person"]],code:`class Person { }
class Student extends Person { }
class Staff extends Person { }`,say:"One parent, many children. Student and Staff are siblings: both get Person's members, but not each other's."},multiple:{name:"Multiple",ok:!1,nodes:{Camera:{x:.2,y:.22},Music:{x:.8,y:.22},Phone:{x:.5,y:.78}},edges:[["Phone","Camera"],["Phone","Music"]],bad:[0,1],code:"class Phone extends Camera, Music { }   // ✗ compile error",say:"One child, two parent CLASSES. Java does not allow this with classes. It does allow it with interfaces (Lesson 9.5)."},hybrid:{name:"Hybrid",ok:!1,nodes:{A:{x:.5,y:.13},B:{x:.2,y:.5},C:{x:.8,y:.5},D:{x:.5,y:.87}},edges:[["B","A"],["C","A"],["D","B"],["D","C"]],bad:[2,3],code:`class B extends A { }
class C extends A { }
class D extends B, C { }   // ✗ the multiple part fails`,say:"A mix of two or more types. Any part that needs multiple class parents is not allowed in Java; build that part with interfaces."}};function A(){const[t,l]=f.useState("single"),s=C[t];return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsx("div",{style:{display:"flex",gap:6,flexWrap:"wrap",marginBottom:8},children:Object.entries(C).map(([c,r])=>e.jsxs("button",{onClick:()=>l(c),style:j(t===c,r.ok?n.blue:n.red),children:[r.name,r.ok?"":" ✗"]},c))}),e.jsxs("div",{style:{display:"flex",gap:14,flexWrap:"wrap",alignItems:"center"},children:[e.jsx("div",{style:{flex:"1 1 260px",border:`1px solid ${n.border}`,borderRadius:12,background:n.surface,padding:6},children:e.jsx(W,{nodes:s.nodes,edges:s.edges,bad:s.bad})}),e.jsxs("div",{style:{flex:"1 1 260px"},children:[e.jsx("div",{style:E,children:s.code}),e.jsx("div",{style:{fontSize:14,color:s.ok?n.slate:n.red},children:s.say})]})]}),e.jsx("div",{style:{fontSize:12.5,color:n.muted,marginTop:6},children:'Arrows point from child to parent: "extends".'})]})}function D(){const[t,l]=f.useState(null);return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:{display:"flex",gap:14,flexWrap:"wrap",alignItems:"flex-start"},children:[e.jsx("div",{style:{...E,flex:"1 1 280px",margin:0},children:`class Camera {
    void click() { System.out.println("Photo taken"); }
}
class Music {
    void click() { System.out.println("Song paused"); }
}
class Phone extends Camera, Music { }   // imagine

new Phone().click();   // ???`}),e.jsxs("div",{style:{flex:"1 1 220px"},children:[e.jsx("div",{style:{fontSize:14,marginBottom:6},children:"You're the JVM. Which click() runs?"}),e.jsx("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:["Photo taken","Song paused","Both"].map(s=>e.jsx("button",{onClick:()=>l(s),style:j(t===s,n.amber),children:s},s))}),t&&e.jsxs("div",{style:{fontSize:14,color:n.red,marginTop:8},children:[`There is no right answer, and that's the problem. "`,t,'" is as good a guess as any other. To avoid this ambiguity (the ',e.jsx("strong",{children:"diamond problem"}),"), Java allows only ONE parent class."]})]})]}),e.jsx(T,{color:n.orange,icon:"🔁",children:"C++ allows multiple class parents and needs extra rules (virtual inheritance) to sort out this mess. Java's designers kept it simple: one parent class, but as many interfaces as you like."})]})}const h=[{cls:"ECar",methods:["charge()"]},{cls:"Car",methods:["drive()","honk()"]},{cls:"Vehicle",methods:["start()","honk()"]}];function I(){const[t,l]=f.useState(null),[s,c]=f.useState(0),r=t?h.findIndex(a=>a.methods.includes(t)):-1,k=r===-1?h.length:r,S=a=>{l(a),c(0)},d=t&&s>=k;return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:{fontSize:14,marginBottom:6},children:[e.jsx("code",{children:"ECar e = new ECar();"})," Call a method:"]}),e.jsx("div",{style:{display:"flex",gap:6,flexWrap:"wrap",marginBottom:10},children:["charge()","drive()","start()","honk()","fly()"].map(a=>e.jsxs("button",{onClick:()=>S(a),style:{...j(t===a,n.blue),fontFamily:g},children:["e.",a]},a))}),e.jsx("div",{style:{display:"flex",flexDirection:"column-reverse",gap:6,maxWidth:360},children:h.map((a,i)=>{const o=t&&i===Math.min(s,h.length-1)&&!d,p=t&&d&&i===r,x=t&&i<s&&i!==r;return e.jsxs("div",{style:{border:`2px solid ${p?n.green:o?n.amber:n.border}`,borderRadius:10,padding:"6px 12px",background:p?v(n.green,"10"):o?v(n.amber,"14"):n.card,opacity:x?.55:1},children:[e.jsx("span",{style:{fontFamily:g,fontWeight:700},children:a.cls}),i?"":" (the object's class)",e.jsx("div",{style:{fontFamily:g,fontSize:13,color:n.slate},children:a.methods.join("  ")})]},a.cls)})}),t&&e.jsxs("div",{style:{marginTop:8,display:"flex",gap:8,alignItems:"center",flexWrap:"wrap"},children:[!d&&e.jsx("button",{onClick:()=>c(s+1),style:M(),children:"Not here, go up ▲"}),e.jsx("span",{style:{fontSize:14,color:d?r===-1?n.red:n.green:n.slate},children:d?r===-1?`Not found anywhere up the chain: compile error "The method ${t} is undefined for the type ECar".`:r===0?"Found in ECar itself.":`Found in ${h[r].cls}.${t==="honk()"?" Car's honk() overrides Vehicle's, so Vehicle's is never reached.":""}`:`Is ${t} in ${h[s].cls}?`})]})]})}const w=`class Vehicle {
    void start() {
        System.out.println("Engine on");
    }
}

class Car extends Vehicle {
    void drive() {
        System.out.println("Driving");
    }
}

class ECar extends Car {
    void charge() {
        System.out.println("Charging");
    }
}

public class Main {
    public static void main(String[] args) {
        ECar e = new ECar();
        e.start();
        e.drive();
        e.charge();
    }
}`,V={multi:{id:"multi",kind:"type",title:"Multilevel: three generations",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," an electric car is a car, and a car is a vehicle (multilevel inheritance): make an ",e.jsx("code",{children:"ECar"})," start, drive and charge. Type both ",e.jsx("code",{children:"extends"})," lines, a ",e.jsx("code",{children:"println"})," and the calls. ",e.jsx("code",{children:"e"})," reaches methods two levels up."]}),show:w,typeLines:[3,7,13,22],solution:w,hints:['System.out.println("Engine on");',"class Car extends Vehicle {","class ECar extends Car {","e.start();"],tests:[{expect:`Engine on
Driving
Charging`}],requires:[{re:/class\s+Car\s+extends\s+Vehicle/,msg:"Car should extend Vehicle."},{re:/class\s+ECar\s+extends\s+Car/,msg:"ECar should extend Car."}]},hier:{id:"hier",kind:"predict",title:"Predict: siblings",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," Person → Student and Person → Staff (the course plan's example): two children share one parent. A student and a staff member each say hello, then do their own job. Predict all four lines."]}),code:`class Person {
    String name;

    Person(String name) {
        this.name = name;
    }

    void hello() {
        System.out.println("Hello, " + name);
    }
}

class Student extends Person {
    Student(String name) {
        super(name);
    }

    void study() {
        System.out.println(name + " is studying");
    }
}

class Staff extends Person {
    Staff(String name) {
        super(name);
    }

    void teach() {
        System.out.println(name + " is teaching");
    }
}

public class Main {
    public static void main(String[] args) {
        Student s = new Student("Asha");
        Staff t = new Staff("Meena");
        s.hello();
        t.hello();
        s.study();
        t.teach();
    }
}`,hintCount:2,served:!0},fixMultiple:{id:"fixMultiple",kind:"fix",title:"Bug: two parents",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," a ",e.jsx("code",{children:"Topper"})," is a student with a rank: print the topper's name and rank. Someone tried multiple inheritance. Make ",e.jsx("code",{children:"Topper"})," extend ",e.jsx("code",{children:"Student"})," only (Student already extends Person, so Topper still gets ",e.jsx("code",{children:"name"}),"). Expected: ",e.jsx("code",{children:"Kavya"})," then ",e.jsx("code",{children:"Rank 1"}),"."]}),starter:`class Person {
    String name = "Kavya";
}

class Student extends Person {
    int rank = 1;
}

class Topper extends Student, Person {
    void show() {
        System.out.println(name);
        System.out.println("Rank " + rank);
    }
}

public class Main {
    public static void main(String[] args) {
        new Topper().show();
    }
}`,tests:[{expect:`Kavya
Rank 1`},{hidden:!0,change:[['"Kavya"','"Om"'],["rank = 1","rank = 3"]]}],hintCount:2,served:!0},puppy:{id:"puppy",kind:"make",title:"Make: a multilevel pet",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," build a three-level family: Animal → Dog → Puppy, where a puppy can eat, bark and whimper. Write ",e.jsx("code",{children:"Dog extends Animal"})," with ",e.jsx("code",{children:"bark()"})," printing ",e.jsx("code",{children:"Woof"}),", and ",e.jsx("code",{children:"Puppy extends Dog"})," with ",e.jsx("code",{children:"weep()"})," printing ",e.jsx("code",{children:"Whimper"}),". Expected: ",e.jsx("code",{children:"Eating"}),", ",e.jsx("code",{children:"Woof"}),", ",e.jsx("code",{children:"Whimper"}),"."]}),starter:`class Animal {
    void eat() {
        System.out.println("Eating");
    }
}

// Dog and Puppy here

public class Main {
    public static void main(String[] args) {
        Puppy p = new Puppy();
        p.eat();
        p.bark();
        p.weep();
    }
}`,tests:[{expect:`Eating
Woof
Whimper`},{hidden:!0,probe:"Dog d = new Dog(); d.bark(); d.eat(); Puppy p = new Puppy(); p.weep(); d = p; d.bark();"}],hintCount:2,served:!0}},y=V,L=[{label:"Five Shapes",kicker:"TYPES OF INHERITANCE",title:"Every shape a family can take",blocks:[e.jsx(u,{children:"Textbooks list five types of inheritance. Three work with Java classes; two need help. Tap each:"}),e.jsx(A,{}),e.jsxs(m,{children:["With classes, Java supports ",e.jsx("strong",{children:"single, multilevel and hierarchical"}),". ",e.jsx("strong",{children:"Multiple"})," (and the multiple part of hybrid) needs interfaces."]})]},{label:"Diamond",kicker:"WHY NOT MULTIPLE?",title:"The diamond problem",blocks:[e.jsxs(u,{children:["Suppose Java let a Phone extend both Camera and Music, and both had a ",e.jsx("code",{children:"click()"})," method:"]}),e.jsx(D,{}),e.jsx(m,{children:'One parent class only. That rule removes the "which version?" question completely.'})]},{label:"Lookup",kicker:"SEE IT RUN",title:"Walking up the family tree",blocks:[e.jsx(u,{children:"When you call a method, Java first looks in the object's own class, then its parent, then the grandparent, until it finds it. Try each call:"}),e.jsx(I,{}),e.jsx(m,{children:"Search starts at the object's class and climbs. The first match wins, so a child's override hides the parent's version."})]},{label:"Code It",kicker:"HANDS ON",title:"Multilevel and hierarchical",blocks:[e.jsx(u,{children:"Type a three-generation chain, predict siblings, remove a second parent, then build a chain yourself."}),y.multi,y.hier,y.fixMultiple,y.puppy,e.jsx(m,{children:`Our Vehicle never really starts anything: what does a plain "vehicle" do? Lesson 9.4: abstract classes that can't be created, and final ones that can't be extended.`})]}],B=[{q:"Vehicle → Car → ECar is which type?",options:["Single","Multilevel","Hierarchical","Multiple"],served:!0},{q:"Person → Student and Person → Staff is which type?",options:["Hierarchical","Multilevel","Multiple","Hybrid"],served:!0},{q:"Why doesn't Java allow class C extends A, B?",options:["It's too slow","To avoid ambiguity when both parents have the same method (diamond problem)","Because C must be abstract","It is allowed"],served:!0},{q:"e.honk() where Car and Vehicle both define honk() and e is an ECar (ECar extends Car extends Vehicle). Which runs?",options:["Vehicle's","Car's","Both","Compile error"],served:!0}];function q(t){return e.jsx(P,{...t,unitId:"Unit9_3",crumb:"MODULE 9 › LESSON 9.3",title:"Types of Inheritance",sections:L,quiz:B,next:{title:"Lesson 9.4 — Abstract Classes and final",text:'What is the area of a "shape"? abstract forces every child to answer, and final says no more changes.'}})}export{V as EXERCISES,q as default};
