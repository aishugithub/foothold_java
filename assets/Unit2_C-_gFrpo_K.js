import{j as e}from"./index-bKGtgwdj.js";import{P as i,N as m,L as f}from"./Lesson-BnauvtxQ.js";import{T as g}from"./CodeExercise-Cgpj2cX0.js";import"./programs-BSGSBUqq.js";import"./grade-CIlBGfYX.js";function k({unitId:n,module:a,title:r,spark:s,flame:o,forge:l,temper:c,quiz:d,next:u,...p}){const h=[{label:"✨ Spark",kicker:"STAGE 1 · TRACE IT",title:"Read it the way Java does",blocks:[e.jsxs(i,{children:["No new content here: this is where ",a," has to work without a lesson beside you. Every stage is typed. Stages unlock one by one; hints still appear when you're stuck, and a worked answer only after several tries."]}),e.jsx(m,{color:g.orange,icon:"🔥",children:"Spark: don't run anything — trace each program in your head (or on paper) and type exactly what it prints, line by line."}),...s]},{label:"🔥 Flame",kicker:"STAGE 2 · BUG HUNT",title:"Find what's wrong",blocks:[e.jsx(i,{children:"These programs run — or almost. Each one hides at least one bug. Run it, compare with what it should do, and fix it. Hidden tests try other inputs."}),...o]},{label:"⚒️ Forge",kicker:"STAGE 3 · FINISH IT",title:"Finish the program",blocks:l},{label:"🗡️ Temper",kicker:"STAGE 4 · WRITE IT",title:"Write it yourself",blocks:[e.jsx(i,{children:"A blank editor and a real problem. Read the whole task first, plan the steps, then build it a piece at a time — run often."}),...c]}];return e.jsx(f,{...p,unitId:n,crumb:`THE CRUCIBLE › ${a.toUpperCase()}`,title:r,sections:h,quiz:d,lockAhead:!0,next:u||{title:"Crucible cleared!",text:"One more toward your course certificate (all ten Crucibles + the Finish Line feedback)."}})}const v={spark1:{id:"spark1",kind:"predict",title:"Spark 1 · Text or number?",task:e.jsx(e.Fragment,{children:"Type exactly what this prints."}),code:`public class Main {
    public static void main(String[] args) {
        System.out.println("javac");
        System.out.println("->");
        System.out.println(3 * 7);
    }
}`,hintCount:2,served:!0},spark2:{id:"spark2",kind:"predict",title:"Spark 2 · Quotes change everything",task:e.jsx(e.Fragment,{children:"Two lines look almost the same. Type exactly what Java prints."}),code:`public class Main {
    public static void main(String[] args) {
        System.out.println("10 + 5");
        System.out.println(10 + 5);
        System.out.println(100 / 4 - 5);
    }
}`,hintCount:2,served:!0},flame1:{id:"flame1",kind:"fix",title:"Flame 1 · Three compile errors",task:e.jsxs(e.Fragment,{children:["javac finds three problems here (fix one, run, read the next). It should print ",e.jsx("code",{children:"Bug hunt complete"}),"."]}),starter:`Public class Main {
    public static void main(String[] args) {
        System.out.printn("Bug hunt complete")
    }
}`,tests:[{expect:"Bug hunt complete"}],hintCount:3,served:!0},flame2:{id:"flame2",kind:"fix",title:"Flame 2 · Compiles fine, still broken",task:e.jsxs(e.Fragment,{children:["60 students are split into groups of ",e.jsx("strong",{children:"6"}),". It should print ",e.jsx("code",{children:"Students: 60"}),", ",e.jsx("code",{children:"Groups of 6:"}),", then the number of groups — calculated by Java."]}),starter:`public class Main {
    public static void main(String[] args) {
        System.out.println("Students: 60");
        System.out.println("Groups of 6:");
        System.out.println(60 / 0);
    }
}`,tests:[{expect:`Students: 60
Groups of 6:
10`},{hidden:!0,change:[["60 /","120 /"]]}],hintCount:2,served:!0},forge1:{id:"forge1",kind:"complete",title:"Forge 1 · The missing line",task:e.jsxs(e.Fragment,{children:["One line is missing — the one the JVM looks for first. Put it back so the program prints ",e.jsx("code",{children:"Loaded, verified, run!"}),"."]}),starter:`public class Main {
    // the JVM can't find where to start…

        System.out.println("Loaded, verified, run!");
    }
}`,tests:[{expect:"Loaded, verified, run!"}],hintCount:2,served:!0},forge2:{id:"forge2",kind:"complete",title:"Forge 2 · Draw the pipeline",task:e.jsxs(e.Fragment,{children:["Finish the drawing of Module 2. The output must be exactly these 7 lines (the arrow lines start with ",e.jsx("code",{children:"|"})," and one space):",e.jsx("pre",{style:{margin:"8px 0 0",fontSize:13},children:`Main.java
| javac
Main.class
| class loader + verifier
JVM
| JIT
machine code`})]}),starter:`public class Main {
    public static void main(String[] args) {
        System.out.println("Main.java");
        System.out.println("| javac");
        // finish the pipeline
    }
}`,tests:[{expect:`Main.java
| javac
Main.class
| class loader + verifier
JVM
| JIT
machine code`}],hintCount:2,served:!0},temper:{id:"temper",kind:"write",title:"Temper · A boarding pass for your bytecode",task:e.jsxs(e.Fragment,{children:["From a blank editor, write a program that prints exactly:",e.jsx("pre",{style:{margin:"8px 0",fontSize:13},children:`BOARDING PASS
FROM: Main.java
VIA: javac
TO: any JVM
Seconds in a day:
86400`}),"The last number must be calculated by Java from ",e.jsx("code",{children:"24 * 60 * 60"}),", not typed."]}),starter:"",tests:[{expect:`BOARDING PASS
FROM: Main.java
VIA: javac
TO: any JVM
Seconds in a day:
86400`},{hidden:!0,change:[["24 * 60 * 60","24 * 60 * 30"]]}],hintCount:3,served:!0}},t=v,y=[{q:"Which statement about Java in 1995 vs C is true?",options:["Java compiled to x86 machine code like C","Java compiled to bytecode that any JVM could run","Java had no compiler","C ran on any machine unchanged"],served:!0},{q:"java Main.class fails with 'Could not find or load main class Main.class'. Fix?",options:["Recompile","Run java Main","Rename the file","Reinstall the JDK"],served:!0},{q:"Which JVM component would reject a hacked .class file?",options:["JIT","Garbage collector","Bytecode verifier","javadoc"],served:!0},{q:"A friend only wants to run your .jar, not write code. They need…",options:["The full JDK with javac","A Java runtime (JVM + libraries)","A C compiler","The source .java files"],served:!0}];function w(n){return e.jsx(k,{...n,unitId:"Unit2_C",module:"Modules 1–2",title:"The Crucible — How Java Runs",spark:[t.spark1,t.spark2],flame:[t.flame1,t.flame2],forge:[t.forge1,t.forge2],temper:[t.temper],quiz:y,next:{title:"Crucible cleared!",text:"Modules 1 and 2 are forged in. Next: Module 3 — Thinking in Objects."}})}export{v as EXERCISES,w as default};
