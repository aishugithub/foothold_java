import{j as e,r as u}from"./index-bKGtgwdj.js";import{L as f,P as l,K as h,N as g,b as y}from"./Lesson-BnauvtxQ.js";import{T as t,C as N,M as A,t as j}from"./CodeExercise-Cgpj2cX0.js";import"./programs-BSGSBUqq.js";import"./grade-CIlBGfYX.js";const T=(n,r=t.navy)=>({padding:"7px 13px",borderRadius:999,cursor:"pointer",fontFamily:"inherit",fontSize:13.5,border:`1.5px solid ${n?r:t.border}`,background:n?r:t.card,color:n?"#fff":t.slate}),I={fontFamily:N,fontVariantLigatures:"none",fontSize:13,background:t.codeBg,border:`1px solid ${t.border}`,borderRadius:10,padding:"8px 12px",margin:"8px 0",lineHeight:1.6,overflowX:"auto",whiteSpace:"pre"},w=n=>({background:t.termBg,color:n?t.termErr:t.termText,fontFamily:N,fontSize:13,borderRadius:8,padding:"8px 12px",whiteSpace:"pre-wrap"}),o={NEW:{col:t.muted,java:"NEW",d:"The Thread object exists; start() not called yet."},READY:{col:t.blue,java:"RUNNABLE",d:"Started and waiting for the scheduler to give it the CPU."},RUNNING:{col:t.green,java:"RUNNABLE",d:"Running its run() method on the CPU right now."},BLOCKED:{col:t.red,java:"BLOCKED",d:"Wants a lock (a synchronized method) that another thread holds."},WAITING:{col:t.orange,java:"WAITING",d:"Waiting with no time limit: for another thread to end (join), or for notify()."},TIMED:{col:t.yellow,java:"TIMED_WAITING",d:"Waiting for a set time: sleep(ms) or join(ms)."},TERMINATED:{col:t.navy,java:"TERMINATED",d:"run() has returned (or thrown). The thread is dead and cannot be started again."}},b=[{from:"NEW",to:"READY",e:"t.start()"},{from:"READY",to:"RUNNING",e:"scheduler picks it"},{from:"RUNNING",to:"READY",e:"time slice ends / Thread.yield()"},{from:"RUNNING",to:"TIMED",e:"Thread.sleep(500)"},{from:"TIMED",to:"READY",e:"500 ms are up"},{from:"RUNNING",to:"WAITING",e:"other.join()"},{from:"WAITING",to:"READY",e:"the other thread ends"},{from:"RUNNING",to:"BLOCKED",e:"calls a synchronized method someone else is in"},{from:"BLOCKED",to:"READY",e:"the lock is free"},{from:"RUNNING",to:"TERMINATED",e:"run() returns"}],S=[["NEW","READY","RUNNING","TERMINATED"],["","BLOCKED","WAITING","TIMED"]];function v(){const[n,r]=u.useState("NEW"),[s,a]=u.useState(["NEW"]),d=i=>{r(i.to),a(c=>[...c,i.to].slice(-9))},x=()=>{r("NEW"),a(["NEW"])};return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(4, minmax(0, 1fr))",gap:8},children:S.flat().map((i,c)=>i?e.jsxs("div",{style:{border:`2px solid ${o[i].col}`,borderRadius:10,padding:"8px 6px",textAlign:"center",background:n===i?j(o[i].col,"30"):t.card,transform:n===i?"scale(1.04)":"none",transition:"all .25s"},children:[e.jsxs("div",{style:{fontWeight:700,fontSize:13.5,color:o[i].col},children:[n===i?"🧵 ":"",i==="TIMED"?"TIMED WAITING":i]}),e.jsxs("div",{style:{fontFamily:A,fontSize:9.5,color:t.muted},children:["getState(): ",o[i].java]})]},i):e.jsx("div",{},c))}),e.jsxs("div",{style:{fontSize:14,color:t.slate,margin:"10px 0 6px"},children:[e.jsxs("strong",{children:[n,":"]})," ",o[n].d]}),e.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:[b.filter(i=>i.from===n).map(i=>e.jsxs("button",{onClick:()=>d(i),style:T(!1,o[i.to].col),children:[i.e," ▶"]},i.e)),n==="TERMINATED"&&e.jsx("button",{onClick:()=>a(i=>[...i,"start() again: IllegalThreadStateException"]),style:T(!1,t.red),children:"t.start() again ▶"}),e.jsx("button",{onClick:x,style:y(t.card,t.navy),children:"↺ new thread"})]}),e.jsx("div",{style:{...w(!1),marginTop:8},children:s.join("  ▶  ")})]})}const m=[{k:"sleep",code:"Thread.sleep(500);",state:"TIMED_WAITING",wake:"The clock: after 500 ms it is ready again, whatever other threads do.",life:"The milk boils: you wait exactly 5 minutes."},{k:"join",code:"other.join();",state:"WAITING",wake:"The other thread finishing its run().",life:"You wait at the gate until your friend comes out, however long it takes."},{k:"lock",code:"account.deposit(100);   // synchronized, someone else inside",state:"BLOCKED",wake:"The thread inside leaving the synchronized method.",life:"One ATM cabin, someone inside: you wait at the door (Lesson 11.4)."}];function R(){const[n,r]=u.useState(0),s=m[n];return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsx("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:m.map((a,d)=>e.jsx("button",{onClick:()=>r(d),style:T(n===d,t.orange),children:a.k},a.k))}),e.jsx("div",{style:I,children:s.code}),e.jsxs("div",{style:{fontSize:14,color:t.slate},children:["State: ",e.jsx("code",{children:s.state}),". Woken by: ",s.wake,e.jsx("br",{}),"🌍 ",s.life]})]})}const E=`class Nap implements Runnable {
    public void run() {
        try {
            Thread.sleep(200);
        } catch (InterruptedException e) {
            System.out.println("Woken early");
        }
    }
}

public class Main {
    public static void main(String[] args) throws InterruptedException {
        Thread t = new Thread(new Nap(), "Napper");
        System.out.println("Made: " + t.getState());
        t.start();
        System.out.println("Started, alive: " + t.isAlive());
        t.join();
        System.out.println("After join: " + t.getState());
        System.out.println("Alive now: " + t.isAlive());
    }
}`,W={nap:{id:"nap",kind:"type",title:"Ask a thread where it is",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," follow a thread that naps for 0.2 seconds through its life: print its state when it is just made, whether it is alive once started, its state after main has waited for it, and whether it is still alive."]}),show:E,typeLines:[4,14,15,18],solution:E,tests:[{expect:`Made: NEW
Started, alive: true
After join: TERMINATED
Alive now: false`}],requires:[{re:/getState\s*\(\s*\)/,msg:"Print the state with t.getState()."}],hints:["Thread.sleep(200);  inside the try.",'Line 14 prints the state: System.out.println("Made: " + t.getState());','t.start();  and line 18: System.out.println("After join: " + t.getState());']},fixTwice:{id:"fixTwice",kind:"fix",title:"Bug: the bell won't ring twice",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," the bell must ring twice and then print ",e.jsx("code",{children:"Two rings done"}),". The second ",e.jsx("code",{children:"start()"})," stops the program with IllegalThreadStateException: a TERMINATED thread can never be started again. Ring the second time with a new Bell object."]}),starter:`class Bell extends Thread {
    public void run() {
        System.out.println("Ring");
    }
}

public class Main {
    public static void main(String[] args) throws InterruptedException {
        Bell b = new Bell();
        b.start();
        b.join();
        b.start();
        b.join();
        System.out.println("Two rings done");
    }
}`,tests:[{expect:`Ring
Ring
Two rings done`},{hidden:!0,change:[['"Ring"','"Ding"']]}],hintCount:2,served:!0},tracePrio:{id:"tracePrio",kind:"predict",title:"Predict: name, priority, state",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," a thread named W is made, its priority raised to the highest, started and joined. Every thread starts with the normal priority 5; ",e.jsx("code",{children:"Thread.MAX_PRIORITY"})," is 10. What are the three lines?"]}),code:`class Job implements Runnable {
    public void run() {
        System.out.println("working");
    }
}

public class Main {
    public static void main(String[] args) throws InterruptedException {
        Thread t = new Thread(new Job(), "W");
        System.out.println(t.getName() + " " + t.getPriority() + " " + t.getState());
        t.setPriority(Thread.MAX_PRIORITY);
        t.start();
        t.join();
        System.out.println(t.getPriority() + " " + t.getState() + " " + t.isAlive());
    }
}`,hintCount:2,served:!0}},p=W,D=[{label:"The Need",kicker:"WHERE IS MY THREAD?",title:"Started is not the same as running",blocks:[e.jsxs(l,{children:["You called ",e.jsx("code",{children:"start()"}),". Is the thread running now? Maybe, maybe not: there are more threads than CPU cores, so the ",e.jsx("strong",{children:"scheduler"})," lets them take turns. Between birth and death a thread moves through a few states. Drive one through its life:"]}),e.jsx(v,{}),e.jsx(h,{children:`NEW → (start) → RUNNABLE ⇄ BLOCKED / WAITING / TIMED_WAITING → TERMINATED. Java's RUNNABLE covers both "ready" and "running": only the scheduler knows which.`})]},{label:"Waiting",kicker:"THREE WAYS TO WAIT",title:"sleep, join and a lock",blocks:[e.jsx(l,{children:"A thread that is not running is waiting for something. What it waits for decides its state, and who wakes it:"}),e.jsx(R,{}),e.jsxs(g,{color:t.blue,icon:"🎚️",children:["Priority (1 to 10, normal 5) is only a ",e.jsx("em",{children:"hint"})," to the scheduler: ",e.jsx("code",{children:"setPriority(Thread.MAX_PRIORITY)"})," does not promise the thread goes first. Never build a program on priorities; use join() and locks."]}),e.jsx(h,{children:"sleep → TIMED_WAITING (the clock wakes it). join → WAITING (the other thread's end wakes it). A busy lock → BLOCKED (the lock's release wakes it)."})]},{label:"getState()",kicker:"ASK IT",title:"getState() and isAlive()",blocks:[e.jsxs(l,{children:["A thread can tell you where it is: ",e.jsx("code",{children:"t.getState()"})," returns a ",e.jsx("code",{children:"Thread.State"})," (NEW, RUNNABLE, BLOCKED, WAITING, TIMED_WAITING, TERMINATED), and ",e.jsx("code",{children:"t.isAlive()"})," is true from start() until run() ends."]}),e.jsx("div",{style:I,children:`Thread t = new Thread(job);
t.getState();   // NEW            isAlive(): false
t.start();
t.isAlive();    // true
t.join();
t.getState();   // TERMINATED     isAlive(): false`}),e.jsx(g,{color:t.red,icon:"⚠️",children:"A state is a snapshot: by the time you print it, the thread may have moved on. That's why the program below prints the state only when it is sure: before start(), and after join()."}),e.jsx(h,{children:"NEW and TERMINATED are the two states you can be certain of. A TERMINATED thread is finished for good: start() again throws IllegalThreadStateException."})]},{label:"Code It",kicker:"HANDS ON",title:"Follow a thread's life",blocks:[e.jsx(l,{children:"Ask a thread its state, ring a bell twice without restarting a dead thread, and predict a priority."}),p.nap,p.fixTwice,p.tracePrio,e.jsx(h,{children:"The exam diagram of the life cycle is the machine in the first tab: draw the boxes, label every arrow with the call that causes it."})]}],k=[{q:"State of a thread just after new Thread(job)?",options:["RUNNABLE","NEW","WAITING","TERMINATED"],served:!0},{q:"A thread calls Thread.sleep(1000). Its state is…",options:["BLOCKED","WAITING","TIMED_WAITING","TERMINATED"],served:!0},{q:"A thread wants a synchronized method another thread is inside. Its state is…",options:["BLOCKED","WAITING","NEW","RUNNABLE"],served:!0},{q:"What happens on start() of a TERMINATED thread?",options:["It runs again","Nothing","IllegalThreadStateException","It becomes NEW"],served:!0}];function O(n){return e.jsx(f,{...n,unitId:"Unit11_3",crumb:"MODULE 11 › LESSON 11.3",title:"A Thread's Life Cycle",sections:D,quiz:k,next:{title:"Lesson 11.4 — The Race: synchronized",text:"Two threads, one counter, 2000 additions, and the answer is 1497. Find the lost updates, then lock them out."}})}export{W as EXERCISES,O as default};
