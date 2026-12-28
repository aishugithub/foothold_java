import{j as t,r as h}from"./index-bKGtgwdj.js";import{L as w,P as m,N as j,K as p,b as y,C as k}from"./Lesson-BnauvtxQ.js";import{T as e,M as b,C as i,t as z}from"./CodeExercise-Cgpj2cX0.js";import"./programs-BSGSBUqq.js";import"./grade-CIlBGfYX.js";const d=(n,r=e.navy)=>({padding:"7px 13px",borderRadius:999,cursor:"pointer",fontFamily:"inherit",fontSize:13.5,border:`1.5px solid ${n?r:e.border}`,background:n?r:e.card,color:n?"#fff":e.slate}),C={fontFamily:i,fontSize:13.5,background:e.codeBg,border:`1px solid ${e.border}`,borderRadius:10,padding:"8px 12px",margin:"8px 0",lineHeight:1.6,overflowX:"auto",whiteSpace:"pre"},f=["Asha","Ravi","Kavya","Arjun","Meena"];function M(){const[n,r]=h.useState([]),[s,l]=h.useState(""),u=()=>n.length<f.length&&r([...n,f[n.length]]);return t.jsxs("div",{style:{margin:"6px 0 10px"},children:[t.jsxs("div",{style:{border:`2px solid ${e.amber}`,borderRadius:12,padding:"8px 14px",background:z(e.amber,"14"),display:"inline-block",marginBottom:10},children:[t.jsx("div",{style:{fontFamily:b,fontSize:11,color:e.bronze},children:"CLASS Student (one copy, shared)"}),t.jsxs("div",{style:{fontFamily:i,fontSize:16},children:["static int count = ",t.jsx("strong",{children:n.length})]}),t.jsx("div",{style:{fontFamily:i,fontSize:13,color:e.slate},children:"static int getCount()"})]}),t.jsxs("div",{style:{display:"flex",gap:8,flexWrap:"wrap",minHeight:62},children:[n.map(o=>t.jsxs("div",{style:{border:`2px solid ${e.purple}`,borderRadius:10,padding:"6px 10px",background:z(e.purple,"0C")},children:[t.jsx("div",{style:{fontFamily:b,fontSize:11,color:e.purple},children:"object"}),t.jsxs("div",{style:{fontFamily:i,fontSize:14},children:['name = "',o,'"']})]},o)),n.length===0&&t.jsx("div",{style:{fontSize:13,color:e.muted,alignSelf:"center"},children:"No objects yet. The class (and count) exists anyway."})]}),t.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap",marginTop:8},children:[t.jsxs("button",{onClick:u,style:{...y(),fontFamily:i},children:['new Student("',f[n.length]||"…",'")']}),t.jsx("button",{onClick:()=>l(`Student.getCount() → ${n.length}`),style:{...y(e.amber,e.navy),fontFamily:i},children:"Student.getCount()"}),t.jsx("button",{onClick:()=>{r([]),l("")},style:y(e.card,e.navy),children:"Reset"})]}),s&&t.jsx("div",{style:{fontFamily:i,fontSize:15,marginTop:8,color:e.green},children:s})]})}const P=[["static method","static field (count)",!0,"Both belong to the class."],["static method","instance field (name)",!1,"Whose name? A static method runs with no object, so there is no this."],["instance method","static field (count)",!0,"Every object can see the shared class data."],["instance method","instance field (name)",!0,"Its own object's field, through this."]];function F(){const[n,r]=h.useState({}),[s,l]=h.useState(!0);return t.jsxs("div",{style:{margin:"6px 0 10px"},children:[P.map(([u,o,c,g],a)=>t.jsxs("div",{style:{display:"flex",gap:6,alignItems:"center",flexWrap:"wrap",marginBottom:6,fontSize:14},children:[t.jsxs("span",{style:{flex:"1 1 280px"},children:["Can a ",t.jsx("strong",{children:u})," use an ",t.jsx("strong",{children:o}),"?"]}),t.jsx("button",{onClick:()=>r({...n,[a]:!0}),style:d(n[a]===!0,n[a]===!0?c?e.green:e.red:e.navy),children:"Yes"}),t.jsx("button",{onClick:()=>r({...n,[a]:!1}),style:d(n[a]===!1,n[a]===!1?c?e.red:e.green:e.navy),children:"No"}),n[a]!==void 0&&t.jsxs("div",{style:{flexBasis:"100%",fontSize:13,color:n[a]===c?e.green:e.red},children:[n[a]===c?"✓ ":"✗ ",g]})]},a)),t.jsxs("div",{style:{display:"flex",gap:6,margin:"10px 0 4px"},children:[t.jsx("button",{onClick:()=>l(!0),style:{...d(s,e.red),fontFamily:i},children:"int square(int n)"}),t.jsx("button",{onClick:()=>l(!1),style:{...d(!s,e.green),fontFamily:i},children:"static int square(int n)"})]}),t.jsx("div",{style:C,children:`public class Main {
    ${s?"int square(int n) {       ":"static int square(int n) {"}
        return n * n;
    }
    public static void main(String[] args) {
        System.out.println(square(9));
    }
}`}),t.jsx("div",{style:{fontSize:14,color:s?e.red:e.green,fontFamily:s?i:"inherit"},children:s?"error: non-static method square(int) cannot be referenced from a static context":"Prints 81. main is static (the JVM calls it before any object exists), so anything it calls directly must be static too."})]})}const S=[["Margherita",'new Pizza("Margherita", 10, false, false)',"Pizza.margherita()"],["Farmhouse",'new Pizza("Farmhouse", 12, true, false)',"Pizza.farmhouse()"],["Cheese burst",'new Pizza("Margherita", 12, false, true)',"Pizza.cheeseBurst()"]];function q(){const[n,r]=h.useState(!1),[s,l]=h.useState([]),u=o=>l([...s,`#${101+s.length} ${S[o][0]}`].slice(-6));return t.jsxs("div",{style:{margin:"6px 0 10px"},children:[t.jsxs("div",{style:{display:"flex",gap:6,marginBottom:8},children:[t.jsx("button",{onClick:()=>r(!1),style:d(!n,e.red),children:"Call the constructor"}),t.jsx("button",{onClick:()=>r(!0),style:d(n,e.green),children:"Call a factory method"})]}),t.jsx("div",{style:{display:"grid",gap:6},children:S.map(([o,c,g],a)=>t.jsxs("div",{style:{display:"flex",gap:8,alignItems:"center",flexWrap:"wrap"},children:[t.jsx("button",{onClick:()=>u(a),style:{...y(e.card,e.navy),minWidth:120},children:o}),t.jsx("code",{style:{fontFamily:i,fontSize:14,color:n?e.green:e.red},children:n?g:c})]},o))}),t.jsx("div",{style:{fontSize:14,color:n?e.green:e.red,margin:"8px 0"},children:n?"The name says exactly what you get. The size and flags are decided once, inside the class.":"What do false, true mean? Which order are they in? Every caller must remember, and one swapped flag is a wrong pizza."}),t.jsx("div",{style:{fontFamily:b,fontSize:11,color:e.bronze},children:"OBJECTS MADE (the factory also numbers them)"}),t.jsx("div",{style:{display:"flex",gap:6,flexWrap:"wrap",marginTop:4,minHeight:30},children:s.map((o,c)=>t.jsx("span",{style:{fontFamily:i,fontSize:13,border:`1.5px solid ${e.purple}`,borderRadius:8,padding:"3px 8px"},children:o},c))}),t.jsx(k,{title:"Inside the class",code:`class Pizza {
    private static int nextNo = 101;
    private int no;
    private String name;
    private int size;

    private Pizza(String name, int size) {   // private: outsiders can't call new
        this.no = nextNo++;
        this.name = name;
        this.size = size;
    }

    static Pizza margherita() {              // factory method
        return new Pizza("Margherita", 10);
    }
}`})]})}const v=`class MathUtil {
    static int cube(int n) {
        return n * n * n;
    }

    static boolean isEven(int n) {
        return n % 2 == 0;
    }
}

public class Main {
    public static void main(String[] args) {
        System.out.println(MathUtil.cube(3));
        System.out.println(MathUtil.isEven(7));
    }
}`,A={util:{id:"util",kind:"type",title:"A utility class",task:t.jsxs(t.Fragment,{children:[t.jsx("strong",{children:"The question:"})," write a small toolbox class with a method that cubes a number and one that says whether a number is even, and use them without making any object. Static methods are called on the ",t.jsx("strong",{children:"class name"}),"."]}),show:v,typeLines:[2,6,11,13],solution:v,hints:["static int cube(int n) {","static boolean isEven(int n) {","Line 11: public class Main {","System.out.println(MathUtil.cube(3));"],tests:[{expect:`27
false`}],requires:[{re:/static\s+int\s+cube/,msg:"cube must be static."},{re:/MathUtil\.cube\s*\(/,msg:"Call it on the class: MathUtil.cube(3)."}]},count:{id:"count",kind:"predict",title:"Predict: one counter for all",task:t.jsxs(t.Fragment,{children:[t.jsx("strong",{children:"The question:"})," a static counter goes up by 1 each time a ",t.jsx("code",{children:"Student"})," is created. What does it show before any student exists, and after two? ",t.jsx("code",{children:"count"})," is static: one copy for the whole class."]}),code:`class Student {
    static int count = 0;
    String name;

    Student(String name) {
        this.name = name;
        count++;
    }

    static int getCount() {
        return count;
    }
}

public class Main {
    public static void main(String[] args) {
        System.out.println(Student.getCount());
        Student a = new Student("Asha");
        Student b = new Student("Ravi");
        System.out.println(Student.getCount());
        System.out.println(a.name + " " + b.name);
    }
}`,hintCount:2,served:!0},fixStatic:{id:"fixStatic",kind:"fix",title:"Bug: static context",task:t.jsxs(t.Fragment,{children:[t.jsx("strong",{children:"The question:"})," square a number with a method called straight from ",t.jsx("code",{children:"main"}),". It should print ",t.jsx("code",{children:"Square: 81"})," without creating any object. One word is missing."]}),starter:`public class Main {
    int square(int n) {
        return n * n;
    }

    public static void main(String[] args) {
        System.out.println("Square: " + square(9));
    }
}`,tests:[{expect:"Square: 81"},{hidden:!0,probe:"System.out.println(Main.square(12)); System.out.println(Main.square(-3));"}],hintCount:2,served:!0},pizza:{id:"pizza",kind:"make",title:"Make: a second factory method",task:t.jsxs(t.Fragment,{children:[t.jsx("strong",{children:"The question:"})," make pizzas only through named factory methods, never with ",t.jsx("code",{children:"new"})," from outside. The constructor is ",t.jsx("code",{children:"private"}),". Add ",t.jsx("code",{children:"static Pizza farmhouse()"})," that makes a ",t.jsx("code",{children:'"Farmhouse"'})," of size ",t.jsx("code",{children:"12"}),". Expected: ",t.jsx("code",{children:"Margherita 10"})," then ",t.jsx("code",{children:"Farmhouse 12"}),"."]}),starter:`class Pizza {
    private String name;
    private int size;

    private Pizza(String name, int size) {
        this.name = name;
        this.size = size;
    }

    static Pizza margherita() {
        return new Pizza("Margherita", 10);
    }

    // static Pizza farmhouse() ...

    void show() {
        System.out.println(name + " " + size);
    }
}

public class Main {
    public static void main(String[] args) {
        Pizza a = Pizza.margherita();
        Pizza b = Pizza.farmhouse();
        a.show();
        b.show();
    }
}`,tests:[{expect:`Margherita 10
Farmhouse 12`},{hidden:!0,probe:"Pizza.farmhouse().show(); Pizza.margherita().show(); System.out.println(Pizza.farmhouse() == Pizza.farmhouse());"}],hintCount:2,served:!0}},x=A,T=[{label:"No Object",kicker:"STATIC = BELONGS TO THE CLASS",title:"One copy, shared by every object",blocks:[t.jsxs(m,{children:["In Lesson 4.4 you met ",t.jsx("code",{children:"static"})," variables. A ",t.jsx("strong",{children:"static method"})," also belongs to the class, not to any one object, so you call it on the class name. Make some students and ask the class:"]}),t.jsx(M,{}),t.jsxs(j,{color:e.purple,icon:"🧮",children:["You've used static methods all along: ",t.jsx("code",{children:"Math.sqrt(16)"}),", ",t.jsx("code",{children:"Math.max(a, b)"}),", ",t.jsx("code",{children:'Integer.parseInt("42")'}),", ",t.jsx("code",{children:"Arrays.sort(a)"})," (Lesson 7.3). Nobody writes ",t.jsx("code",{children:"new Math()"}),"."]}),t.jsxs(p,{children:["Static method: ",t.jsx("code",{children:"ClassName.method()"}),", no object needed. Instance method: ",t.jsx("code",{children:"object.method()"}),", works on that object's data."]})]},{label:"Static vs Instance",kicker:"GOTCHA",title:"A static method has no this",blocks:[t.jsx(m,{children:"A static method can run before any object exists. So what can it reach? Answer each, then see the error every student meets once."}),t.jsx(F,{}),t.jsx(p,{children:"Static methods can use only static things directly. Use static for tools that need no object's data: counters, conversions, maths."})]},{label:"Factory",kicker:"FACTORY METHODS",title:"A static method that builds objects",blocks:[t.jsxs(m,{children:["A ",t.jsx("strong",{children:"factory method"})," is a static method that creates and returns an object. Order some pizzas both ways:"]}),t.jsx(q,{}),t.jsxs(j,{color:e.blue,icon:"☕",children:["Real Java is full of them: ",t.jsx("code",{children:'Integer.valueOf("42")'}),", ",t.jsx("code",{children:"LocalDate.of(2026, 12, 8)"}),", ",t.jsx("code",{children:"List.of(1, 2, 3)"}),"."]}),t.jsxs(p,{children:["Why a factory? It has a ",t.jsx("strong",{children:"name"})," that says what you get, it can ",t.jsx("strong",{children:"check or number"})," objects, and with a ",t.jsx("code",{children:"private"})," constructor it's the ",t.jsx("strong",{children:"only way in"}),"."]})]},{label:"Code It",kicker:"HANDS ON",title:"Static and factory methods",blocks:[t.jsx(m,{children:"A utility class, a shared counter, the static-context error, and a factory."}),x.util,x.count,x.fixStatic,x.pizza,t.jsx(p,{children:"You now have every tool of a well-built class. Lesson 8.6 puts them all into one: a bank account system."})]}],E=[{q:"How do you call a static method total() of class Bill?",options:["new total()","Bill.total()","this.total()","static.total()"],served:!0},{q:"A static method tries to print the instance field name. What happens?",options:["Prints null","Compile error: no object, so no name","Prints the last object's name","Run-time error"],served:!0},{q:"Why is main static?",options:["To make it faster","So the JVM can call it before any object exists","Because it's public","So it can return a value"],served:!0},{q:"Which is a factory method?",options:["Pizza(String n) { name = n; }",'static Pizza margherita() { return new Pizza("Margherita", 10); }',"void show() { System.out.println(name); }","private int size;"],served:!0}];function R(n){return t.jsx(w,{...n,unitId:"Unit8_5",crumb:"MODULE 8 › LESSON 8.5",title:"No Object Needed: Static and Factory Methods",sections:T,quiz:E,next:{title:"Lesson 8.6 — Capstone: The Bank",text:"Private balances, a constructor, deposit and withdraw that say no, account numbers from a static counter, and a factory to open accounts."}})}export{A as EXERCISES,R as default};
