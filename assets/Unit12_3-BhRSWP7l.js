import{j as e,r as u}from"./index-bKGtgwdj.js";import{L,P as p,K as x,N as O,b as k}from"./Lesson-BnauvtxQ.js";import{T as t,C as d,M as R}from"./CodeExercise-Cgpj2cX0.js";import"./programs-BSGSBUqq.js";import"./grade-CIlBGfYX.js";const w=(n,o=t.navy)=>({padding:"7px 13px",borderRadius:999,cursor:"pointer",fontFamily:"inherit",fontSize:13.5,border:`1.5px solid ${n?o:t.border}`,background:n?o:t.card,color:n?"#fff":t.slate}),A={fontFamily:d,fontVariantLigatures:"none",fontSize:13,background:t.codeBg,border:`1px solid ${t.border}`,borderRadius:10,padding:"8px 12px",margin:"8px 0",lineHeight:1.6,overflowX:"auto",whiteSpace:"pre"},M=n=>({background:t.termBg,color:n?t.termErr:t.termText,fontFamily:d,fontSize:13,borderRadius:8,padding:"8px 12px",whiteSpace:"pre-wrap"}),F={fontFamily:R,fontSize:11,color:t.bronze,letterSpacing:1.2},C={ref:{name:"b = a",col:t.red,code:"Student b = a;",why:"No copy at all: a second name for the same object. Every change shows through both names."},shallow:{name:"shallow copy",col:t.orange,code:"Student b = a.shallowClone();",why:"A new Student, but the arrow to the Address was copied, not the Address. Both students share one home."},deep:{name:"deep copy",col:t.green,code:"Student b = a.deepClone();",why:"A new Student with a new Address of its own. Nothing is shared."}},h=({d:n,col:o})=>e.jsx("path",{d:n,fill:"none",stroke:o,strokeWidth:"2",markerEnd:"url(#fh-ar123)"});function b({x:n,y:o,col:s,title:i,rows:a}){return e.jsxs("g",{children:[e.jsx("rect",{x:n,y:o,width:"132",height:24+a.length*19,rx:"8",fill:t.card,stroke:s,strokeWidth:"2"}),e.jsx("text",{x:n+9,y:o+17,fontSize:"12",fontWeight:"700",fill:s,children:i}),a.map((r,c)=>e.jsx("text",{x:n+9,y:o+36+c*19,fontSize:"12.5",fontFamily:d,fill:r.hot?t.red:t.text,children:r.t},c))]})}function P({modes:n=["ref","shallow","deep"],first:o="ref"}){const[s,i]=u.useState(o),[a,r]=u.useState(!1),[c,v]=u.useState(!1),E=l=>{i(l),r(!1),v(!1)},m=C[s],y=s==="ref"&&a?"Ravi":"Asha",f=a?"Ravi":"Asha",g=s!=="deep"&&c?"Chennai":"Trichy",j=c?"Chennai":"Trichy";return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsx("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:n.map(l=>e.jsx("button",{onClick:()=>E(l),style:w(s===l,C[l].col),children:C[l].name},l))}),e.jsx("div",{style:A,children:`${m.code}${a?`
b.name = "Ravi";`:""}${c?`
b.home.city = "Chennai";`:""}`}),e.jsxs("svg",{viewBox:"0 0 470 200",style:{width:"100%",maxWidth:620,background:t.surface,border:`1px solid ${t.border}`,borderRadius:10},role:"img","aria-label":`Memory picture of ${m.name}`,children:[e.jsx("defs",{children:e.jsx("marker",{id:"fh-ar123",viewBox:"0 0 10 10",refX:"9",refY:"5",markerWidth:"7",markerHeight:"7",orient:"auto-start-reverse",children:e.jsx("path",{d:"M0,0 L10,5 L0,10 z",fill:t.slate})})}),e.jsx("text",{x:"22",y:"52",fontSize:"17",fontWeight:"700",fontFamily:d,fill:t.navy,children:"a"}),e.jsx("text",{x:"22",y:"152",fontSize:"17",fontWeight:"700",fontFamily:d,fill:t.navy,children:"b"}),e.jsx(h,{d:"M40,46 L96,46",col:t.slate}),e.jsx(b,{x:100,y:16,col:t.blue,title:"Student",rows:[{t:`name = "${y}"`,hot:y!=="Asha"},{t:"home = •"}]}),e.jsx(h,{d:"M232,66 L306,46",col:t.slate}),e.jsx(b,{x:310,y:16,col:t.teal,title:"Address",rows:[{t:`city = "${g}"`,hot:g!=="Trichy"}]}),s==="ref"?e.jsx(h,{d:"M40,146 L96,72",col:t.red}):e.jsxs(e.Fragment,{children:[e.jsx(h,{d:"M40,146 L96,146",col:t.slate}),e.jsx(b,{x:100,y:116,col:t.blue,title:"Student (copy)",rows:[{t:`name = "${f}"`,hot:f!=="Asha"},{t:"home = •"}]}),s==="shallow"?e.jsx(h,{d:"M232,164 L330,64",col:t.orange}):e.jsxs(e.Fragment,{children:[e.jsx(h,{d:"M232,164 L306,146",col:t.green}),e.jsx(b,{x:310,y:116,col:t.teal,title:"Address (copy)",rows:[{t:`city = "${j}"`,hot:j!=="Trichy"}]})]})]})]}),e.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap",marginTop:8},children:[e.jsx("button",{onClick:()=>r(!0),style:k(t.navy,"#fff"),children:'b.name = "Ravi"'}),e.jsx("button",{onClick:()=>v(!0),style:k(t.navy,"#fff"),children:'b.home.city = "Chennai"'}),e.jsx("button",{onClick:()=>E(s),style:k(t.deep,t.navy),children:"Undo"})]}),e.jsx("div",{style:{...M(y!=="Asha"||g!=="Trichy"),marginTop:8},children:`a: ${y}, ${g}
b: ${f}, ${j}`}),e.jsx("div",{style:{fontSize:14,color:m.col,marginTop:6},children:m.why})]})}const T=[{k:"implements Cloneable",d:"Your permission slip. Cloneable has no methods: it only tells Java that copying this class is allowed. Without it, super.clone() throws CloneNotSupportedException."},{k:"super.clone()",d:"Object's clone() makes a new object and copies every field as it is: numbers as numbers, arrows as arrows. No constructor runs."},{k:"(Student)",d:"clone() is declared to return Object, so cast the result back to your class (Lesson 10.7)."},{k:"throws CloneNotSupportedException",d:"A checked exception (Lesson 10.5). Declare it or catch it."}];function D(){const[n,o]=u.useState(0);return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsx("div",{style:A,children:`class Student implements Cloneable {
    String name;
    Address home;

    Student shallowClone() throws CloneNotSupportedException {
        return (Student) super.clone();
    }
}`}),e.jsx("div",{style:F,children:"CLICK EACH PART"}),e.jsx("div",{style:{display:"flex",gap:6,flexWrap:"wrap",margin:"8px 0"},children:T.map((s,i)=>e.jsx("button",{onClick:()=>o(i),style:{...w(n===i,t.blue),fontFamily:d,fontSize:12.5},children:s.k},s.k))}),e.jsx("div",{style:{fontSize:14,color:t.slate,minHeight:40},children:T[n].d})]})}const W=[["int age",!1,"A number: super.clone() has already copied the value."],["String name",!1,"A String can never change, so sharing it does no harm."],["int[] marks",!0,"An array is an object. Shared, a new mark in the copy lands in the original too: marks.clone()."],["Address home",!0,"An object with fields that can change: home.clone()."],["ArrayList<String> songs",!0,"The list can change: new ArrayList<>(songs) makes a new one with the same items."]];function z(){const[n,o]=u.useState({});return e.jsx("div",{style:{display:"grid",gap:6,margin:"6px 0 10px"},children:W.map(([s,i,a])=>{const r=n[s];return e.jsxs("div",{style:{border:`1.5px solid ${r===void 0?t.border:r===i?t.green:t.red}`,borderRadius:10,padding:"8px 12px",background:t.card},children:[e.jsxs("div",{style:{display:"flex",gap:8,alignItems:"center",flexWrap:"wrap"},children:[e.jsx("span",{style:{fontFamily:d,fontSize:13.5,flex:"1 1 180px"},children:s}),e.jsx("button",{onClick:()=>o({...n,[s]:!1}),style:w(r===!1,t.blue),children:"already fine"}),e.jsx("button",{onClick:()=>o({...n,[s]:!0}),style:w(r===!0,t.green),children:"needs its own copy"})]}),r!==void 0&&e.jsxs("div",{style:{fontSize:13.5,color:r===i?t.green:t.red,marginTop:4},children:[r===i?"Yes. ":"Look again. ",a]})]},s)})})}const N=`import java.util.Arrays;

class Student implements Cloneable {
    String name;
    int[] marks;

    Student(String name, int[] marks) {
        this.name = name;
        this.marks = marks;
    }

    Student shallowClone() throws CloneNotSupportedException {
        return (Student) super.clone();
    }

    Student deepClone() throws CloneNotSupportedException {
        Student copy = (Student) super.clone();
        copy.marks = marks.clone();
        return copy;
    }

    public String toString() {
        return name + " " + Arrays.toString(marks);
    }
}

public class Main {
    public static void main(String[] args) throws CloneNotSupportedException {
        Student asha = new Student("Asha", new int[] {91, 84});
        Student shallow = asha.shallowClone();
        Student deep = asha.deepClone();
        asha.marks[0] = 50;
        System.out.println("Original: " + asha);
        System.out.println("Shallow: " + shallow);
        System.out.println("Deep: " + deep);
    }
}`,$={marksClone:{id:"marksClone",kind:"type",title:"One mark changes: who notices?",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," Asha's record is copied twice, once shallow and once deep. Then her first mark is corrected from 91 to 50. Which copy still shows 91?"]}),show:N,typeLines:[3,13,18,32,34],solution:N,tests:[{expect:`Original: Asha [50, 84]
Shallow: Asha [50, 84]
Deep: Asha [91, 84]`}],requires:[{re:/implements\s+Cloneable\b/,msg:"Student implements Cloneable."},{re:/marks\s*\.\s*clone\s*\(\s*\)/,msg:"The deep copy needs its own array: marks.clone()."}],hints:["class Student implements Cloneable {  and  return (Student) super.clone();","copy.marks = marks.clone();","Line 32 changes the original's mark: asha.marks[0] = 50;  and line 34 prints the shallow copy."]},traceCopy:{id:"traceCopy",kind:"predict",title:"Predict: whose city is it?",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," b is a shallow copy of a. Later b gets an Address of its own. What are the three lines?"]}),code:`class Address implements Cloneable {
    String city;

    Address(String city) {
        this.city = city;
    }

    Address copy() throws CloneNotSupportedException {
        return (Address) super.clone();
    }
}

class Student implements Cloneable {
    String name;
    Address home;

    Student(String name, Address home) {
        this.name = name;
        this.home = home;
    }

    Student copy() throws CloneNotSupportedException {
        return (Student) super.clone();
    }
}

public class Main {
    public static void main(String[] args) throws CloneNotSupportedException {
        Student a = new Student("Asha", new Address("Trichy"));
        Student b = a.copy();
        b.name = "Ravi";
        b.home.city = "Chennai";
        System.out.println(a.name + " " + a.home.city);
        b.home = a.home.copy();
        b.home.city = "Madurai";
        System.out.println(a.name + " " + a.home.city);
        System.out.println(a == b);
    }
}`,hintCount:2,served:!0},fixOrder:{id:"fixOrder",kind:"fix",title:"Bug: the saree went to Delhi",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," a customer orders the same saree again as a gift to Delhi. The first order must still go to Trichy, but now both go to Delhi. Repair ",e.jsx("code",{children:"orderAgain()"})," so that the copy has its own address."]}),starter:`class Address implements Cloneable {
    String city;

    Address(String city) {
        this.city = city;
    }

    Address copy() throws CloneNotSupportedException {
        return (Address) super.clone();
    }
}

class Order implements Cloneable {
    String item;
    Address to;

    Order(String item, Address to) {
        this.item = item;
        this.to = to;
    }

    Order orderAgain() throws CloneNotSupportedException {
        Order again = (Order) super.clone();
        return again;
    }
}

public class Main {
    public static void main(String[] args) throws CloneNotSupportedException {
        Order first = new Order("Saree", new Address("Trichy"));
        Order gift = first.orderAgain();
        gift.to.city = "Delhi";
        System.out.println("First order goes to " + first.to.city);
        System.out.println("Gift goes to " + gift.to.city);
    }
}`,tests:[{expect:`First order goes to Trichy
Gift goes to Delhi`},{hidden:!0,probe:'Order a = new Order("Pen", new Address("Salem")); Order b = a.orderAgain(); b.to.city = "Pune"; System.out.println(a.to.city + ", " + b.to.city + ", " + b.item);'}],hintCount:3,served:!0},playlist:{id:"playlist",kind:"make",title:"Your friend's playlist",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," a friend wants a copy of your playlist, to add songs of their own. Your list must stay at 2 songs while theirs grows to 3. Make Playlist cloneable and write ",e.jsx("code",{children:"deepClone()"}),"."]}),starter:`import java.util.ArrayList;

class Playlist {
    String name;
    ArrayList<String> songs = new ArrayList<>();

    Playlist(String name) {
        this.name = name;
    }

    Playlist deepClone() throws CloneNotSupportedException {
        // make a deep copy: a new Playlist with its own list of songs
        return this;
    }
}

public class Main {
    public static void main(String[] args) throws CloneNotSupportedException {
        Playlist mine = new Playlist("Mine");
        mine.songs.add("Vaseegara");
        mine.songs.add("Munbe Vaa");

        Playlist yours = mine.deepClone();
        yours.name = "Yours";
        yours.songs.add("Naan Pogiren");

        System.out.println(mine.name + " " + mine.songs.size());
        System.out.println(yours.name + " " + yours.songs.size());
    }
}`,tests:[{expect:`Mine 2
Yours 3`},{hidden:!0,probe:`Playlist a = new Playlist("Old"); a.songs.add("One"); a.songs.add("Two"); a.songs.add("Three");
Playlist b = a.deepClone(); b.songs.remove("One"); System.out.println(a.name + " " + a.songs); System.out.println(b.name + " " + b.songs);`}],hintCount:3,served:!0}},S=$,I=[{label:"Three Copies",kicker:"SHARED OR SEPARATE?",title:"= is not a copy",blocks:[e.jsx(p,{children:"You want a copy of a student to try out some changes. There are three things you could write, and only one is a fully separate copy. Change b and watch a:"}),e.jsx(P,{}),e.jsx(x,{children:"Shallow copy: new outer object, shared inner objects. Deep copy: new outer object and new inner objects."})]},{label:"Shallow",kicker:"SUPER.CLONE()",title:"Java makes the shallow copy for you",blocks:[e.jsxs(p,{children:["Every class inherits ",e.jsx("code",{children:"clone()"})," from Object (Lesson 10.7), but it is protected and locked. Four small parts unlock it:"]}),e.jsx(D,{}),e.jsxs(O,{color:t.blue,icon:"📌",children:["Arrays are cloneable already: ",e.jsx("code",{children:"int[] b = a.clone();"})," gives a new array with the same numbers."]}),e.jsx(x,{children:"implements Cloneable + super.clone() = a shallow copy. If all the fields are numbers and Strings, that is all you need."})]},{label:"Deep",kicker:"ONE MORE LINE EACH",title:"Clone what is inside, too",blocks:[e.jsx(p,{children:"A deep copy begins as a shallow one. Then every field that points to a changeable object gets a copy of its own:"}),e.jsx("div",{style:A,children:`Student deepClone() throws CloneNotSupportedException {
    Student copy = (Student) super.clone();   // shallow so far
    copy.home = (Address) home.clone();       // now its own Address
    return copy;
}`}),e.jsx(p,{children:"Which fields need that extra line? Decide for each:"}),e.jsx(z,{}),e.jsxs(O,{color:t.purple,icon:"🧭",children:["There are other ways to copy: a copy constructor, ",e.jsx("code",{children:"new Student(asha)"})," (Lesson 8.3), or saving the object and reading it back (Lesson 12.5). The question is always the same: what is shared afterwards?"]}),e.jsx(x,{children:"Deep copy = super.clone() + one line for each array, list or object that can change."})]},{label:"Code It",kicker:"HANDS ON",title:"Copy, change, compare",blocks:[e.jsx(p,{children:"In each program, draw the arrows first. Then the output is no surprise."}),S.marksClone,S.traceCopy,S.fixOrder,S.playlist,e.jsx(x,{children:"Lab Experiment 8 is this lesson with an Employee and an Address: change the original, and see which copy follows."})]}],q=[{q:'Student b = a; then b.name = "Ravi"; What is a.name?',options:["Unchanged","null",'"Ravi": a and b are the same object',"A compile error"],served:!0},{q:"What does super.clone() copy for a field that points to another object?",options:["The reference, so both share that object","The whole inner object","Nothing: it becomes null","Only its int fields"],served:!0},{q:"A class calls super.clone() but does not implement Cloneable. What happens?",options:["A shallow copy is made","A deep copy is made","It returns null","CloneNotSupportedException"],served:!0},{q:"A Student has int age, String name and int[] marks. Which needs its own line in deepClone()?",options:["age","marks","name","All three"],served:!0}];function J(n){return e.jsx(L,{...n,unitId:"Unit12_3",crumb:"MODULE 12 › LESSON 12.3",title:"Copy That! Shallow and Deep Cloning",sections:I,quiz:q,next:{title:"Lesson 12.4 — Reflection",text:"Java looks in the mirror: ask any object for its class, its fields and its methods, while the program runs."}})}export{$ as EXERCISES,J as default};
