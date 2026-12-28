import{j as e,r as y}from"./index-bKGtgwdj.js";import{L as z,P as x,N as k,K as f,b as w}from"./Lesson-BnauvtxQ.js";import{T as t,C as r,t as b,M as p}from"./CodeExercise-Cgpj2cX0.js";import"./programs-BSGSBUqq.js";import"./grade-CIlBGfYX.js";const g=(n,o=t.navy)=>({padding:"7px 13px",borderRadius:999,cursor:"pointer",fontFamily:"inherit",fontSize:13.5,border:`1.5px solid ${n?o:t.border}`,background:n?o:t.card,color:n?"#fff":t.slate}),F={fontFamily:r,fontSize:13.5,background:t.codeBg,border:`1px solid ${t.border}`,borderRadius:10,padding:"8px 12px",margin:"8px 0",lineHeight:1.6,overflowX:"auto"},L=["class Report {","    int marks = 70;","","    void print(int bonus) {","        int total = marks + bonus;","        for (int i = 1; i <= 2; i++) {",'            String msg = "Copy " + i;','            System.out.println(msg + ": " + total);',"        }","        System.out.println(total);","    }","","    void reset() {","        marks = 0;","    }","}"],C=[["marks","field",t.purple,1,14,"Declared in the class, outside any method: every method of the class can use it."],["bonus","parameter",t.blue,3,10,"A parameter is visible in its whole method, and nowhere else."],["total","local",t.teal,4,10,"A local is visible from its declaration to the } that closes its block."],["i","loop variable",t.orange,5,8,"Declared in the for header: it exists only inside that loop."],["msg","block variable",t.red,6,8,"Declared inside the loop body: born and gone again every round."]],N=[["Can line 10 (the last println) use msg?",!1,"No. msg's block closed at line 9. Using it gives 'cannot find symbol'."],["Can reset() use marks?",!0,"Yes. marks is a field: the whole class can see it."],["Can reset() use total?",!1,"No. total belongs to print(). reset() has never heard of it."]];function R(){const[n,o]=y.useState(0),[i,l]=y.useState({}),[,,d,h,m,v]=C[n];return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsx("div",{style:{display:"flex",gap:6,flexWrap:"wrap",marginBottom:6},children:C.map(([c,s,j],a)=>e.jsxs("button",{onClick:()=>o(a),style:{...g(n===a,j),fontFamily:r},children:[c," ",e.jsxs("span",{style:{fontFamily:"inherit",fontSize:11,opacity:.8},children:["(",s,")"]})]},c))}),e.jsx("div",{style:{...F},children:L.map((c,s)=>e.jsxs("div",{style:{display:"flex",whiteSpace:"pre",background:s>=h&&s<=m?b(d,"1C"):"transparent",borderLeft:`4px solid ${s>=h&&s<=m?d:"transparent"}`,minHeight:20},children:[e.jsx("span",{style:{width:26,color:t.muted,textAlign:"right",paddingRight:8},children:s+1}),c]},s))}),e.jsx("div",{style:{fontSize:14,color:d,marginBottom:10},children:v}),N.map(([c,s,j],a)=>e.jsxs("div",{style:{display:"flex",gap:6,alignItems:"center",flexWrap:"wrap",marginBottom:6,fontSize:14},children:[e.jsx("span",{style:{flex:"1 1 260px"},children:c}),e.jsx("button",{onClick:()=>l({...i,[a]:!0}),style:g(i[a]===!0,i[a]===!0?s?t.green:t.red:t.navy),children:"Yes"}),e.jsx("button",{onClick:()=>l({...i,[a]:!1}),style:g(i[a]===!1,i[a]===!1?s?t.red:t.green:t.navy),children:"No"}),i[a]!==void 0&&e.jsxs("div",{style:{flexBasis:"100%",fontSize:13,color:i[a]===s?t.green:t.red},children:[i[a]===s?"✓ ":"✗ ",j]})]},a))]})}const S=[{code:"main starts",stack:[["main",[]]],heap:null,say:"main's frame is made on the stack."},{code:"Report r = new Report();",stack:[["main",[["r","→ #1"]]]],heap:"live",say:"The object is born on the heap with marks = 70. r holds an arrow to it."},{code:"r.print(5);",stack:[["main",[["r","→ #1"]]],["print",[["bonus",5]]]],heap:"live",say:"A new frame for print(): the parameter bonus is born."},{code:"int total = marks + bonus;",stack:[["main",[["r","→ #1"]]],["print",[["bonus",5],["total",75]]]],heap:"live",say:"total is born. It reads marks from the object."},{code:'String msg = "Copy " + i;   // i = 1',stack:[["main",[["r","→ #1"]]],["print",[["bonus",5],["total",75],["i",1],["msg",'"Copy 1"']]]],heap:"live",say:"i is born with the loop; msg is born inside the body."},{code:'String msg = "Copy " + i;   // i = 2',stack:[["main",[["r","→ #1"]]],["print",[["bonus",5],["total",75],["i",2],["msg",'"Copy 2"']]]],heap:"live",say:"The first msg died at the end of round 1. This is a brand-new msg."},{code:"loop ends",stack:[["main",[["r","→ #1"]]],["print",[["bonus",5],["total",75]]]],heap:"live",say:"i and msg are gone: their blocks closed."},{code:"print() returns",stack:[["main",[["r","→ #1"]]]],heap:"live",say:"print's whole frame is gone: bonus and total died. The object (and marks) lives on."},{code:"r = null;",stack:[["main",[["r","null"]]]],heap:"garbage",say:"No arrow points at the object any more. The garbage collector will reclaim it (Lesson 2.3)."}];function T(){const[n,o]=y.useState(0),i=S[n],l=n===S.length-1;return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsx("div",{style:{fontFamily:r,fontSize:15,background:b(t.amber,"22"),borderRadius:8,padding:"6px 10px",marginBottom:8},children:i.code}),e.jsxs("div",{style:{display:"flex",gap:12,flexWrap:"wrap"},children:[e.jsxs("div",{style:{flex:"1 1 220px"},children:[e.jsx("div",{style:{fontFamily:p,fontSize:11,color:t.bronze,letterSpacing:1.2,marginBottom:4},children:"STACK"}),e.jsx("div",{style:{display:"flex",flexDirection:"column-reverse",gap:6},children:i.stack.map(([d,h])=>e.jsxs("div",{style:{border:`2px solid ${t.teal}`,borderRadius:10,padding:"6px 10px",background:b(t.teal,"0C")},children:[e.jsxs("div",{style:{fontFamily:p,fontSize:12,color:t.teal,fontWeight:700},children:[d,"()"]}),h.length===0&&e.jsx("div",{style:{fontSize:12.5,color:t.muted},children:"(empty)"}),h.map(([m,v])=>e.jsxs("div",{style:{fontFamily:r,fontSize:14},children:[m," = ",e.jsx("strong",{children:v})]},m))]},d))})]}),e.jsxs("div",{style:{flex:"1 1 200px"},children:[e.jsx("div",{style:{fontFamily:p,fontSize:11,color:t.bronze,letterSpacing:1.2,marginBottom:4},children:"HEAP"}),i.heap?e.jsxs("div",{style:{border:`2px ${i.heap==="garbage"?"dashed":"solid"} ${i.heap==="garbage"?t.muted:t.purple}`,borderRadius:10,padding:"6px 10px",opacity:i.heap==="garbage"?.5:1,background:b(t.purple,"0C")},children:[e.jsx("div",{style:{fontFamily:p,fontSize:12,color:t.purple,fontWeight:700},children:"#1 Report"}),e.jsxs("div",{style:{fontFamily:r,fontSize:14},children:["marks = ",e.jsx("strong",{children:"70"})]}),i.heap==="garbage"&&e.jsx("div",{style:{fontSize:12.5,color:t.red},children:"unreachable: garbage"})]}):e.jsx("div",{style:{fontSize:12.5,color:t.muted},children:"(empty)"})]})]}),e.jsx("div",{style:{fontSize:14,color:t.slate,margin:"8px 0"},children:i.say}),e.jsxs("div",{style:{display:"flex",gap:8},children:[e.jsx("button",{onClick:()=>o(Math.max(0,n-1)),style:w(t.card,t.navy),children:"◀ Back"}),e.jsx("button",{disabled:l,onClick:()=>o(n+1),style:w(l?t.muted:t.navy,"#fff",l),children:"Step ▶"}),e.jsxs("span",{style:{fontFamily:p,fontSize:12,color:t.muted,alignSelf:"center"},children:[n+1," / ",S.length]})]})]})}function B(){const[n,o]=y.useState(!1);return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:{display:"flex",gap:6,marginBottom:8},children:[e.jsx("button",{onClick:()=>o(!1),style:{...g(!n,t.red),fontFamily:r},children:"name = name;"}),e.jsx("button",{onClick:()=>o(!0),style:{...g(n,t.green),fontFamily:r},children:"this.name = name;"})]}),e.jsx("div",{style:{...F,whiteSpace:"pre"},children:`class Student {
    String name;                  // field

    void setName(String name) {   // parameter, same name!
        ${n?"this.name = name;":"name = name;     "}
    }
}

public class Main {
    public static void main(String[] args) {
        Student s = new Student();
        s.setName("Asha");
        System.out.println(s.name);
    }
}`}),e.jsxs("div",{style:{display:"flex",gap:10,flexWrap:"wrap",alignItems:"center",fontFamily:r,fontSize:14},children:[e.jsxs("div",{style:{border:`2px solid ${t.blue}`,borderRadius:10,padding:"6px 10px"},children:["parameter name",e.jsx("br",{}),e.jsx("strong",{children:'"Asha"'})]}),e.jsx("div",{style:{fontSize:22,color:n?t.green:t.red},children:n?"→":"↺"}),e.jsxs("div",{style:{border:`2px solid ${t.purple}`,borderRadius:10,padding:"6px 10px"},children:["field this.name",e.jsx("br",{}),e.jsx("strong",{children:n?'"Asha"':"null"})]})]}),e.jsx("div",{style:{fontSize:14,marginTop:8,color:n?t.green:t.red},children:n?'Prints Asha. this.name means "the field of this object"; plain name is the parameter.':"Prints null. Inside the method the parameter hides (shadows) the field, so name = name copies the parameter onto itself. The field is never touched."})]})}const A=`class Counter {
    int count = 0;

    void tick() {
        int step = 1;
        count = count + step;
    }
}

public class Main {
    public static void main(String[] args) {
        Counter c = new Counter();
        for (int i = 0; i < 3; i++) {
            c.tick();
        }
        System.out.println("Count: " + c.count);
    }
}`,O={counter:{id:"counter",kind:"type",title:"A field that remembers",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," count how many times ",e.jsx("code",{children:"tick()"})," is called on a ",e.jsx("code",{children:"Counter"}),". ",e.jsx("code",{children:"count"})," is a field: it lives as long as the object. ",e.jsx("code",{children:"step"})," is a local: born and gone on every call."]}),show:A,typeLines:[2,5,6,11],solution:A,hints:["Line 2 is the field: int count = 0;","Line 5 is the local: int step = 1;","Line 11: public static void main(String[] args) {"],tests:[{expect:"Count: 3"}]},visits:{id:"visits",kind:"predict",title:"Predict: local vs field",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," ",e.jsx("code",{children:"visit()"})," adds 1 to a local variable and to a field, then prints both. It is called three times. What are the three lines? Each line prints the local, then the field."]}),code:`class Visits {
    int field = 0;

    void visit() {
        int local = 0;
        local++;
        field++;
        System.out.println(local + " " + field);
    }
}

public class Main {
    public static void main(String[] args) {
        Visits v = new Visits();
        v.visit();
        v.visit();
        v.visit();
    }
}`,hintCount:2,served:!0},shadow:{id:"shadow",kind:"predict",title:"Predict: name = name",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," two methods try to change a student's name: ",e.jsx("code",{children:"rename"})," writes ",e.jsx("code",{children:"name = name"}),", ",e.jsx("code",{children:"rename2"})," writes ",e.jsx("code",{children:"this.name = name"}),". What does each ",e.jsx("code",{children:"println"})," show?"]}),code:`class Student {
    String name = "Unknown";

    void rename(String name) {
        name = name;
    }

    void rename2(String name) {
        this.name = name;
    }
}

public class Main {
    public static void main(String[] args) {
        Student s = new Student();
        s.rename("Asha");
        System.out.println(s.name);
        s.rename2("Ravi");
        System.out.println(s.name);
    }
}`,hintCount:2,served:!0},fixBest:{id:"fixBest",kind:"fix",title:"Bug: best is out of sight",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," find the best mark in an array and print it after the loop. It should print ",e.jsx("code",{children:"Best: 78"}),". One line is in the wrong place, which causes both the compile error and (once that's fixed) a wrong answer."]}),starter:`public class Main {
    public static void main(String[] args) {
        int[] marks = {45, 78, 62};
        for (int i = 0; i < marks.length; i++) {
            int best = 0;
            if (marks[i] > best) {
                best = marks[i];
            }
        }
        System.out.println("Best: " + best);
    }
}`,tests:[{expect:"Best: 78"},{hidden:!0,change:[["{45, 78, 62}","{45, 78, 95}"]]}],hintCount:3,served:!0},phone:{id:"phone",kind:"make",title:"Make: this to the rescue",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," a method ",e.jsx("code",{children:"set"})," stores a phone's brand and price in the object's fields. The parameters have the same names as the fields. Fill in ",e.jsx("code",{children:"set"})," so that it prints ",e.jsx("code",{children:"Phone: Nokia 1999"}),"."]}),starter:`class Phone {
    String brand;
    int price;

    void set(String brand, int price) {
        // copy both parameters into the fields
    }

    void show() {
        System.out.println("Phone: " + brand + " " + price);
    }
}

public class Main {
    public static void main(String[] args) {
        Phone p = new Phone();
        p.set("Nokia", 1999);
        p.show();
    }
}`,tests:[{expect:"Phone: Nokia 1999"},{hidden:!0,probe:'Phone a = new Phone(); a.set("Vivo", 15500); a.show();'}],hintCount:3,served:!0}},u=O,P=[{label:"Scope Map",kicker:"WHO CAN SEE WHAT",title:"Scope: where a variable can be used",blocks:[e.jsxs(x,{children:["A variable's ",e.jsx("strong",{children:"scope"})," is the part of the code that can use it. Rule of thumb: from its declaration to the ",e.jsx("code",{children:"}"})," that closes its block. Pick a variable:"]}),e.jsx(R,{}),e.jsx(k,{color:t.purple,icon:"🏠",children:"Analogy: the field is the family TV in the living room: every room (method) can use it. A local is the phone in your bedroom: it stays in that room."}),e.jsx(f,{children:"Fields: the whole class. Parameters: their method. Locals: declaration to the end of their block."})]},{label:"Lifetime",kicker:"BORN AND GONE",title:"Lifetime: how long a variable exists",blocks:[e.jsxs(x,{children:["Scope is ",e.jsx("em",{children:"where"}),"; ",e.jsx("strong",{children:"lifetime"})," is ",e.jsx("em",{children:"when"}),". Locals live on the stack only while their method runs. Objects (and their fields) live on the heap as long as something points to them."]}),e.jsx(T,{}),e.jsx(k,{color:t.orange,icon:"🔁",children:"C vs Java: in C, returning the address of a local array from a function leaves a dangling pointer to memory that's already gone. In Java you can't point at a local. Objects live on the heap, so returning one is always safe."}),e.jsx(f,{children:"Local: lives for one call. Field: lives as long as its object. Object: lives while some reference points to it."})]},{label:"this",kicker:"GOTCHA",title:"When a parameter hides a field",blocks:[e.jsxs(x,{children:["Programmers love giving the parameter the same name as the field. Then which ",e.jsx("code",{children:"name"})," is which?"]}),e.jsx(B,{}),e.jsxs(f,{children:[e.jsx("code",{children:"this"}),' means "the object this method was called on". ',e.jsx("code",{children:"this.name"})," is always the field. You'll use it in every constructor in Lesson 8.3."]})]},{label:"Code It",kicker:"HANDS ON",title:"Scope and lifetime in code",blocks:[e.jsxs(x,{children:["Fields that remember, locals that forget, and ",e.jsx("code",{children:"this"}),"."]}),u.counter,u.visits,u.shadow,u.fixBest,u.phone,e.jsxs(f,{children:["Setting fields one by one after ",e.jsx("code",{children:"new"})," is risky: forget one and it stays null. Lesson 8.3: constructors fill the object the moment it's born."]})]}],E=[{q:"A variable declared inside a for loop's body can be used…",options:["Anywhere in the method","Anywhere in the class","Only inside that loop body","Only in main"],served:!0},{q:"How long does a local variable of a method live?",options:["Until the program ends","Only while that call of the method runs","As long as the object exists","Until the garbage collector runs"],served:!0},{q:"Inside void set(int age), what does age = age; do?",options:["Sets the field","Copies the parameter onto itself: the field is unchanged","Compile error","Sets both"],served:!0},{q:"When can the garbage collector reclaim an object?",options:["When its method returns","When no reference points to it any more","Never, in Java","When main starts"],served:!0}];function $(n){return e.jsx(z,{...n,unitId:"Unit8_2",crumb:"MODULE 8 › LESSON 8.2",title:"Where Variables Live: Scope and Lifetime",sections:P,quiz:E,next:{title:"Lesson 8.3 — Born Ready: Constructors",text:'new Student("Asha", 19): the object arrives filled in. Default, parameterised and copy constructors, and the void that breaks them.'}})}export{O as EXERCISES,$ as default};
