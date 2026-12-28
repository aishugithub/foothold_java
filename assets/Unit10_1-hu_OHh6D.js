import{j as e,r as x}from"./index-bKGtgwdj.js";import{L as v,P as d,N as b,K as l}from"./Lesson-BnauvtxQ.js";import{T as t,C as o,M as w,t as j}from"./CodeExercise-Cgpj2cX0.js";import"./programs-BSGSBUqq.js";import"./grade-CIlBGfYX.js";const h=(i,s=t.navy)=>({padding:"7px 13px",borderRadius:999,cursor:"pointer",fontFamily:"inherit",fontSize:13.5,border:`1.5px solid ${i?s:t.border}`,background:i?s:t.card,color:i?"#fff":t.slate}),S={fontFamily:o,fontSize:13.5,background:t.codeBg,border:`1px solid ${t.border}`,borderRadius:10,padding:"8px 12px",margin:"8px 0",lineHeight:1.6,overflowX:"auto",whiteSpace:"pre"},f={c:{label:"C: a new name each time",col:t.orange,code:`#include <stdio.h>

int add_int(int a, int b) { return a + b; }
double add_double(double a, double b) { return a + b; }
int add_three(int a, int b, int c) { return a + b + c; }

int main() {
    printf("%d\\n", add_int(2, 3));
    printf("%.1f\\n", add_double(2.5, 1.5));
    printf("%d\\n", add_three(1, 2, 3));
    return 0;
}
// C's own library: abs(), labs(), fabs()`,say:"C allows only one function per name. Three kinds of 'add' means three names to remember, and calling the wrong one silently truncates."},java:{label:"Java: one name, many versions",col:t.green,code:`public class Main {
    static int add(int a, int b) { return a + b; }
    static double add(double a, double b) { return a + b; }
    static int add(int a, int b, int c) { return a + b + c; }

    public static void main(String[] args) {
        System.out.println(add(2, 3));
        System.out.println(add(2.5, 1.5));
        System.out.println(add(1, 2, 3));
    }
}
// Java's own library: Math.abs() for int, long, float, double`,say:"One name. Java looks at the arguments and picks the matching version. That is method overloading."}};function k(){const[i,s]=x.useState("c"),r=f[i];return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsx("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:Object.entries(f).map(([a,n])=>e.jsx("button",{onClick:()=>s(a),style:h(i===a,n.col),children:n.label},a))}),e.jsx("div",{style:{...S,borderLeft:`4px solid ${r.col}`},children:r.code}),e.jsx("div",{style:{fontSize:14,color:r.col},children:r.say})]})}const p=[{a:"void print(int x)",b:"void print(String x)",ok:!0,why:"Different parameter TYPE. Legal."},{a:"int sum(int a, int b)",b:"int sum(int a, int b, int c)",ok:!0,why:"Different NUMBER of parameters. Legal."},{a:"void pay(int amt, String to)",b:"void pay(String to, int amt)",ok:!0,why:"Different ORDER of types. Legal (but confusing, so use it rarely)."},{a:"int half(int n)",b:"double half(int n)",ok:!1,why:"Only the return type differs. Java can't tell half(7) apart: 'Duplicate method half(int)'."},{a:"int area(int side)",b:"int area(int s)",ok:!1,why:"Only the parameter NAME differs. To Java both are area(int): a clash."},{a:"static void show(int x)",b:"void show(int x)",ok:!1,why:"static vs not is not part of the signature. Still a duplicate show(int)."}];function T(){const[i,s]=x.useState({}),r=p.filter((a,n)=>i[n]!==void 0&&i[n]===a.ok).length;return e.jsxs("div",{style:{margin:"6px 0 10px",display:"grid",gap:8},children:[p.map((a,n)=>{const u=i[n]!==void 0,m=u&&i[n]===a.ok;return e.jsxs("div",{style:{border:`1.5px solid ${u?m?t.green:t.red:t.border}`,borderRadius:10,padding:"8px 12px",background:t.card},children:[e.jsx("div",{style:{fontFamily:o,fontSize:13.5},children:a.a}),e.jsx("div",{style:{fontFamily:o,fontSize:13.5},children:a.b}),u?e.jsxs("div",{style:{fontSize:13.5,marginTop:6,color:m?t.green:t.red},children:[m?"✓ ":"✗ ",a.why]}):e.jsxs("div",{style:{display:"flex",gap:6,marginTop:6},children:[e.jsx("button",{onClick:()=>s({...i,[n]:!0}),style:h(!1,t.green),children:"Legal overload"}),e.jsx("button",{onClick:()=>s({...i,[n]:!1}),style:h(!1,t.red),children:"Compile error"})]})]},n)}),e.jsxs("div",{style:{fontSize:14,color:t.slate},children:["Score: ",e.jsxs("strong",{children:[r," / ",p.length]})]})]})}const C=["add(int a, int b)","add(double a, double b)","add(int a, int b, int c)"],y=[{call:"add(2, 3)",hit:0,out:"5",say:"Two ints: an exact match for add(int, int)."},{call:"add(2.5, 1.5)",hit:1,out:"4.0",say:"Two doubles: an exact match for add(double, double)."},{call:"add(1, 2, 3)",hit:2,out:"6",say:"Three arguments: only one version takes three."},{call:"add(2, 1.5)",hit:1,out:"3.5",say:"No add(int, double). Java widens 2 to 2.0 (Lesson 4.2) and uses add(double, double)."},{call:'add("2", "3")',hit:-1,out:"",say:"No version takes Strings, and a String can't widen to a number: compile error, before the program ever runs."}];function M(){const[i,s]=x.useState(0),r=y[i];return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsx("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:y.map((a,n)=>e.jsx("button",{onClick:()=>s(n),style:{...h(i===n,t.blue),fontFamily:o},children:a.call},a.call))}),e.jsx("div",{style:{display:"grid",gap:6,margin:"10px 0"},children:C.map((a,n)=>e.jsxs("div",{style:{fontFamily:o,fontSize:14,padding:"7px 12px",borderRadius:8,border:`2px solid ${r.hit===n?t.green:t.border}`,background:r.hit===n?j(t.green,"12"):t.card,color:r.hit===-1?t.muted:t.text},children:["static ",n===1?"double":"int   "," ",a," ",r.hit===n&&e.jsx("span",{style:{color:t.green,fontFamily:w,fontSize:11},children:" ◀ chosen"})]},a))}),e.jsxs("div",{style:{display:"flex",gap:10,alignItems:"center",flexWrap:"wrap"},children:[e.jsx("div",{style:{background:t.termBg,color:r.hit===-1?t.termErr:t.termText,fontFamily:o,fontSize:13,borderRadius:8,padding:"6px 12px",minWidth:80},children:r.hit===-1?"compile error":r.out}),e.jsx("div",{style:{fontSize:14,color:t.slate,flex:"1 1 260px"},children:r.say})]})]})}const g=`public class Main {
    static int area(int side) {
        return side * side;
    }

    static int area(int length, int width) {
        return length * width;
    }

    public static void main(String[] args) {
        System.out.println(area(5));
        System.out.println(area(4, 6));
    }
}`,E={areaTyped:{id:"areaTyped",kind:"type",title:"Two areas, one name",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," work out the area of a square (one number) and of a rectangle (two numbers) with two methods that share one name, ",e.jsx("code",{children:"area"}),". Type the class header and both ",e.jsx("code",{children:"area"})," versions."]}),show:g,typeLines:[1,2,6,7],solution:g,hints:["public class Main {","static int area(int side) {","static int area(int length, int width) {","return length * width;"],tests:[{expect:`25
24`}],requires:[{re:/static\s+int\s+area\s*\(\s*int\s+\w+\s*\)/,msg:"Keep the one-parameter version: static int area(int side)"},{re:/static\s+int\s+area\s*\(\s*int\s+\w+\s*,\s*int\s+\w+\s*\)/,msg:"Add the two-parameter version: static int area(int length, int width)"}]},show:{id:"show",kind:"predict",title:"Predict: which show() runs?",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," there are three versions of ",e.jsx("code",{children:"show"}),": for an ",e.jsx("code",{children:"int"}),", a ",e.jsx("code",{children:"double"})," and a ",e.jsx("code",{children:"String"}),". ",e.jsx("code",{children:"main"})," calls ",e.jsx("code",{children:"show"})," three times. Trace the three calls: which version runs each time, and what does it print?"]}),code:`public class Main {
    static void show(int x) {
        System.out.println("int " + x);
    }

    static void show(double x) {
        System.out.println("double " + x);
    }

    static void show(String x) {
        System.out.println("String " + x);
    }

    public static void main(String[] args) {
        show(7);
        show(7.5);
        show("7");
    }
}`,hintCount:2,served:!0},fixHalf:{id:"fixHalf",kind:"fix",title:"Bug: two halves that clash",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," halve a whole number and halve a decimal number with two methods both called ",e.jsx("code",{children:"half"}),". It should print ",e.jsx("code",{children:"3"})," then ",e.jsx("code",{children:"3.5"}),". The two ",e.jsx("code",{children:"half"})," methods differ only in return type. Change one so they are a real overload."]}),starter:`public class Main {
    static int half(int n) {
        return n / 2;
    }

    static double half(int n) {
        return n / 2.0;
    }

    public static void main(String[] args) {
        System.out.println(half(7));
        System.out.println(half(7.0));
    }
}`,tests:[{expect:`3
3.5`},{hidden:!0,probe:"System.out.println(Main.half(9)); System.out.println(Main.half(9.0));"}],hintCount:2,served:!0},max3:{id:"max3",kind:"make",title:"Make: biggest of three",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," find the largest of two numbers and the largest of three numbers with methods that share one name, ",e.jsx("code",{children:"max"}),". ",e.jsx("code",{children:"max(int a, int b)"})," already works. Add an overload ",e.jsx("code",{children:"max(int a, int b, int c)"}),". Expected: ",e.jsx("code",{children:"9"})," then ",e.jsx("code",{children:"11"}),". Bonus: let the new one call the old one."]}),starter:`public class Main {
    static int max(int a, int b) {
        if (a > b) {
            return a;
        }
        return b;
    }

    // add max(int a, int b, int c) here

    public static void main(String[] args) {
        System.out.println(max(3, 9));
        System.out.println(max(4, 11, 7));
    }
}`,tests:[{expect:`9
11`},{hidden:!0,probe:"System.out.println(Main.max(8, 2, 5)); System.out.println(Main.max(1, 2, 9)); System.out.println(Main.max(-3, -1, -7)); System.out.println(Main.max(6, 4));"}],hintCount:2,served:!0}},c=E,O=[{label:"The Need",kicker:"WHY OVERLOAD?",title:"Three adds, three names?",blocks:[e.jsx(d,{children:"You learned in Semester 1 that every C function needs its own name. Adding ints, adding doubles and adding three numbers means three names. Compare:"}),e.jsx(k,{}),e.jsx(b,{color:t.purple,icon:"📞",children:'Like the word "call": call a friend, call a taxi, call a meeting. One word; what you mean depends on what follows it.'}),e.jsxs(l,{children:[e.jsx("strong",{children:"Method overloading"}),": several methods in one class with the same name but different parameter lists."]})]},{label:"The Rule",kicker:"SIGNATURE",title:"What makes two versions different?",blocks:[e.jsxs(d,{children:["Java tells methods apart by their ",e.jsx("strong",{children:"signature"}),": the name plus the parameter types, in order. Decide for each pair:"]}),e.jsx(T,{}),e.jsx(l,{children:"Change the number, type or order of parameters. Changing only the return type or the parameter names is a clash."})]},{label:"Pick One",kicker:"COMPILE TIME",title:"How Java chooses a version",blocks:[e.jsx(d,{children:"Click a call. The compiler compares the arguments with every version and picks the best match, before the program runs:"}),e.jsx(M,{}),e.jsxs(b,{color:t.blue,icon:"⏱️",children:["The choice is fixed when you compile. That's why overloading is called ",e.jsx("strong",{children:"compile-time polymorphism"})," (or static polymorphism). Lesson 10.3 shows the runtime kind."]}),e.jsx(l,{children:"Exact match first. If none, Java widens (int → double). If still nothing fits, it's a compile error."})]},{label:"Code It",kicker:"HANDS ON",title:"Overload it yourself",blocks:[e.jsxs(d,{children:["Type two ",e.jsx("code",{children:"area"})," versions, predict a three-way ",e.jsx("code",{children:"show"}),", fix a clash, then add a ",e.jsx("code",{children:"max"})," for three numbers."]}),c.areaTyped,c.show,c.fixHalf,c.max3,e.jsx(l,{children:'Constructors can be overloaded too. Lesson 10.2: three ways to create a Student, and the tricky calls that make Java say "ambiguous".'})]}],L=[{q:"Which pair is a legal overload?",options:["int f(int a) and double f(int a)","int f(int a) and int f(int b)","int f(int a) and int f(double a)","void f() and static void f()"],served:!0},{q:"Overloading is decided…",options:["At compile time","At run time","By the JVM's garbage collector","By the return type"],served:!0},{q:"add(int, int) and add(double, double) exist. Which runs for add(3, 1.5)?",options:["add(int, int)","add(double, double)","Compile error","Both"],served:!0},{q:"Why doesn't C have abs() for every type under one name?",options:["C has no ints","C does not allow two functions with the same name","C has no return types","It does"],served:!0}];function z(i){return e.jsx(v,{...i,unitId:"Unit10_1",crumb:"MODULE 10 › LESSON 10.1",title:"One Name, Many Jobs: Overloading",sections:O,quiz:L,next:{title:"Lesson 10.2 — Overloaded Constructors",text:'new Student(), new Student("Asha"), new Student("Ravi", 15): three ways in, and this(...) to avoid repeating yourself.'}})}export{E as EXERCISES,z as default};
