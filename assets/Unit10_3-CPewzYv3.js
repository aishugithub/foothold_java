import{j as e,r as h}from"./index-bKGtgwdj.js";import{L as C,P as p,N as A,K as u,b as m}from"./Lesson-BnauvtxQ.js";import{T as n,t as x,C as l,M as j}from"./CodeExercise-Cgpj2cX0.js";import"./programs-BSGSBUqq.js";import"./grade-CIlBGfYX.js";const b=(i,t=n.navy)=>({padding:"7px 13px",borderRadius:999,cursor:"pointer",fontFamily:"inherit",fontSize:13.5,border:`1.5px solid ${i?t:n.border}`,background:i?t:n.card,color:i?"#fff":n.slate}),w={fontFamily:l,fontSize:13.5,background:n.codeBg,border:`1px solid ${n.border}`,borderRadius:10,padding:"8px 12px",margin:"8px 0",lineHeight:1.6,overflowX:"auto",whiteSpace:"pre"},g=["Dog","Cat","Cow","Duck"],S={Dog:"Woof",Cat:"Meow",Cow:"Moo",Duck:"Quack"};function T(){const[i,t]=h.useState(2),[s,r]=h.useState("c"),d=g.slice(0,i),c=`// C: a type tag and a switch
switch (a.type) {
${d.map(o=>`    case ${o.toUpperCase()}: printf("${S[o]}\\n"); break;`).join(`
`)}
}`;return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap",alignItems:"center"},children:[e.jsx("button",{onClick:()=>r("c"),style:b(s==="c",n.orange),children:"C way"}),e.jsx("button",{onClick:()=>r("j"),style:b(s==="j",n.green),children:"Java way"}),e.jsx("span",{style:{width:10}}),e.jsx("button",{disabled:i>=g.length,onClick:()=>t(i+1),style:m(i>=g.length?n.muted:n.amber,n.navy,i>=g.length),children:"+ add a new animal"}),e.jsx("button",{onClick:()=>t(2),style:m(n.card,n.navy),children:"Reset"})]}),e.jsx("div",{style:{display:"flex",gap:6,flexWrap:"wrap",margin:"8px 0"},children:d.map(o=>e.jsx("span",{style:{padding:"4px 10px",borderRadius:999,background:x(n.teal,"14"),color:n.teal,fontSize:13},children:o},o))}),e.jsx("div",{style:{...w,borderLeft:`4px solid ${s==="c"?n.orange:n.green}`},children:s==="c"?c:`// Java: each class knows its own sound
for (Animal a : zoo) {
    a.sound();
}`}),e.jsx("div",{style:{fontSize:14,color:s==="c"?n.orange:n.green},children:s==="c"?`${i} animals, ${i} cases. Every new animal means editing this switch, and every other switch like it.`:`${i} animals, still 3 lines. A new animal is a new class with its own sound(); this loop never changes.`})]})}const D=["Animal","Dog"],O=["Animal","Dog","Cat"];function R(i,t,s){return i==="Dog"&&t!=="Dog"?{err:`Type mismatch: cannot convert from ${t} to Dog`,why:`A Dog variable can only point at a Dog. ${t==="Animal"?"Not every Animal is a Dog.":"A Cat is not a Dog."}`}:s==="fetch()"&&i==="Animal"?{err:"The method fetch() is undefined for the type Animal",why:"The VARIABLE's type decides what you may call. Animal has no fetch(), even if the object is a Dog."}:s==="fetch()"?{out:"Fetching the ball",why:"Dog variable, Dog object: Dog's own extra method is allowed."}:{out:t==="Animal"?"Some sound":S[t],why:t===i?`${t} object, ${t}'s sound().`:`The variable says ${i}, but the OBJECT is a ${t}. The object's own sound() runs.`}}function z(){const[i,t]=h.useState("Animal"),[s,r]=h.useState("Dog"),[d,c]=h.useState("sound()"),a=R(i,s,d);return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:{display:"flex",gap:6,alignItems:"center",flexWrap:"wrap",fontFamily:l,fontSize:15},children:[e.jsx("select",{value:i,onChange:o=>t(o.target.value),style:{fontFamily:l,fontSize:14,padding:4,borderRadius:6,border:`1.5px solid ${n.blue}`},children:D.map(o=>e.jsx("option",{children:o},o))}),e.jsx("span",{children:"a = new"}),e.jsx("select",{value:s,onChange:o=>r(o.target.value),style:{fontFamily:l,fontSize:14,padding:4,borderRadius:6,border:`1.5px solid ${n.purple}`},children:O.map(o=>e.jsx("option",{children:o},o))}),e.jsx("span",{children:"(); a."}),e.jsxs("select",{value:d,onChange:o=>c(o.target.value),style:{fontFamily:l,fontSize:14,padding:4,borderRadius:6,border:`1.5px solid ${n.border}`},children:[e.jsx("option",{children:"sound()"}),e.jsx("option",{children:"fetch()"})]}),e.jsx("span",{children:";"})]}),e.jsxs("div",{style:{display:"flex",gap:16,alignItems:"center",flexWrap:"wrap",margin:"14px 0"},children:[e.jsxs("div",{style:{border:`2px solid ${n.blue}`,borderRadius:10,padding:"8px 12px",minWidth:110},children:[e.jsx("div",{style:{fontFamily:j,fontSize:10.5,color:n.blue},children:"stack: variable"}),e.jsxs("div",{style:{fontFamily:l},children:[i," a"]})]}),e.jsx("div",{style:{fontSize:22,color:a.err?n.red:n.muted},children:a.err&&i==="Dog"&&s!=="Dog"?"✗":"──▶"}),e.jsxs("div",{style:{border:`2px solid ${n.purple}`,borderRadius:10,padding:"8px 12px",minWidth:120,background:x(n.purple,"08")},children:[e.jsx("div",{style:{fontFamily:j,fontSize:10.5,color:n.purple},children:"heap: object"}),e.jsx("div",{style:{fontFamily:l},children:s})]}),e.jsx("div",{style:{background:n.termBg,color:a.err?n.termErr:n.termText,fontFamily:l,fontSize:13,borderRadius:8,padding:"8px 12px",minWidth:160},children:a.err||a.out||"(compile error above)"})]}),e.jsx("div",{style:{fontSize:14,color:a.err?n.red:n.slate},children:a.why}),e.jsx("div",{style:{fontSize:12.5,color:n.muted,marginTop:6},children:"Dog adds fetch(); Dog and Cat override sound()."})]})}const y=["Dog","Cat","Animal","Cow"],f={Animal:["sound()"],Dog:["sound()","fetch()"],Cat:["sound()"],Cow:[]};function F(){const[i,t]=h.useState(0),s=y[i],r=f[s].includes("sound()")?s:"Animal",d=y.slice(0,i+1).map(a=>f[a].includes("sound()")&&a!=="Animal"?S[a]:"Some sound"),c=i===y.length-1;return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsx("div",{style:{...w,marginTop:0},children:`Animal[] zoo = { new Dog(), new Cat(), new Animal(), new Cow() };
for (Animal a : zoo) {
    a.sound();          // which sound()? decided now, at run time
}`}),e.jsx("div",{style:{display:"flex",gap:6,flexWrap:"wrap",marginBottom:10},children:y.map((a,o)=>e.jsxs("span",{style:{padding:"5px 11px",borderRadius:8,fontFamily:l,fontSize:13,border:`2px solid ${o===i?n.amber:n.border}`,background:o===i?x(n.amber,"20"):n.card},children:["zoo[",o,"]: ",a]},o))}),e.jsxs("div",{style:{display:"flex",gap:14,flexWrap:"wrap",alignItems:"flex-start"},children:[e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:4,minWidth:220},children:[e.jsx("div",{style:{fontFamily:j,fontSize:10.5,color:n.muted},children:"JVM looks up sound(), starting at the object's class"}),(s==="Animal"?["Animal"]:[s,"Animal"]).map(a=>e.jsxs("div",{style:{border:`2px solid ${a===r?n.green:n.border}`,borderRadius:8,padding:"5px 10px",fontFamily:l,fontSize:13,background:a===r?x(n.green,"12"):n.card},children:["class ",a,": ",f[a].includes("sound()")?"has sound() ":"no sound() here, go up ",a===r&&e.jsx("span",{style:{color:n.green},children:"✓ run this"})]},a))]}),e.jsx("div",{style:{background:n.termBg,color:n.termText,fontFamily:l,fontSize:13,borderRadius:8,padding:"8px 12px",minWidth:150},children:d.map((a,o)=>e.jsx("div",{children:a},o))})]}),e.jsx("div",{style:{fontSize:14,color:n.slate,margin:"8px 0"},children:s==="Cow"?"Cow didn't override sound(), so the lookup climbs to Animal (the same walk up the family tree as Lesson 9.3).":s==="Animal"?"A plain Animal object: Animal's own sound().":`The object is a ${s}, and ${s} overrides sound(). Its version wins.`}),e.jsxs("div",{style:{display:"flex",gap:8},children:[e.jsx("button",{onClick:()=>t(Math.max(0,i-1)),style:m(n.card,n.navy),children:"◀ Back"}),e.jsx("button",{disabled:c,onClick:()=>t(i+1),style:m(c?n.muted:n.navy,"#fff",c),children:"Next animal ▶"})]})]})}const E=[["Same name, DIFFERENT parameters","lo"],["Same name, SAME parameters","ri"],["Usually inside one class","lo"],["Needs a parent and a child class","ri"],["Chosen at compile time","lo"],["Chosen at run time, by the object","ri"],["Compile-time (static) polymorphism","lo"],["Runtime (dynamic) polymorphism","ri"],["add(int, int) and add(double, double)","lo"],["Dog's sound() replaces Animal's sound()","ri"]];function M(){const[i,t]=h.useState({});return e.jsx("div",{style:{margin:"6px 0 10px",display:"grid",gap:6},children:E.map(([s,r])=>{const d=i[s],c=d===r;return e.jsxs("div",{style:{display:"flex",gap:6,alignItems:"center",flexWrap:"wrap",border:`1.5px solid ${d?c?n.green:n.red:n.border}`,borderRadius:10,padding:"6px 10px",background:c?x(n.green,"08"):n.card},children:[e.jsx("span",{style:{flex:"1 1 240px",fontSize:14},children:s}),c?e.jsxs("span",{style:{fontSize:13,color:n.green,fontWeight:700},children:["✓ ",r==="lo"?"Overloading":"Overriding"]}):e.jsxs(e.Fragment,{children:[e.jsx("button",{onClick:()=>t({...i,[s]:"lo"}),style:b(!1,n.blue),children:"Overloading"}),e.jsx("button",{onClick:()=>t({...i,[s]:"ri"}),style:b(!1,n.purple),children:"Overriding"}),d&&e.jsx("span",{style:{fontSize:12.5,color:n.red},children:"Not that one"})]})]},s)})})}const W=[{code:`class Account {
    public void show() { }
}
class Savings extends Account {
    void show() { }
}`,err:"Cannot reduce the visibility of the inherited method from Account",fix:"An override may keep or widen access (Lesson 8.4), never narrow it. Write public void show()."},{code:`class Animal {
    final void breathe() { }
}
class Fish extends Animal {
    void breathe() { }
}`,err:"Cannot override the final method from Animal",fix:"final methods are sealed (Lesson 9.4)."},{code:`class Animal {
    static void info() { }
}
class Dog extends Animal {
    static void info() { }
}`,err:"(compiles, but it is NOT overriding)",fix:"Static methods belong to the class, not the object, so there's no runtime choice. This is called method hiding."}];function $(){const[i,t]=h.useState({});return e.jsx("div",{style:{display:"grid",gap:10,gridTemplateColumns:"repeat(auto-fit, minmax(240px, 1fr))",margin:"6px 0 10px"},children:W.map((s,r)=>e.jsxs("div",{style:{border:`1.5px solid ${i[r]?n.red:n.border}`,borderRadius:10,padding:10,background:n.card},children:[e.jsx("div",{style:{...w,margin:0,fontSize:12.5},children:s.code}),i[r]?e.jsxs("div",{style:{marginTop:8},children:[e.jsx("div",{style:{background:n.termBg,color:n.termErr,fontFamily:l,fontSize:12,borderRadius:6,padding:"6px 9px"},children:s.err}),e.jsx("div",{style:{fontSize:13.5,color:n.slate,marginTop:6},children:s.fix})]}):e.jsx("button",{onClick:()=>t({...i,[r]:!0}),style:{...m(n.amber,n.navy),marginTop:8},children:"Compile it"})]},r))})}const k=`class Animal {
    void sound() {
        System.out.println("Some sound");
    }
}

class Dog extends Animal {
    @Override
    void sound() {
        System.out.println("Woof");
    }
}

class Cat extends Animal {
    @Override
    void sound() {
        System.out.println("Meow");
    }
}

public class Main {
    public static void main(String[] args) {
        Animal[] pets = { new Dog(), new Cat(), new Animal() };
        for (Animal a : pets) {
            a.sound();
        }
    }
}`,I={zooTyped:{id:"zooTyped",kind:"type",title:"One loop, many sounds",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," keep a dog, a cat and a plain animal in one array and make each one give its own sound with one loop. Type an override header, a ",e.jsx("code",{children:"println"}),", the mixed array and the one call that does it all."]}),show:k,typeLines:[9,17,23,25],solution:k,hints:["void sound() {",'System.out.println("Meow");',"Animal[] pets = { new Dog(), new Cat(), new Animal() };","a.sound();"],tests:[{expect:`Woof
Meow
Some sound`}],requires:[{re:/Animal\s*\[\s*\]\s*pets/,msg:"Keep the array type Animal[] so it can hold every kind of animal."}]},parent:{id:"parent",kind:"predict",title:"Predict: the variable or the object?",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," ",e.jsx("code",{children:"Child"})," overrides ",e.jsx("code",{children:"Parent"}),"'s ",e.jsx("code",{children:"hello()"}),". The same variable ",e.jsx("code",{children:"p"})," points first at a Child, then at a Parent, and then a Child variable calls it too. Which ",e.jsx("code",{children:"hello()"})," runs each time? Three lines."]}),code:`class Parent {
    void hello() {
        System.out.println("Parent hello");
    }
}

class Child extends Parent {
    @Override
    void hello() {
        System.out.println("Child hello");
    }
}

public class Main {
    public static void main(String[] args) {
        Parent p = new Child();
        p.hello();
        p = new Parent();
        p.hello();
        Child c = new Child();
        c.hello();
    }
}`,hintCount:2,served:!0},fixAccess:{id:"fixAccess",kind:"fix",title:"Bug: the shy override",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," a savings account overrides ",e.jsx("code",{children:"show()"})," so that it describes itself. It should print ",e.jsx("code",{children:"Savings account"}),". The override won't compile. Fix it with one word."]}),starter:`class Account {
    public void show() {
        System.out.println("Account");
    }
}

class Savings extends Account {
    @Override
    void show() {
        System.out.println("Savings account");
    }
}

public class Main {
    public static void main(String[] args) {
        Account a = new Savings();
        a.show();
    }
}`,tests:[{expect:"Savings account"},{hidden:!0,probe:"Account a = new Account(); a.show(); a = new Savings(); a.show();"}],hintCount:2,served:!0},shapes:{id:"shapes",kind:"make",title:"Make: the right area for every shape",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," add up the areas of a mixed list of shapes, where each shape works out its own area. Right now every shape says area 0. Override ",e.jsx("code",{children:"area()"})," in ",e.jsx("code",{children:"Square"})," (side x side) and ",e.jsx("code",{children:"Rect"})," (w x h). Expected: ",e.jsx("code",{children:"Total area: 19.0"}),"."]}),starter:`class Shape {
    double area() {
        return 0;
    }
}

class Square extends Shape {
    double side;

    Square(double side) {
        this.side = side;
    }

    // override area() here
}

class Rect extends Shape {
    double w;
    double h;

    Rect(double w, double h) {
        this.w = w;
        this.h = h;
    }

    // override area() here
}

public class Main {
    public static void main(String[] args) {
        Shape[] shapes = { new Square(3), new Rect(2, 5) };
        double total = 0;
        for (Shape s : shapes) {
            total = total + s.area();
        }
        System.out.println("Total area: " + total);
    }
}`,tests:[{expect:"Total area: 19.0"},{hidden:!0,probe:"System.out.println(new Square(4).area()); System.out.println(new Rect(2.5, 4).area()); System.out.println(new Shape().area());"}],hintCount:3,served:!0}},v=I,N=[{label:"The Need",kicker:"WHY POLYMORPHISM?",title:"Every new animal breaks the switch",blocks:[e.jsx(p,{children:"A zoo program prints each animal's sound. In C you'd store a type tag and switch on it. Add animals and watch both versions:"}),e.jsx(T,{}),e.jsx(A,{color:n.purple,icon:"📺",children:"Like a TV remote's power button: the same press turns off any brand of TV, and each TV does it its own way. The remote doesn't need a switch for brands."}),e.jsxs(u,{children:[e.jsx("strong",{children:"Polymorphism"}),' ("many forms"): one call, ',e.jsx("code",{children:"a.sound()"}),", behaves differently depending on the object."]})]},{label:"Variable vs Object",kicker:"UPCASTING",title:"Animal a = new Dog();",blocks:[e.jsx(p,{children:"A parent-type variable may point at a child object (a Dog IS-A Animal, Lesson 9.1). Change the variable type, the object, and the call:"}),e.jsx(z,{}),e.jsxs(u,{children:["The ",e.jsx("strong",{children:"variable's type"})," decides WHAT you may call (checked at compile time). The ",e.jsx("strong",{children:"object's type"})," decides WHICH version runs (at run time)."]})]},{label:"Dispatch",kicker:"SEE IT RUN",title:"Looking up sound() at run time",blocks:[e.jsxs(p,{children:["One line, ",e.jsx("code",{children:"a.sound()"}),", runs four times. Each time, the JVM looks at the actual object and starts searching in its class:"]}),e.jsx(F,{}),e.jsxs(A,{color:n.blue,icon:"🔎",children:["This run-time lookup is called ",e.jsx("strong",{children:"dynamic method dispatch"}),". It's the reason overriding is called ",e.jsx("strong",{children:"runtime polymorphism"}),", while overloading (Lesson 10.1) is compile-time."]}),e.jsx(u,{children:"Overriding + a parent-type variable = one call that adapts to whatever object it meets."})]},{label:"Overload vs Override",kicker:"COMPARE",title:"Two kinds of polymorphism",blocks:[e.jsx(p,{children:"Exams love this pair. Sort each statement:"}),e.jsx(M,{}),e.jsx(p,{children:"Three rules of overriding, each a compile error (or a surprise) waiting to happen:"}),e.jsx($,{}),e.jsx(u,{children:"Overloading: same name, new parameters, compile time. Overriding: same signature in a child, chosen by the object at run time."})]},{label:"Code It",kicker:"HANDS ON",title:"Make one call do many things",blocks:[e.jsx(p,{children:"Type a polymorphic zoo, predict which hello() runs, fix an override, then give every shape its own area."}),v.zooTyped,v.parent,v.fixAccess,v.shapes,e.jsx(u,{children:"So far every program worked. Lesson 10.4: what happens when one goes wrong (divide by zero, a missing box) and how Java lets you recover."})]}],L=[{q:"Animal a = new Cat(); a.sound(); — Cat overrides sound(). Which version runs?",options:["Animal's","Cat's","Both","Compile error"],served:!0},{q:"Animal a = new Dog(); a.fetch(); — only Dog has fetch(). Result?",options:["Dog's fetch() runs","Compile error","Runtime error","Animal's fetch() runs"],served:!0},{q:"Which is runtime polymorphism?",options:["Method overloading","Constructor overloading","Method overriding","Type casting"],served:!0},{q:"Parent has public void show(). Which child version compiles as an override?",options:["void show()","private void show()","public void show()","protected void show()"],served:!0}];function J(i){return e.jsx(C,{...i,unitId:"Unit10_3",crumb:"MODULE 10 › LESSON 10.3",title:"Overriding: One Call, Many Behaviours",sections:N,quiz:L,next:{title:"Lesson 10.4 — When Things Go Wrong: try and catch",text:"Divide by zero and your program dies. Unless you catch it."}})}export{I as EXERCISES,J as default};
