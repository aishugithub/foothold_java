import{j as e,r as m}from"./index-bKGtgwdj.js";import{L as T,P as a,K as c,N as u}from"./Lesson-BnauvtxQ.js";import{T as n,C as o,t as j}from"./CodeExercise-Cgpj2cX0.js";import"./programs-BSGSBUqq.js";import"./grade-CIlBGfYX.js";const l=(t,s=n.navy)=>({padding:"7px 13px",borderRadius:999,cursor:"pointer",fontFamily:"inherit",fontSize:13.5,border:`1.5px solid ${t?s:n.border}`,background:t?s:n.card,color:t?"#fff":n.slate}),d={fontFamily:o,fontVariantLigatures:"none",fontSize:13,background:n.codeBg,border:`1px solid ${n.border}`,borderRadius:10,padding:"8px 12px",margin:"8px 0",lineHeight:1.6,overflowX:"auto",whiteSpace:"pre"},f=t=>({background:n.termBg,color:t?n.termErr:n.termText,fontFamily:o,fontSize:13,borderRadius:8,padding:"8px 12px",whiteSpace:"pre-wrap"});function S(){const[t,s]=m.useState(!1);return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:[e.jsx("button",{onClick:()=>s(!1),style:l(!t,n.red),children:"before 2004: no type"}),e.jsx("button",{onClick:()=>s(!0),style:l(t,n.green),children:"with generics"})]}),e.jsx("div",{style:d,children:t?`ArrayList<String> names = new ArrayList<>();
names.add("Asha");
names.add(42);                      // the compiler stops you HERE
String s = names.get(0);            // no cast needed`:`ArrayList names = new ArrayList();   // a list of anything
names.add("Asha");
names.add(42);                      // nobody complains
String s = (String) names.get(1);   // crashes HERE, perhaps weeks later`}),e.jsx("div",{style:f(!0),children:t?"error: 42 is an int, and this list takes only String":'Exception in thread "main" java.lang.ClassCastException'}),e.jsx("div",{style:{fontSize:14,color:t?n.green:n.red,marginTop:6},children:t?"The mistake is found while you type, at the line that made it. The user never sees it.":"The program compiles, runs, and fails far from the real mistake: the line that added 42."})]})}const g={T:{put:"?",ok:null},String:{put:'"pen"',bad:"42"},Integer:{put:"42",bad:'"pen"'},Student:{put:'new Student("Asha")',bad:'"Asha"'}};function w(){const[t,s]=m.useState("T"),r=e.jsx("strong",{style:{color:t==="T"?n.purple:n.green,background:j(t==="T"?n.purple:n.green,"18"),borderRadius:4,padding:"0 3px"},children:t});return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsx("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:Object.keys(g).map(i=>e.jsx("button",{onClick:()=>s(i),style:{...l(t===i,i==="T"?n.purple:n.green),fontFamily:o},children:i==="T"?"class Box<T>":`Box<${i}>`},i))}),e.jsxs("div",{style:d,children:[e.jsxs("div",{children:["class Box",t==="T"?"<T>":""," ","{"]}),e.jsxs("div",{children:["    private ",r," item;"]}),e.jsxs("div",{children:["    void put(",r," item) { this.item = item; }"]}),e.jsxs("div",{children:["    ",r," get() { return item; }"]}),e.jsx("div",{children:"}"})]}),t==="T"?e.jsxs("div",{style:{fontSize:14,color:n.purple},children:["T is a blank to be filled in: a ",e.jsx("strong",{children:"type parameter"}),". The class is written once. Choose a type to see how the compiler reads it."]}):e.jsxs(e.Fragment,{children:[e.jsx("div",{style:d,children:`Box<${t}> b = new Box<>();
b.put(${g[t].put});    // fine
b.put(${g[t].bad});    // compile error
${t} x = b.get();    // no cast`}),e.jsxs("div",{style:{fontSize:14,color:n.green},children:["Every T is now ",t,". Same class, but this box takes nothing else."]})]})]})}const h=[{a:"Integer[] {4, 9, 2}",ok:!0,r:"9",why:"Integer implements Comparable<Integer>, so compareTo exists."},{a:'String[] {"pen", "ink"}',ok:!0,r:"pen",why:"String implements Comparable<String>: later in the dictionary is larger."},{a:"Student[] {asha, ravi}",ok:!1,r:"compile error: Student is not Comparable",why:"Which student is larger? Java can't know until Student implements Comparable<Student>."}];function k(){const[t,s]=m.useState(!0),[r,i]=m.useState(0);return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:[e.jsx("button",{onClick:()=>s(!1),style:{...l(!t,n.red),fontFamily:o},children:"<T>"}),e.jsx("button",{onClick:()=>s(!0),style:{...l(t,n.green),fontFamily:o},children:"<T extends Comparable<T>>"})]}),e.jsx("div",{style:d,children:`static ${t?"<T extends Comparable<T>>":"<T>"} T largest(T[] items) {
    T best = items[0];
    for (T x : items) {
        if (x.compareTo(best) > 0) {${t?"":"      // compile error: T has no compareTo"}
            best = x;
        }
    }
    return best;
}`}),t?e.jsxs(e.Fragment,{children:[e.jsx("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:h.map((x,y)=>e.jsx("button",{onClick:()=>i(y),style:{...l(r===y,n.blue),fontFamily:o,fontSize:12.5},children:x.a},x.a))}),e.jsx("div",{style:{...f(!h[r].ok),marginTop:8},children:h[r].r}),e.jsx("div",{style:{fontSize:14,color:n.slate,marginTop:6},children:h[r].why})]}):e.jsx("div",{style:{fontSize:14,color:n.red},children:"T could be any class at all, and not every class can be compared. So the compiler refuses compareTo."})]})}const b=`class Pair<K, V> {
    private K key;
    private V value;

    Pair(K key, V value) {
        this.key = key;
        this.value = value;
    }

    K getKey() {
        return key;
    }

    V getValue() {
        return value;
    }
}

public class Main {
    static <T> void printAll(T[] items) {
        for (T x : items) {
            System.out.print(x + " ");
        }
        System.out.println();
    }

    public static void main(String[] args) {
        Pair<String, Integer> mark = new Pair<>("Asha", 91);
        Pair<Integer, String> seat = new Pair<>(12, "Window");
        int more = mark.getValue() + 5;
        System.out.println(mark.getKey() + " gets " + more);
        System.out.println(seat.getKey() + " is " + seat.getValue().toUpperCase());
        printAll(new String[] {"pen", "ink"});
        printAll(new Integer[] {4, 9, 2});
    }
}`,v={pair:{id:"pair",kind:"type",title:"A pair of anything",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," keep two values of any two types together in one class, such as a name with a mark, or a seat number with a place. Then print an array of any type with one single method."]}),show:b,typeLines:[1,5,14,20,27,28],solution:b,tests:[{expect:`Asha gets 96
12 is WINDOW
pen ink
4 9 2`}],requires:[{re:/class\s+Pair\s*<\s*K\s*,\s*V\s*>/,msg:"Pair has two type parameters: class Pair<K, V>."}],hints:["class Pair<K, V> {  and  Pair(K key, V value) {  and  V getValue() {","static <T> void printAll(T[] items) {   the <T> stands before the return type.",'Line 27 is the main method line, and line 28 is:  Pair<String, Integer> mark = new Pair<>("Asha", 91);']},fixRaw:{id:"fixRaw",kind:"fix",title:"Bug: one price is a text",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," add up three prices: 120, 80 and 50, total 250. The program compiles, then crashes with ClassCastException. Make the list an ",e.jsx("code",{children:"ArrayList<Integer>"}),", let the compiler show you the wrong line, and correct it."]}),starter:`import java.util.ArrayList;

public class Main {
    public static void main(String[] args) {
        ArrayList prices = new ArrayList();
        prices.add(120);
        prices.add("80");
        prices.add(50);

        int total = 0;
        for (Object p : prices) {
            total = total + (Integer) p;
        }
        System.out.println("Total: " + total);
    }
}`,tests:[{expect:"Total: 250"},{hidden:!0,change:[["prices.add(50)","prices.add(70)"]]}],hintCount:2,served:!0},boxAny:{id:"boxAny",kind:"modify",title:"From a String box to a box for any type",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," this Box holds only a String, but main needs a box for a name and a box for a mark. Turn Box into a generic class, without writing a second class. It must print 4, then 95."]}),starter:`class Box {
    private String item;

    void put(String item) {
        this.item = item;
    }

    String get() {
        return item;
    }
}

public class Main {
    public static void main(String[] args) {
        Box<String> name = new Box<>();
        name.put("Asha");
        System.out.println(name.get().length());

        Box<Integer> mark = new Box<>();
        mark.put(91);
        System.out.println(mark.get() + 4);
    }
}`,tests:[{expect:`4
95`},{hidden:!0,probe:"Box<Double> d = new Box<>(); d.put(2.5); System.out.println(d.get() + 1); Box<Character> k = new Box<>(); k.put('x'); System.out.println(k.get());"}],hintCount:2,served:!0},largest:{id:"largest",kind:"make",title:"The largest of anything",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," write one method ",e.jsx("code",{children:"largest"})," that finds the largest item in an array of whole numbers, of names, or of decimals. main already calls it for all three."]}),starter:`public class Main {
    // write the generic method largest here


    public static void main(String[] args) {
        Integer[] marks = {78, 91, 86};
        String[] names = {"Ravi", "Asha", "Meena"};
        Double[] heights = {1.52, 1.7, 1.61};
        System.out.println(largest(marks));
        System.out.println(largest(names));
        System.out.println(largest(heights));
    }
}`,tests:[{expect:`91
Ravi
1.7`},{hidden:!0,probe:'System.out.println(Main.largest(new Integer[] { -5, -2, -9 })); System.out.println(Main.largest(new String[] { "kiwi", "apple", "mango", "fig" })); System.out.println(Main.largest(new Double[] { 0.5 }));'}],hintCount:3,served:!0}},p=v,A=[{label:"The Need",kicker:"BEFORE AND AFTER",title:"Why ArrayList has < >",blocks:[e.jsxs(a,{children:["You have written ",e.jsx("code",{children:"ArrayList<String>"})," since the Toolkit. Until 2004 Java had only ",e.jsx("code",{children:"ArrayList"}),", a list of Objects. See what could go wrong:"]}),e.jsx(S,{}),e.jsxs(a,{children:[e.jsx("strong",{children:"Generics"})," let a class or a method take a ",e.jsx("em",{children:"type"})," as a parameter, in the way a method takes a value."]}),e.jsx(c,{children:"Generics move a mistake from run time to compile time, and make the casts disappear."})]},{label:"Your Own Box",kicker:"CLASS BOX<T>",title:"Write the class once, choose the type later",blocks:[e.jsx(a,{children:"A box for a String, a box for an Integer, a box for a Student: three classes with the same code? Write one class with a blank in it:"}),e.jsx(w,{}),e.jsxs(u,{color:n.blue,icon:"🔤",children:["By habit the names are single capital letters: T for type, E for element, K and V for key and value. A class can have two: ",e.jsx("code",{children:"class Pair<K, V>"}),"."]}),e.jsxs(u,{color:n.orange,icon:"📦",children:["Only classes fit into ",e.jsx("code",{children:"< >"}),". For numbers use the wrapper class: ",e.jsx("code",{children:"Box<Integer>"}),", never ",e.jsx("code",{children:"Box<int>"})," (Lesson TK.1)."]}),e.jsx(c,{children:"class Box<T>: T stands for a type. Box<String> fills it in, and the compiler checks every use."})]},{label:"Generic Methods",kicker:"<T> BEFORE THE RETURN TYPE",title:"One method for every type, with a condition",blocks:[e.jsxs(a,{children:["A single method can be generic too. Put ",e.jsx("code",{children:"<T>"})," before its return type. You don't say the type when you call it; Java works it out from the argument."]}),e.jsx("div",{style:d,children:`static <T> void printAll(T[] items) { ... }

printAll(new String[] {"pen", "ink"});    // T is String
printAll(new Integer[] {4, 9, 2});        // T is Integer`}),e.jsxs(a,{children:["Sometimes not every type will do. To find the largest item, the items must be comparable. A ",e.jsx("strong",{children:"bounded type"})," says so:"]}),e.jsx(k,{}),e.jsxs(u,{color:n.teal,icon:"❔",children:["When you don't care about the type, write a ",e.jsx("code",{children:"?"}),". ",e.jsx("code",{children:"ArrayList<?>"})," is a list of something; ",e.jsx("code",{children:"ArrayList<? extends Number>"})," is a list of Integers, or Doubles, or any other Number."]}),e.jsx(c,{children:"<T> = any class. <T extends Comparable<T>> = any class whose objects can be compared."})]},{label:"Code It",kicker:"HANDS ON",title:"One class, any type",blocks:[e.jsx(a,{children:"A pair, a list that let in the wrong thing, a box to open up, and a method that finds the largest of anything."}),p.pair,p.fixRaw,p.boxAny,p.largest,e.jsx(c,{children:"If you are about to copy a class only to change a type in it, make it generic instead."})]}],B=[{q:"What is the main benefit of generics?",options:["Programs use less memory","Type mistakes are caught by the compiler","Loops run faster","Classes can have two parents"],served:!0},{q:"Which line compiles?",options:["Box<int> b = new Box<>();","Box b<String> = new Box();","<String>Box b = new Box<>();","Box<Integer> b = new Box<>();"],served:!0},{q:"Where does <T> stand in a generic method?",options:["Before the return type","After the method's name","Inside the ( )","After the {"],served:!0},{q:"What does <T extends Comparable<T>> demand?",options:["T is a number","T has a subclass","T's objects can be compared with compareTo","T is Serializable"],served:!0}];function F(t){return e.jsx(T,{...t,unitId:"Unit12_6",crumb:"MODULE 12 › LESSON 12.6",title:"One Class, Any Type: Generics",sections:A,quiz:B,next:{title:"Lesson 12.7 — Capstone: The Register That Remembers",text:"Files, cloning, reflection, serialization and generics in one program: a class register that is still there tomorrow."}})}export{v as EXERCISES,F as default};
