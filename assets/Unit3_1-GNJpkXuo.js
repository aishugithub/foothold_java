import{j as e,r as x}from"./index-bKGtgwdj.js";import{L as R,P as g,K as y,C as E,N as M}from"./Lesson-BnauvtxQ.js";import{T as t,M as S,C as m,t as b}from"./CodeExercise-Cgpj2cX0.js";import"./programs-BSGSBUqq.js";import"./grade-CIlBGfYX.js";const j=(n,h=t.navy)=>({padding:"7px 13px",borderRadius:999,cursor:"pointer",fontFamily:"inherit",fontSize:13.5,border:`1.5px solid ${n?h:t.border}`,background:n?h:t.card,color:n?"#fff":t.slate}),w=["name","dept","phone","blood"];function F(){const[n,h]=x.useState(3),[a,d]=x.useState(2),i=[];for(let r=1;r<=Math.min(n,4);r++)w.slice(0,a).forEach(p=>i.push(`${p}${r}`));return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:{display:"flex",gap:18,flexWrap:"wrap",alignItems:"center",marginBottom:12},children:[e.jsxs("label",{style:{fontSize:14,color:t.slate},children:["Students in the class: ",e.jsx("strong",{style:{color:t.navy},children:n}),e.jsx("input",{type:"range",min:1,max:60,value:n,onChange:r=>h(+r.target.value),style:{display:"block",width:240,accentColor:t.blue}})]}),e.jsx("button",{onClick:()=>d(a<4?a+1:2),style:j(!1),children:a<4?`➕ Principal wants "${w[a]}" too`:"↺ Back to 2 details"})]}),e.jsxs("div",{className:"fh-two",children:[e.jsxs("div",{style:{border:`1.5px solid ${t.orange}`,borderRadius:12,background:b(t.orange,"0A"),padding:"12px 14px"},children:[e.jsx("div",{style:{fontFamily:S,fontSize:11,letterSpacing:1.2,color:t.orange,fontWeight:700},children:"LOOSE VARIABLES"}),e.jsxs("div",{style:{fontFamily:m,fontSize:12.5,color:t.slate,margin:"8px 0",lineHeight:1.7},children:[i.join("  "),n>4&&"  …"]}),e.jsx("div",{style:{fontSize:26,fontWeight:700,color:t.orange},children:n*a}),e.jsxs("div",{style:{fontSize:13,color:t.slate},children:["separate variables to keep track of. Each new detail means writing ",e.jsx("strong",{children:n})," more."]})]}),e.jsxs("div",{style:{border:`1.5px solid ${t.green}`,borderRadius:12,background:b(t.green,"0A"),padding:"12px 14px"},children:[e.jsx("div",{style:{fontFamily:S,fontSize:11,letterSpacing:1.2,color:t.green,fontWeight:700},children:"ONE BLUEPRINT"}),e.jsxs("div",{style:{fontFamily:m,fontSize:12.5,color:t.slate,margin:"8px 0",lineHeight:1.7},children:["Student = ","{ ",w.slice(0,a).join(", ")," }"]}),e.jsx("div",{style:{fontSize:26,fontWeight:700,color:t.green},children:"1"}),e.jsxs("div",{style:{fontSize:13,color:t.slate},children:["plan to change, and ",e.jsx("strong",{children:n})," student",n>1?"s":""," made from it. A new detail? Edit the plan once."]})]})]}),e.jsx("div",{style:{fontSize:13,color:t.muted,marginTop:8},children:'Try it: slide to 60 students, then add "phone" and "blood".'})]})}const k=[["Car","class","A general idea. Any car fits it."],["Your uncle's white Swift, TN 09 AB 1234","object","One real car with its own number plate."],["Student","class","The plan that says every student has a name, a roll number…"],["Asha, roll no. 21, CSE-A","object","One real student, with real values."],["Priya's phone, 34% battery","object","A particular phone in a particular state."],["Mobile phone","class","The kind of thing, not any one handset."]];function N(){const[n,h]=x.useState({}),a=k.filter((d,i)=>n[i]===d[1]).length;return e.jsxs("div",{style:{margin:"6px 0 10px",display:"grid",gap:8},children:[k.map(([d,i,r],p)=>{const u=n[p],s=u?u===i?t.green:t.red:t.border;return e.jsxs("div",{style:{border:`1.5px solid ${s}`,borderRadius:10,background:t.card,padding:"9px 12px"},children:[e.jsxs("div",{style:{display:"flex",gap:8,alignItems:"center",flexWrap:"wrap"},children:[e.jsx("span",{style:{flex:"1 1 220px",fontSize:14.5},children:d}),["class","object"].map(o=>e.jsx("button",{onClick:()=>h({...n,[p]:o}),style:j(u===o,o==="class"?t.purple:t.teal),children:o==="class"?"📐 Class":"🧱 Object"},o))]}),u&&e.jsxs("div",{style:{fontSize:13,color:u===i?t.green:t.red,marginTop:5},children:[u===i?"✓ ":"✗ It's an "+i+". ",r]})]},p)}),e.jsxs("div",{style:{fontSize:13,color:t.muted},children:[a," / ",k.length," right"]})]})}const B=[["Asha","CSE"],["Ravi","ECE"],["Meena","MECH"],["Arjun","IT"]],C=["a","b","c","d"];function $(){const[n,h]=x.useState([]),[a,d]=x.useState("Asha"),[i,r]=x.useState("CSE"),[p,u]=x.useState([]),[s,o]=x.useState(null),f=n.length>=4,O=()=>{if(f)return;const c=[...n,{name:a.trim()||"?",dept:i.trim()||"?",addr:`@${(418+n.length*24).toString(16)}`}];h(c);const l=B[c.length]||["",""];d(l[0]),r(l[1])},A=(c,l,z)=>e.jsxs("label",{style:{fontSize:12.5,color:t.slate},children:[z,e.jsx("input",{value:c,onChange:H=>l(H.target.value.slice(0,12)),style:{display:"block",marginTop:3,padding:"6px 9px",width:110,fontFamily:m,fontSize:14,border:`1.5px solid ${t.border}`,borderRadius:8,background:t.codeBg,color:t.text}})]});return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:{display:"flex",gap:12,flexWrap:"wrap",alignItems:"flex-end",marginBottom:12},children:[e.jsxs("div",{style:{border:`2px dashed ${t.purple}`,borderRadius:12,padding:"10px 14px",background:b(t.purple,"08"),fontFamily:m,fontSize:13.5,lineHeight:1.6},children:[e.jsx("div",{style:{fontFamily:S,fontSize:10.5,color:t.purple,letterSpacing:1.2},children:"📐 CLASS (the blueprint)"}),"class Student ","{",e.jsx("br",{}),"  name",e.jsx("br",{}),"  dept",e.jsx("br",{}),"  introduce()",e.jsx("br",{}),"}"]}),A(a,d,"name"),A(i,r,"dept"),e.jsx("button",{onClick:O,disabled:f,style:{...j(!0,f?t.muted:t.blue),padding:"9px 16px",fontFamily:m},children:f?"heap full for this demo":`Student ${C[n.length]} = new Student();`}),n.length>0&&e.jsx("button",{onClick:()=>{h([]),u([]),d("Asha"),r("CSE")},style:j(!1),children:"↺ Reset"})]}),e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"minmax(120px, 160px) 1fr",gap:10},children:[e.jsxs("div",{style:{border:`1.5px solid ${t.teal}`,borderRadius:12,padding:"10px 12px",background:b(t.teal,"08")},children:[e.jsx("div",{style:{fontFamily:S,fontSize:10.5,color:t.teal,letterSpacing:1.2,marginBottom:6},children:"STACK (main)"}),n.length===0&&e.jsx("div",{style:{fontSize:12.5,color:t.muted},children:"no variables yet"}),n.map((c,l)=>e.jsxs("div",{onMouseEnter:()=>o(l),onMouseLeave:()=>o(null),style:{fontFamily:m,fontSize:13.5,padding:"4px 6px",borderRadius:6,marginBottom:4,background:s===l?b(t.amber,"33"):t.card,border:`1px solid ${t.border}`},children:[C[l]," ──▶ ",e.jsx("span",{style:{color:t.blue},children:c.addr})]},l))]}),e.jsxs("div",{style:{border:`1.5px solid ${t.blue}`,borderRadius:12,padding:"10px 12px",background:b(t.blue,"06")},children:[e.jsx("div",{style:{fontFamily:S,fontSize:10.5,color:t.blue,letterSpacing:1.2,marginBottom:6},children:"HEAP (where objects live)"}),n.length===0&&e.jsx("div",{style:{fontSize:12.5,color:t.muted},children:"empty: a class alone makes no objects. Press the blue button."}),e.jsx("div",{style:{display:"flex",gap:8,flexWrap:"wrap"},children:n.map((c,l)=>e.jsxs("div",{onMouseEnter:()=>o(l),onMouseLeave:()=>o(null),style:{border:`1.5px solid ${s===l?t.amber:t.blue}`,borderRadius:10,background:t.card,padding:"8px 10px",minWidth:130,fontFamily:m,fontSize:13},children:[e.jsxs("div",{style:{color:t.blue,fontSize:11.5},children:[c.addr," · Student"]}),e.jsxs("div",{children:["name = ",e.jsxs("span",{style:{color:t.str},children:['"',c.name,'"']})]}),e.jsxs("div",{children:["dept = ",e.jsxs("span",{style:{color:t.str},children:['"',c.dept,'"']})]}),e.jsxs("button",{onClick:()=>u([...p,`Hi, I am ${c.name} from ${c.dept}`].slice(-4)),style:{marginTop:6,fontFamily:m,fontSize:12,padding:"3px 8px",borderRadius:6,border:`1px solid ${t.green}`,background:b(t.green,"10"),color:t.green,cursor:"pointer"},children:[C[l],".introduce()"]})]},l))})]})]}),p.length>0&&e.jsx("div",{style:{marginTop:8,background:t.termBg,color:t.termText,fontFamily:m,fontSize:13,borderRadius:10,padding:"10px 12px",whiteSpace:"pre"},children:p.join(`
`)}),e.jsxs("div",{style:{marginTop:8,fontSize:13,color:t.slate},children:["Classes: ",e.jsx("strong",{children:"1"})," · Objects: ",e.jsx("strong",{children:n.length})," ",n.length>1&&"· Same blueprint, different values. Hover a variable to find its object."]})]})}const T={phone:{n:"📱 Phone",cls:"Phone",has:["brand","colour","owner"],does:["call","sendMessage","takePhoto"]},bank:{n:"🏦 Bank account",cls:"BankAccount",has:["holderName","accountNo","branch"],does:["deposit","withdraw","showBalance"]},player:{n:"🏏 Cricketer",cls:"Cricketer",has:["name","team","role"],does:["bat","bowl","field"]},order:{n:"🍛 Food order",cls:"Order",has:["dish","restaurant","address"],does:["place","track","cancel"]}};function W(){const[n,h]=x.useState("phone"),[a,d]=x.useState({}),i=T[n],r=[...i.has,...i.does].sort(),p=r.every(s=>a[n+s]),u=s=>i.has.includes(s)?"has":"does";return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsx("div",{style:{display:"flex",gap:6,flexWrap:"wrap",marginBottom:10},children:Object.entries(T).map(([s,o])=>e.jsx("button",{onClick:()=>h(s),style:j(n===s),children:o.n},s))}),e.jsx("div",{style:{display:"grid",gap:6,gridTemplateColumns:"repeat(auto-fit, minmax(230px, 1fr))"},children:r.map(s=>{const o=a[n+s],f=o?o===u(s)?t.green:t.red:t.border;return e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6,border:`1.5px solid ${f}`,borderRadius:10,padding:"6px 10px",background:t.card},children:[e.jsx("span",{style:{flex:1,fontFamily:m,fontSize:14},children:s}),e.jsx("button",{onClick:()=>d({...a,[n+s]:"has"}),style:{...j(o==="has",t.teal),padding:"4px 10px",fontSize:12.5},children:"HAS"}),e.jsx("button",{onClick:()=>d({...a,[n+s]:"does"}),style:{...j(o==="does",t.green),padding:"4px 10px",fontSize:12.5},children:"DOES"})]},s)})}),p?e.jsxs("div",{className:"fh-two",style:{marginTop:12},children:[e.jsx(E,{title:`${i.cls}.java (the shape)`,code:`class ${i.cls} {
${i.has.map(s=>`    String ${s};`).join(`
`)}

${i.does.map(s=>`    void ${s}() {
        // the steps of ${s} go here
    }`).join(`
`)}
}`}),e.jsxs("div",{style:{fontSize:14,color:t.slate,lineHeight:1.65,alignSelf:"center"},children:["What it ",e.jsx("strong",{style:{color:t.teal},children:"HAS"})," becomes ",e.jsx("strong",{children:"fields"})," (variables inside the class).",e.jsx("br",{}),"What it ",e.jsx("strong",{style:{color:t.green},children:"DOES"})," becomes ",e.jsx("strong",{children:"methods"})," (actions, with ",e.jsx("code",{children:"()"}),")."]})]}):e.jsx("div",{style:{fontSize:13,color:t.muted,marginTop:8},children:"Sort all six to see the Java class it turns into."})]})}const L=`#include <stdio.h>

struct Student {
    char name[20];
    char dept[10];
};

/* the action lives OUTSIDE */
void introduce(struct Student s) {
    printf("Hi, I am %s from %s\\n",
           s.name, s.dept);
}

int main() {
    struct Student a = {"Asha", "CSE"};
    introduce(a);
    return 0;
}`,P=`class Student {
    String name;
    String dept;

    // the action lives INSIDE
    void introduce() {
        System.out.println("Hi, I am "
            + name + " from " + dept);
    }
}

public class Main {
    public static void main(String[] args) {
        Student a = new Student();
        a.name = "Asha";
        a.dept = "CSE";
        a.introduce();
    }
}`,I=`class Student {
    String name;
    String dept;

    void introduce() {
        System.out.println("Hi, I am " + name + " from " + dept);
    }
}

public class Main {
    public static void main(String[] args) {
        Student a = new Student();
        a.name = "Asha";
        a.dept = "CSE";

        Student b = new Student();
        b.name = "Ravi";
        b.dept = "ECE";

        a.introduce();
        b.introduce();
    }
}`,D={two:{id:"two",kind:"type",title:"One class, two students",task:e.jsxs(e.Fragment,{children:["Type this program, then press ▶ Run. One blueprint (",e.jsx("code",{children:"Student"}),"), two objects (",e.jsx("code",{children:"a"})," and ",e.jsx("code",{children:"b"}),")."]}),show:I,typeLines:[1,5,12,13,20],solution:I,hints:["Write class Student first: two fields, then the introduce() method.","Then public class Main with main. Each object needs: Student x = new Student(); and two lines setting its fields.","The + sign joins pieces of text together."],tests:[{expect:`Hi, I am Asha from CSE
Hi, I am Ravi from ECE`}],requires:[{re:/new\s+Student\s*\(\s*\)[\s\S]*new\s+Student\s*\(\s*\)/,msg:"Make two objects, each with new Student()."}]},predict:{id:"predict",kind:"predict",title:"Predict: who changed?",task:e.jsxs(e.Fragment,{children:["Don't run it in your head line by line too fast. ",e.jsx("code",{children:'a.dept = "IT";'})," changes which object? Type exactly what Java prints."]}),code:`class Student {
    String name;
    String dept;

    void introduce() {
        System.out.println("Hi, I am " + name + " from " + dept);
    }
}

public class Main {
    public static void main(String[] args) {
        Student a = new Student();
        a.name = "Asha";
        a.dept = "CSE";

        Student b = new Student();
        b.name = "Ravi";
        b.dept = "ECE";

        b.introduce();
        a.dept = "IT";
        a.introduce();
    }
}`,hintCount:2,served:!0},fixNew:{id:"fixNew",kind:"fix",title:"Bug: a variable with no object",task:e.jsxs(e.Fragment,{children:["It should print ",e.jsx("code",{children:"Hi, I am Meena from MECH"}),". javac complains about ",e.jsx("code",{children:"m"}),". What is missing?"]}),starter:`class Student {
    String name;
    String dept;

    void introduce() {
        System.out.println("Hi, I am " + name + " from " + dept);
    }
}

public class Main {
    public static void main(String[] args) {
        Student m;
        m.name = "Meena";
        m.dept = "MECH";
        m.introduce();
    }
}`,tests:[{expect:"Hi, I am Meena from MECH"},{hidden:!0,change:[['"Meena"','"Zoya"'],['"MECH"','"CIVIL"']]}],hintCount:2,served:!0},myClass:{id:"myClass",kind:"make",title:"Your own class",task:e.jsxs(e.Fragment,{children:["Pick a real thing: a phone, a movie, a cricket player, a food order. Write a class for it with ",e.jsx("strong",{children:"at least two"})," ",e.jsx("code",{children:"String"})," fields and ",e.jsx("strong",{children:"one method"})," that prints them. In ",e.jsx("code",{children:"main"}),", make ",e.jsx("strong",{children:"two objects"})," with different values and call the method on both."]}),starter:`class Phone {
    // fields here

    // a method here
}

public class Main {
    public static void main(String[] args) {
        // two objects here
    }
}`,tests:[{}],hintCount:3,served:!0}},v=D,J=[{label:"The Need",kicker:"WHY OBJECTS?",title:"60 students, 4 details each",blocks:[e.jsx(g,{children:"Your class teacher wants a program that remembers every student's name and department. With only what you know so far, every detail is its own loose variable. Watch what happens as the class grows:"}),e.jsx(F,{}),e.jsxs(y,{children:["Real things come as bundles: a student ",e.jsx("em",{children:"has"})," a name, a dept, a phone. Java lets you describe the bundle once (a ",e.jsx("strong",{children:"class"}),") and make as many as you need (",e.jsx("strong",{children:"objects"}),")."]})]},{label:"Blueprint vs Thing",kicker:"THE BIG IDEA",title:"A class is the plan. An object is the thing.",blocks:[e.jsxs(g,{children:["An architect draws one plan for a flat; the builder builds a hundred flats from it. Every flat has the same rooms, but different families, different curtains. The plan is the ",e.jsx("strong",{children:"class"}),"; each flat is an ",e.jsx("strong",{children:"object"}),". Sort these:"]}),e.jsx(N,{}),e.jsxs(g,{children:["Now build some. Every press of the blue button runs ",e.jsx("code",{children:"new Student()"}),": Java copies the blueprint into the ",e.jsx("strong",{children:"heap"})," (the memory area from Lesson 2.3) and puts a label (a ",e.jsx("strong",{children:"reference"}),") on the stack that points to it."]}),e.jsx($,{}),e.jsxs(y,{children:["One class, many objects. Each object has its own copy of the fields, so changing Asha never changes Ravi. ",e.jsx("code",{children:"new"})," is the word that actually builds one."]})]},{label:"Has & Does",kicker:"PROPERTIES AND ACTIONS",title:"What it has, what it does",blocks:[e.jsxs(g,{children:["Every real object has two kinds of things: what it ",e.jsx("strong",{children:"has"})," (properties) and what it ",e.jsx("strong",{children:"does"})," (actions). Sort each one:"]}),e.jsx(W,{}),e.jsxs(g,{children:["C, which you used last semester, can bundle the ",e.jsx("em",{children:"data"})," in a ",e.jsx("code",{children:"struct"}),", but the actions stay outside as separate functions. A Java class keeps both together:"]}),e.jsxs("div",{className:"fh-two",children:[e.jsx(E,{title:"C: struct + separate function",code:L}),e.jsx(E,{title:"Java: one class",code:P})]}),e.jsxs(M,{color:t.blue,icon:"ℹ️",children:["Remember ",e.jsx("code",{children:"static"})," on main in Lesson 2.1? ",e.jsx("code",{children:"introduce()"})," has no ",e.jsx("code",{children:"static"}),": it belongs to each object, so you call it on one: ",e.jsx("code",{children:"a.introduce()"}),". For now every field is a ",e.jsx("code",{children:"String"}),"; Module 4 brings numbers and the other types."]}),e.jsxs(y,{children:["Properties become ",e.jsx("strong",{children:"fields"}),". Actions become ",e.jsx("strong",{children:"methods"}),". The dot reaches inside one object: ",e.jsx("code",{children:"a.name"}),", ",e.jsx("code",{children:"a.introduce()"}),"."]})]},{label:"Code It",kicker:"HANDS ON",title:"Your first class and objects",blocks:[e.jsxs(g,{children:["Everything from the widgets, in real Java: a class, two objects built with ",e.jsx("code",{children:"new"}),", fields set with the dot, a method called on each."]}),v.two,v.predict,v.fixNew,e.jsx(g,{children:"Your turn, from a blank blueprint:"}),v.myClass,e.jsx(y,{children:"That is the whole idea of object-oriented programming in miniature. Next: the four big ideas (pillars) built on top of it, shown with things you use every day."})]}],Y=[{q:"Which is an OBJECT, not a class?",options:["Car","Student","Asha, roll no. 21, CSE-A","BankAccount"],served:!0},{q:"You write class Student { … } but never write new Student(). How many Student objects exist?",options:["0","1","60","As many as there are fields"],served:!0},{q:"A bank account's balance and its withdraw action become, in Java…",options:["Both fields","Both methods","balance → field, withdraw → method","balance → method, withdraw → field"],served:!0},{q:'a and b are two Student objects. After a.dept = "IT"; what is b.dept?',options:['"IT"',"Whatever b.dept was before","null","A compile error"],served:!0}];function G(n){return e.jsx(R,{...n,unitId:"Unit3_1",crumb:"MODULE 3 › LESSON 3.1",title:"Blueprint vs Thing",sections:J,quiz:Y,next:{title:"Lesson 3.2 — The Four Pillars in Real Life",text:"An ATM that guards your balance, a car that hides its engine, a family of animals that each speak differently. Four big OOP words, all things you already use."}})}export{D as EXERCISES,G as default};
