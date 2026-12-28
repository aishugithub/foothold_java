import{j as e,r as d}from"./index-bKGtgwdj.js";import{L,P as k,N as S,K as p,b}from"./Lesson-BnauvtxQ.js";import{T as n,C as g,t as v}from"./CodeExercise-Cgpj2cX0.js";import"./programs-BSGSBUqq.js";import"./grade-CIlBGfYX.js";const c=(t,a=n.navy)=>({padding:"7px 13px",borderRadius:999,cursor:"pointer",fontFamily:"inherit",fontSize:13.5,border:`1.5px solid ${t?a:n.border}`,background:t?a:n.card,color:t?"#fff":n.slate}),f={fontFamily:g,fontVariantLigatures:"none",fontSize:13,background:n.codeBg,border:`1px solid ${n.border}`,borderRadius:10,padding:"8px 12px",margin:"8px 0",lineHeight:1.6,overflowX:"auto",whiteSpace:"pre"},C=t=>({background:n.termBg,color:t?n.termErr:n.termText,fontFamily:g,fontSize:13,borderRadius:8,padding:"8px 12px",whiteSpace:"pre-wrap"}),A=[{asha:["pen"],ravi:[],say:"Asha picks up the pen (locks pen)."},{asha:["pen"],ravi:["book"],say:"Ravi picks up the book (locks book)."},{asha:["pen"],ravi:["book"],wantA:"book",say:"Asha wants the book: Ravi has it. Asha waits (BLOCKED)."},{asha:["pen"],ravi:["book"],wantA:"book",wantR:"pen",say:"Ravi wants the pen: Asha has it. Ravi waits (BLOCKED). Each waits for the other, for ever: DEADLOCK."}],T=[{asha:["pen"],ravi:[],say:"Asha picks up the pen first."},{asha:["pen"],ravi:[],wantR:"pen",say:"Ravi also starts with the pen: Asha has it, so Ravi waits, holding nothing."},{asha:["pen","book"],ravi:[],wantR:"pen",say:"Asha takes the book too and does her homework."},{asha:[],ravi:["pen","book"],say:"Asha puts both down. Ravi gets the pen, then the book. Nobody is stuck."}];function E(){const[t,a]=d.useState(!1),[o,r]=d.useState(0),i=t?T:A,s=i[o-1]||{asha:[],ravi:[]},l=o>=i.length,m=({who:j,has:x,want:h,col:u})=>e.jsxs("div",{style:{flex:"1 1 180px",border:`2px solid ${h?n.red:u}`,borderRadius:12,padding:10,background:v(h?n.red:u,"0A")},children:[e.jsx("div",{style:{fontWeight:700,color:u},children:j}),e.jsxs("div",{style:{fontSize:13.5},children:["holds: ",x.length?x.map(R=>R==="pen"?"🖊️ pen":"📕 book").join(", "):"nothing"]}),h&&e.jsxs("div",{style:{fontSize:13.5,color:n.red},children:["waiting for the ",h," ⏳"]})]});return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:[e.jsx("button",{onClick:()=>{a(!1),r(0)},style:c(!t,n.red),children:"Asha: pen then book · Ravi: book then pen"}),e.jsx("button",{onClick:()=>{a(!0),r(0)},style:c(t,n.green),children:"both: pen then book"})]}),e.jsxs("div",{style:{display:"flex",gap:10,flexWrap:"wrap",marginTop:10},children:[e.jsx(m,{who:"Asha (thread 1)",has:s.asha,want:s.wantA,col:n.blue}),e.jsx(m,{who:"Ravi (thread 2)",has:s.ravi,want:s.wantR,col:n.purple})]}),e.jsx("div",{style:{fontSize:14,color:l&&!t?n.red:n.slate,margin:"8px 0"},children:o?`Step ${o}: ${s.say}`:"Each needs the pen AND the book to do the homework. Press Next."}),e.jsxs("div",{style:{display:"flex",gap:8},children:[e.jsx("button",{onClick:()=>r(0),style:b(n.card,n.navy),children:"↺"}),e.jsx("button",{disabled:l,onClick:()=>r(o+1),style:b(l?n.muted:n.navy,"#fff",l),children:"Next ▶"})]})]})}function I(){const[t,a]=d.useState(0),[o,r]=d.useState([]),i=s=>r(l=>[...l,s].slice(-6));return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:[e.jsx("button",{onClick:()=>{a(t+1),i(`lock()      hold count ${t+1}`)},style:c(!1,n.green),children:"lock.lock()"}),e.jsx("button",{onClick:()=>{t?(a(t-1),i(`unlock()    hold count ${t-1}`)):i("unlock()    IllegalMonitorStateException: you don't hold it")},style:c(!1,n.orange),children:"lock.unlock()"}),e.jsx("button",{onClick:()=>i(`isLocked(): ${t>0}`),style:c(!1,n.blue),children:"lock.isLocked()"})]}),e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10,marginTop:10},children:[e.jsx("div",{style:{fontSize:34},children:t?"🔒":"🔓"}),e.jsx("div",{style:{fontSize:14,color:n.slate},children:t?`Held by main, ${t} time${t>1?"s":""}. Other threads must wait until every lock() has its unlock().`:"Free: the next thread that calls lock() gets it."})]}),e.jsx("div",{style:{...C(!1),marginTop:8,minHeight:22},children:o.join(`
`)||" "})]})}const z=[["Written as","a keyword: synchronized","an object: new ReentrantLock()"],["Lock and unlock","automatic, at { and }","you call lock() and unlock()"],["Forgetting to unlock","impossible","the lock stays held: always unlock() in finally"],["Try without waiting","no: a thread waits as long as it takes","tryLock(): true or false at once"],["Wait at most some time","no","tryLock(1, TimeUnit.SECONDS)"],["Fair (first come, first served)","no","new ReentrantLock(true)"],["Reentrant (same thread again)","yes","yes: getHoldCount() counts"]];function D(){const[t,a]=d.useState(null);return e.jsxs("table",{style:{width:"100%",borderCollapse:"collapse",fontSize:13.5,margin:"6px 0 10px"},children:[e.jsx("thead",{children:e.jsx("tr",{children:["","synchronized","ReentrantLock"].map(o=>e.jsx("th",{style:{textAlign:"left",padding:"6px 8px",border:`1px solid ${n.border}`,background:n.deep},children:o},o))})}),e.jsx("tbody",{children:z.map((o,r)=>e.jsx("tr",{onClick:()=>a(r),style:{cursor:"pointer",background:t===r?v(n.amber,"20"):n.card},children:o.map((i,s)=>e.jsx("td",{style:{padding:"6px 8px",border:`1px solid ${n.border}`,fontWeight:s?400:700},children:i},s))},o[0]))})]})}const w=`import java.util.concurrent.locks.ReentrantLock;

class Counter {
    private int count = 0;
    private final ReentrantLock lock = new ReentrantLock();

    void increment() {
        lock.lock();
        try {
            int temp = count;
            Thread.yield();
            count = temp + 1;
        } finally {
            lock.unlock();
        }
    }

    int get() {
        return count;
    }
}

class Adder implements Runnable {
    Counter c;

    Adder(Counter c) {
        this.c = c;
    }

    public void run() {
        for (int i = 0; i < 1000; i++) {
            c.increment();
        }
    }
}

public class Main {
    public static void main(String[] args) throws InterruptedException {
        Counter c = new Counter();
        Thread a = new Thread(new Adder(c));
        Thread b = new Thread(new Adder(c));
        a.start();
        b.start();
        a.join();
        b.join();
        System.out.println("Count: " + c.get());
    }
}`,O={locked:{id:"locked",kind:"type",title:"A counter with a ReentrantLock",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," two threads each add 1 a thousand times to one counter; protect the read and the write with a ReentrantLock (unlocked in finally, whatever happens) so the count is exactly 2000."]}),show:w,typeLines:[5,8,14,37,46],solution:w,tests:[{expect:"Count: 2000"}],requires:[{re:/lock\s*\.\s*lock\s*\(\s*\)/,msg:"Take the lock: lock.lock();"},{re:/finally\s*\{\s*lock\s*\.\s*unlock\s*\(\s*\)/,msg:"Give it back in finally: finally { lock.unlock(); }"}],forbids:[{re:/synchronized/,msg:"Use the ReentrantLock here, not synchronized."}],hints:["private final ReentrantLock lock = new ReentrantLock();","lock.lock();  then, in finally,  lock.unlock();",'Line 37 is the class line: public class Main {  and line 46 prints: System.out.println("Count: " + c.get());']},fixDeadlock:{id:"fixDeadlock",kind:"fix",title:"Bug: the homework never gets done",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," Asha and Ravi each need the pen and the book; the program must end with ",e.jsx("code",{children:"Homework done"}),". Run it: it hangs until it is stopped for running too long. Asha locks pen then book, Ravi book then pen: a deadlock. Change one line so both lock in the same order."]}),starter:`class Item {
    String name;

    Item(String name) {
        this.name = name;
    }
}

class Friend implements Runnable {
    String name;
    Item first;
    Item second;

    Friend(String name, Item first, Item second) {
        this.name = name;
        this.first = first;
        this.second = second;
    }

    public void run() {
        synchronized (first) {
            System.out.println(name + " picks up the " + first.name);
            try {
                Thread.sleep(50);
            } catch (InterruptedException e) {
                System.out.println("Interrupted");
            }
            synchronized (second) {
                System.out.println(name + " has both and does the homework");
            }
        }
    }
}

public class Main {
    public static void main(String[] args) throws InterruptedException {
        Item pen = new Item("pen");
        Item book = new Item("book");
        Thread asha = new Thread(new Friend("Asha", pen, book));
        Thread ravi = new Thread(new Friend("Ravi", book, pen));
        asha.start();
        ravi.start();
        asha.join();
        ravi.join();
        System.out.println("Homework done");
    }
}`,expectNote:{sample:`Asha picks up the pen
Asha has both and does the homework
Ravi picks up the pen
Ravi has both and does the homework
Homework done`,note:"Ravi may go first. Each friend's two lines stay in order, and Homework done is last."},tests:[{label:"No deadlock"},{hidden:!0,change:[['"pen"','"pencil"'],["ravi.start();","asha.join(); ravi.start();"]]}],hintCount:2,served:!0},traceTry:{id:"traceTry",kind:"predict",title:"Predict: hold counts and tryLock()",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," main locks the printer twice (a ReentrantLock lets the same thread do that), then a visitor thread tries the printer with ",e.jsx("code",{children:"tryLock()"}),", which never waits. main unlocks once, prints the count, unlocks again, and a second visitor tries. What are the four lines?"]}),code:`import java.util.concurrent.locks.ReentrantLock;

class Visitor implements Runnable {
    public void run() {
        if (Main.printer.tryLock()) {
            System.out.println("Visitor: printing");
            Main.printer.unlock();
        } else {
            System.out.println("Visitor: printer busy, will come back");
        }
    }
}

public class Main {
    static ReentrantLock printer = new ReentrantLock();

    public static void main(String[] args) throws InterruptedException {
        printer.lock();
        printer.lock();
        System.out.println("Hold count: " + printer.getHoldCount());
        Thread v1 = new Thread(new Visitor());
        v1.start();
        v1.join();
        printer.unlock();
        System.out.println("Hold count: " + printer.getHoldCount());
        printer.unlock();
        Thread v2 = new Thread(new Visitor());
        v2.start();
        v2.join();
    }
}`,hintCount:2,served:!0}},y=O,H=[{label:"Deadlock",kicker:"STUCK FOR EVER",title:"Two friends, one pen, one book",blocks:[e.jsxs(k,{children:["Locks stop races, but two threads that each hold one lock and wait for the other's are stuck for good. That is a ",e.jsx("strong",{children:"deadlock"}),". Step through it, then try the fix:"]}),e.jsx(E,{}),e.jsxs(S,{color:n.red,icon:"🔗",children:["A deadlock needs four things at once: locks only one thread can hold; a thread ",e.jsx("em",{children:"holds"})," one lock while it ",e.jsx("em",{children:"waits"})," for another; nobody can take a lock away; and a ",e.jsx("em",{children:"circle"})," of waiting (Asha waits for Ravi, Ravi for Asha). Break any one and it cannot happen. The easiest to break: the circle, by always taking locks in the same order."]}),e.jsx(p,{children:"Deadlock = a circle of threads each holding a lock the next one wants. Cure: every thread takes the locks in one agreed order (or uses tryLock and gives up)."})]},{label:"ReentrantLock",kicker:"A LOCK YOU HOLD IN YOUR HAND",title:"lock(), unlock(), and why finally",blocks:[e.jsxs(k,{children:[e.jsx("code",{children:"java.util.concurrent.locks.ReentrantLock"})," is a lock as an object. You call ",e.jsx("code",{children:"lock()"})," before the critical section and ",e.jsx("code",{children:"unlock()"}),' after. "Reentrant": the thread that holds it can lock it again, and must unlock as many times. Click:']}),e.jsx(I,{}),e.jsx("div",{style:f,children:`lock.lock();
try {
    // critical section
} finally {
    lock.unlock();      // runs even if the try throws (Lesson 10.4)
}`}),e.jsx(p,{children:"Always pair lock() with unlock() in a finally block. A lock that is never unlocked blocks every other thread for ever."})]},{label:"vs synchronized",kicker:"WHICH ONE?",title:"synchronized or ReentrantLock",blocks:[e.jsx(k,{children:"Both give one-thread-at-a-time. ReentrantLock adds choices synchronized doesn't have. Click a row to mark it as you read:"}),e.jsx(D,{}),e.jsx("div",{style:f,children:`if (lock.tryLock()) {          // got it? never waits
    try { print(); } finally { lock.unlock(); }
} else {
    System.out.println("Printer busy, will come back");
}`}),e.jsx(p,{children:"Use synchronized for simple cases (it can't be forgotten). Use ReentrantLock when you need tryLock(), a time limit or fairness, and unlock it in finally."})]},{label:"Code It",kicker:"HANDS ON",title:"Locks you control",blocks:[e.jsx(k,{children:"Type a counter guarded by a ReentrantLock, break a deadlock by ordering the locks, and predict what tryLock() says."}),y.locked,y.fixDeadlock,y.traceTry,e.jsx(p,{children:"The syllabus pairs these two: synchronized and ReentrantLock do the same job; know how each is written and when to choose which."})]}],N=[{q:"What is a deadlock?",options:["A thread that has ended","Threads each holding a lock and waiting for one another for ever","A race on a counter","A thread with priority 1"],served:!0},{q:"The simplest way to prevent a deadlock between two locks?",options:["Raise the priorities","Every thread takes the locks in the same order","Use more threads","Call run() instead of start()"],served:!0},{q:"Where should lock.unlock() go?",options:["At the end of the method","In a finally block","Before lock()","In main"],served:!0},{q:"lock.tryLock() when another thread holds the lock…",options:["Waits until it is free","Returns false at once","Throws an exception","Takes the lock away"],served:!0}];function q(t){return e.jsx(L,{...t,unitId:"Unit11_5",crumb:"MODULE 11 › LESSON 11.5",title:"Deadlock and ReentrantLock",sections:H,quiz:N,next:{title:"Lesson 11.6 — Classes Inside Classes",text:"A Runnable that lives inside the class whose data it changes: static nested, inner and anonymous classes."}})}export{O as EXERCISES,q as default};
