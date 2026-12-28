import{j as e,r as m}from"./index-bKGtgwdj.js";import{L as v,P as d,N as f,K as p}from"./Lesson-BnauvtxQ.js";import{T as t,C as c,t as S}from"./CodeExercise-Cgpj2cX0.js";import"./programs-BSGSBUqq.js";import"./grade-CIlBGfYX.js";const y=(n,r=t.navy)=>({padding:"7px 13px",borderRadius:999,cursor:"pointer",fontFamily:"inherit",fontSize:13.5,border:`1.5px solid ${n?r:t.border}`,background:n?r:t.card,color:n?"#fff":t.slate}),b={fontFamily:c,fontSize:13.5,background:t.codeBg,border:`1px solid ${t.border}`,borderRadius:10,padding:"8px 12px",margin:"8px 0",lineHeight:1.6,overflowX:"auto",whiteSpace:"pre"},k=[{cls:"Upi",impl:!0,line:n=>`Paid ${n} by UPI`},{cls:"Card",impl:!0,line:n=>`Paid ${n} by card`},{cls:"Cash",impl:!0,line:n=>`Paid ${n} in cash`},{cls:"Coupon",impl:!1,line:()=>""}];function w(){const[n,r]=m.useState(250),[l,i]=m.useState([]),s=a=>i([a.impl?{ok:!0,t:`checkout(new ${a.cls}()) → ${a.line(n)}`}:{ok:!1,t:"checkout(new Coupon()) → compile error: Coupon is not a Payable"},...l].slice(0,5));return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:{display:"flex",gap:14,flexWrap:"wrap",alignItems:"flex-start"},children:[e.jsx("div",{style:{...b,flex:"1 1 270px",margin:0},children:`interface Payable {
    void pay(int amount);
}

class Shop {
    static void checkout(Payable p) {
        p.pay(${n});
    }
}`}),e.jsxs("div",{style:{flex:"1 1 240px"},children:[e.jsxs("div",{style:{display:"flex",gap:6,alignItems:"center",flexWrap:"wrap",marginBottom:8},children:[e.jsx("span",{style:{fontSize:13},children:"bill ₹"}),[250,999,40].map(a=>e.jsx("button",{onClick:()=>r(a),style:{...y(n===a,t.amber),fontFamily:c},children:a},a))]}),e.jsx("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:k.map(a=>e.jsxs("button",{onClick:()=>s(a),style:{border:`2px ${a.impl?"solid":"dashed"} ${a.impl?t.teal:t.red}`,background:t.card,borderRadius:10,padding:"6px 10px",cursor:"pointer",fontFamily:c,fontSize:13,textAlign:"left"},children:[e.jsx("div",{style:{fontWeight:700},children:a.cls}),e.jsx("div",{style:{fontSize:11,color:a.impl?t.teal:t.red},children:a.impl?"implements Payable":"no pay()"})]},a.cls))})]})]}),e.jsx("div",{style:{background:t.termBg,color:t.termText,fontFamily:c,fontSize:13,borderRadius:8,padding:"8px 12px",marginTop:10,minHeight:40},children:l.length?l.map((a,o)=>e.jsx("div",{style:{color:a.ok?t.termText:t.termErr,opacity:o?.65:1},children:a.t},o)):"Hand the checkout a payment method."})]})}const g=[["interface Payable {","interface instead of class. It's a list of promises, with no objects of its own."],["    int LIMIT = 100000;","Any field is automatically public static final: a shared constant."],["    void pay(int amount);","Automatically public abstract: no body, just the signature."],["}",""],["",""],["class Upi implements Payable {","implements, not extends. Upi signs the contract and must keep every promise in it."],["    public void pay(int amount) {","Must be public: the interface's method is public, and you can't make it less visible."],['        System.out.println("Paid " + amount + " by UPI");',""],["    }",""],["}",""]];function P(){const[n,r]=m.useState(0);return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsx("div",{style:{...b,whiteSpace:"normal",padding:6},children:g.map(([l,i],s)=>e.jsx("div",{onMouseEnter:()=>i&&r(s),onClick:()=>i&&r(s),style:{whiteSpace:"pre",padding:"1px 6px",borderRadius:6,cursor:i?"pointer":"default",background:n===s&&i?S(t.blue,"18"):"transparent",borderLeft:`3px solid ${i?n===s?t.blue:t.border:"transparent"}`,minHeight:20},children:l},s))}),e.jsx("div",{style:{fontSize:14,color:t.blue,minHeight:22},children:g[n][1]}),e.jsx("div",{style:{fontSize:12.5,color:t.muted},children:"Hover or tap a marked line."})]})}const h={Camera:{m:"void click();",out:"Photo taken"},MusicPlayer:{m:"void play();",out:"Playing song"},Gps:{m:"void locate();",out:"You are in Chennai"}};function C(){const[n,r]=m.useState({Camera:!0,MusicPlayer:!0,Gps:!1}),l=Object.keys(h).filter(i=>n[i]);return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsx("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:Object.keys(h).map(i=>e.jsxs("button",{onClick:()=>r({...n,[i]:!n[i]}),style:{...y(n[i],t.teal),fontFamily:c},children:[n[i]?"✓ ":"+ ",i]},i))}),e.jsxs("div",{style:{display:"flex",gap:12,flexWrap:"wrap"},children:[e.jsx("div",{style:{...b,flex:"1 1 300px"},children:`class Phone${l.length?" implements "+l.join(", "):""} {
${l.map(i=>`    public ${h[i].m.replace(";"," {")}
        System.out.println("${h[i].out}");
    }`).join(`

`)||"    // a plain phone"}
}`}),e.jsx("div",{style:{flex:"0 1 200px",marginTop:8,background:t.termBg,color:t.termText,fontFamily:c,fontSize:13,borderRadius:8,padding:"8px 12px",alignSelf:"flex-start"},children:l.length?l.map(i=>e.jsx("div",{children:h[i].out},i)):"Calls only"})]}),e.jsxs("div",{style:{fontSize:14,color:t.slate},children:["Remember the diamond from Lesson 9.3? Interfaces have no method bodies to clash, so a class may implement as many as it likes. It can even ",e.jsx("code",{children:"extends"})," one class AND ",e.jsx("code",{children:"implements"})," several: ",e.jsx("code",{children:"class Phone extends Device implements Camera, Gps"}),"."]})]})}const x=[["Keyword to use it: extends","a"],["Keyword to use it: implements","b"],["A class can have only one of these as parent","a"],["A class can have many of these","b"],["Can have constructors","a"],["No constructors","b"],["Fields can be ordinary instance variables","a"],["Fields are always public static final constants","b"],["Can mix abstract and normal methods freely","a"],["Methods are public abstract unless marked default or static","b"],["Best for: closely related classes sharing code (Shape)","a"],["Best for: unrelated classes sharing an ability (Payable)","b"]];function A(){const[n,r]=m.useState({}),l=x.filter(([s,a])=>n[s]!==a),i=s=>x.filter(([a,o])=>o===s&&n[a]===o).map(([a])=>a);return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[l.map(([s,a])=>e.jsxs("div",{style:{display:"flex",gap:6,alignItems:"center",flexWrap:"wrap",border:`1.5px solid ${n[s]?t.red:t.border}`,borderRadius:10,padding:"6px 10px",marginBottom:6,background:t.card},children:[e.jsx("span",{style:{flex:"1 1 240px",fontSize:14},children:s}),e.jsx("button",{onClick:()=>r({...n,[s]:"a"}),style:y(!1,t.purple),children:"← Abstract class"}),e.jsx("button",{onClick:()=>r({...n,[s]:"b"}),style:y(!1,t.teal),children:"Interface →"}),n[s]&&e.jsx("span",{style:{fontSize:12.5,color:t.red},children:"Not that one"})]},s)),e.jsxs("table",{style:{width:"100%",borderCollapse:"collapse",marginTop:8,fontSize:14},children:[e.jsx("thead",{children:e.jsx("tr",{children:["Abstract class","Interface"].map((s,a)=>e.jsx("th",{style:{textAlign:"left",padding:"8px 10px",background:S(a?t.teal:t.purple,"14"),color:a?t.teal:t.purple,border:`1px solid ${t.border}`},children:s},s))})}),e.jsx("tbody",{children:Array.from({length:x.length/2}).map((s,a)=>e.jsx("tr",{children:["a","b"].map(o=>e.jsx("td",{style:{padding:"7px 10px",border:`1px solid ${t.border}`,color:t.slate,background:t.card,height:22},children:i(o)[a]||""},o))},a))})]}),l.length===0&&e.jsx("div",{style:{fontSize:14,color:t.green,marginTop:6},children:"Complete. That table is a full exam answer."})]})}const j=`interface Payable {
    void pay(int amount);
}

class Upi implements Payable {
    public void pay(int amount) {
        System.out.println("Paid " + amount + " by UPI");
    }
}

class Card implements Payable {
    public void pay(int amount) {
        System.out.println("Paid " + amount + " by card");
    }
}

public class Main {
    public static void main(String[] args) {
        Payable a = new Upi();
        Payable b = new Card();
        a.pay(250);
        b.pay(999);
    }
}`,I={pay:{id:"pay",kind:"type",title:"A Payable contract",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," a shop takes payment by UPI or by card. Both promise one thing, ",e.jsx("code",{children:"pay(amount)"}),", through a ",e.jsx("code",{children:"Payable"})," interface. Type the interface's method, an ",e.jsx("code",{children:"implements"})," line, its ",e.jsx("code",{children:"public"})," method header and the ",e.jsx("code",{children:"Main"})," header."]}),show:j,typeLines:[2,5,6,17],solution:j,hints:["void pay(int amount);","class Upi implements Payable {","public void pay(int amount) {","public class Main {"],tests:[{expect:`Paid 250 by UPI
Paid 999 by card`}],requires:[{re:/interface\s+Payable/,msg:"Declare interface Payable."},{re:/class\s+Upi\s+implements\s+Payable/,msg:"Write class Upi implements Payable {"}]},many:{id:"many",kind:"predict",title:"Predict: one phone, two contracts",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," Phone implements two interfaces, Camera and MusicPlayer. ",e.jsx("code",{children:"main"})," plays a song, takes a photo, then takes a photo again through a ",e.jsx("code",{children:"Camera"})," variable. Watch the order of the calls: what are the three lines?"]}),code:`interface Camera {
    void click();
}

interface MusicPlayer {
    void play();
}

class Phone implements Camera, MusicPlayer {
    public void click() {
        System.out.println("Photo taken");
    }

    public void play() {
        System.out.println("Playing song");
    }
}

public class Main {
    public static void main(String[] args) {
        Phone p = new Phone();
        p.play();
        p.click();
        Camera c = p;
        c.click();
    }
}`,hintCount:2,served:!0},fixFan:{id:"fixFan",kind:"fix",title:"Bug: the switch that won't compile",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," a fan can be switched on and off through a ",e.jsx("code",{children:"Switchable"})," interface. It should print ",e.jsx("code",{children:"Fan on"})," then ",e.jsx("code",{children:"Fan off"}),". Two bugs: one keyword, one missing word."]}),starter:`interface Switchable {
    void on();
    void off();
}

class Fan extends Switchable {
    void on() {
        System.out.println("Fan on");
    }

    void off() {
        System.out.println("Fan off");
    }
}

public class Main {
    public static void main(String[] args) {
        Fan f = new Fan();
        f.on();
        f.off();
    }
}`,tests:[{expect:`Fan on
Fan off`},{hidden:!0,probe:"Switchable s = new Fan(); s.off(); s.on(); s.off();"}],hintCount:2,served:!0},shape:{id:"shape",kind:"make",title:"Make: two shapes, one interface",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," two shapes promise the same thing, ",e.jsx("code",{children:"area()"}),", through one interface: print the area of a square and of a rectangle. Write ",e.jsx("code",{children:"interface Shape"})," with ",e.jsx("code",{children:"int area();"}),", then ",e.jsx("code",{children:"Square"})," (side 3) and ",e.jsx("code",{children:"Rect"})," (4 by 5) that implement it. Expected: ",e.jsx("code",{children:"9"})," then ",e.jsx("code",{children:"20"}),"."]}),starter:`// interface Shape here

// class Square implements Shape (side = 3)

// class Rect implements Shape (4 by 5)

public class Main {
    public static void main(String[] args) {
        Shape a = new Square();
        Shape b = new Rect();
        System.out.println(a.area());
        System.out.println(b.area());
    }
}`,tests:[{expect:`9
20`},{hidden:!0,probe:`int sum = 0; for (Shape s : new Shape[] { new Rect(), new Square(), new Rect() }) sum += s.area(); System.out.println(sum);
System.out.println("Shape is an interface: " + Shape.class.isInterface());`}],hintCount:3,served:!0}},u=I,T=[{label:"The Need",kicker:"WHY INTERFACES?",title:"The checkout doesn't care how you pay",blocks:[e.jsxs(d,{children:["UPI, a card and cash have nothing in common except one ability: they can ",e.jsx("em",{children:"pay"}),". They aren't one family, so ",e.jsx("code",{children:"extends"})," doesn't fit. Hand each one to the checkout:"]}),e.jsx(w,{}),e.jsx(f,{color:t.purple,icon:"🔌",children:"Like a USB-C port: the laptop doesn't care whether you plug in a charger, a phone or a pen drive, only that it has the right plug. The interface is the shape of the plug."}),e.jsxs(p,{children:["An ",e.jsx("strong",{children:"interface"})," is a contract: a list of methods. Any class that ",e.jsx("code",{children:"implements"}),' it promises to have them, so code can accept "anything Payable".']})]},{label:"Anatomy",kicker:"interface · implements",title:"Writing and signing a contract",blocks:[e.jsx(d,{children:"An interface looks like a class with only method headers. Explore each line:"}),e.jsx(P,{}),e.jsxs(f,{color:t.blue,icon:"🆕",children:["Since Java 8 an interface may also have ",e.jsx("code",{children:"default"})," methods (with a body) and ",e.jsx("code",{children:"static"})," methods. You'll mostly write plain abstract ones."]}),e.jsxs(p,{children:["Interface methods are ",e.jsx("code",{children:"public abstract"}),"; fields are ",e.jsx("code",{children:"public static final"}),". Implementing methods must be ",e.jsx("code",{children:"public"}),"."]})]},{label:"Many",kicker:"MULTIPLE INHERITANCE, SOLVED",title:"One class, many contracts",blocks:[e.jsx(d,{children:"A phone is a camera, a music player and a GPS. Add or remove abilities:"}),e.jsx(C,{}),e.jsx(p,{children:"One parent class, but any number of interfaces. That's how Java gets multiple inheritance without the diamond problem."})]},{label:"Compare",kicker:"ABSTRACT CLASS VS INTERFACE",title:"Which tool when?",blocks:[e.jsx(d,{children:"The course plan asks you to compare the two. Sort each statement into the right column:"}),e.jsx(A,{}),e.jsx(p,{children:"Related classes sharing code → abstract class. Unrelated classes sharing an ability → interface."})]},{label:"Code It",kicker:"HANDS ON",title:"Write and implement interfaces",blocks:[e.jsx(d,{children:"Type a payment contract, predict a two-interface phone, fix a fan, then design a Shape interface yourself."}),u.pay,u.many,u.fixFan,u.shape,e.jsx(p,{children:"You now have every tool of syllabus Unit II. Lesson 9.6 puts them together: abstract Person, Student, Staff and a Payable contract."})]}],F=[{q:"Which keyword does a class use with an interface?",options:["extends","implements","inherits","interface"],served:!0},{q:"A field declared in an interface is automatically…",options:["private","an instance variable","public static final","abstract"],served:!0},{q:"Fan implements Switchable and writes void on() { } (no public). Result?",options:["Compiles fine","Compile error: cannot reduce the visibility","Runtime error","on() becomes private"],served:!0},{q:"Which is legal Java?",options:["class A extends B, C","class A implements B, C","interface A implements B","class A implements B extends C"],served:!0}];function W(n){return e.jsx(v,{...n,unitId:"Unit9_5",crumb:"MODULE 9 › LESSON 9.5",title:"Interfaces: Sign the Contract",sections:T,quiz:F,next:{title:"Lesson 9.6 — Capstone: College People",text:"Abstract Person, Student and Staff, a Payable contract, and one loop that greets everyone."}})}export{I as EXERCISES,W as default};
