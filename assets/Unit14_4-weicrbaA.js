import{j as e,r as h}from"./index-bKGtgwdj.js";import{L as q}from"./Lesson-BnauvtxQ.js";import{T as l,C as S}from"./CodeExercise-Cgpj2cX0.js";import{T as j,p,a as A,s as T}from"./lessonBits-BvfSCJfE.js";import{p as r,i as u,S as D,n as E,a as f,f as L,t as W}from"./traceBits-CJXftcqP.js";import"./programs-BSGSBUqq.js";import"./grade-CIlBGfYX.js";const g=[["Ravi",3],["Asha",1],["Kiran",5],["Meena",2]];function C(){const[s,c]=h.useState("queue"),[t,i]=h.useState(g),[n,k]=h.useState([]),m=s==="queue"?t:s==="stack"?[...t].reverse():[...t].sort((a,o)=>a[1]-o[1]),b=a=>{c(a),i(g),k([])},w=()=>{const a=m[0];i(t.filter(o=>o!==a)),k([...n,a[0]])},y={queue:["Queue: first in, first out","q.offer(x)   q.poll()","The ticket counter. Whoever came first is served first."],stack:["Stack: last in, first out","s.push(x)   s.pop()","A pile of plates. You take the one that was put down last."],pq:["PriorityQueue: smallest first","p.offer(x)   p.poll()","The emergency ward. The number is the urgency: 1 goes first, whenever they came."]};return e.jsxs("div",{style:{margin:"6px 0 12px"},children:[e.jsx("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:Object.entries(y).map(([a,o])=>e.jsx("button",{onClick:()=>b(a),style:p(s===a,l.blue),children:o[0]},a))}),e.jsx("div",{style:A,children:y[s][1]}),e.jsx(f,{label:"waiting, in the order they came",items:t.map(([a,o])=>s==="pq"?`${a} (${o})`:a),hot:m[0]?[t.indexOf(m[0])]:[]}),e.jsx(f,{label:"served",items:n,col:l.green}),e.jsx("div",{style:T,children:y[s][2]}),e.jsxs("div",{style:{display:"flex",gap:6,marginTop:8},children:[e.jsx("button",{disabled:!t.length,onClick:w,style:{...p(!!t.length,l.green),opacity:t.length?1:.5},children:"Next, please"}),e.jsx("button",{onClick:()=>b(s),style:p(!1),children:"Again"})]})]})}const x={")":"(","]":"[","}":"{"};function Q(){const[s,c]=h.useState("{a[2]+(3*b)}"),t=[];let i=null;for(const n of s)if("([{".includes(n))t.push(n);else if(x[n])if(t[t.length-1]===x[n])t.pop();else{i=n;break}return e.jsxs("div",{style:{margin:"6px 0 12px"},children:[e.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap",alignItems:"center"},children:[e.jsx("input",{"aria-label":"Text with brackets",value:s,maxLength:40,onChange:n=>c(n.target.value),style:{...L,width:220}}),["(a+b","(a+b]","([)]","{[()]}"].map(n=>e.jsx("button",{onClick:()=>c(n),style:{...p(s===n,l.blue),fontFamily:S},children:n},n))]}),e.jsx(f,{label:"the stack at the end (top on the left)",items:[...t].reverse()}),e.jsx("div",{style:W(!!i||!!t.length),children:i?`Not balanced: ${i} does not close ${t.length?"the bracket on top, "+t[t.length-1]:"anything"}`:t.length?"Not balanced: something is still open":"Balanced"})]})}const v=`import java.util.ArrayDeque;
import java.util.Queue;

public class Main {
    public static void main(String[] args) {
        Queue<String> line = new ArrayDeque<>();
        line.offer("Ravi");
        line.offer("Asha");
        line.offer("Kiran");
        System.out.println("Next: " + line.peek());
        System.out.println("Waiting: " + line.size());

        while (!line.isEmpty()) {
            String patient = line.poll();
            System.out.println("Doctor sees " + patient);
        }
        System.out.println("After that: " + line.poll());
    }
}`,R={clinic:{id:"clinic",kind:"type",title:"The doctor's queue",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," Ravi, Asha and Kiran wait for the doctor, in this order. Who is next, how many are waiting, and in which order does the doctor see them? What does the queue say when nobody is left?"]}),show:v,typeLines:[6,7,13,14,16],solution:v,tests:[{expect:`Next: Ravi
Waiting: 3
Doctor sees Ravi
Doctor sees Asha
Doctor sees Kiran
After that: null`}],requires:[{re:/line\s*\.\s*poll\s*\(\s*\)/,msg:"Take each patient out with line.poll()."}],hints:["Queue is the contract, ArrayDeque the worker: Queue<String> line = new ArrayDeque<>();",'line.offer("Ravi");  joins at the back.',"while (!line.isEmpty()) {  and  String patient = line.poll();"]},dequeTrace:{id:"dequeTrace",kind:"predict",title:"Predict: both ends, and the urgent one",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," a deque is used at both ends, then a PriorityQueue receives 30, 10 and 20. What are the four lines?"]}),code:`import java.util.ArrayDeque;
import java.util.Deque;
import java.util.PriorityQueue;
import java.util.Queue;

public class Main {
    public static void main(String[] args) {
        Deque<Integer> d = new ArrayDeque<>();
        d.push(1);
        d.push(2);
        d.addLast(3);
        System.out.println(d);
        System.out.println(d.pop() + " " + d.pollLast());
        System.out.println(d);

        Queue<Integer> p = new PriorityQueue<>();
        p.offer(30);
        p.offer(10);
        p.offer(20);
        System.out.println(p.poll() + " " + p.poll() + " " + p.size());
    }
}`,hintCount:3,served:!0},fixUndo:{id:"fixUndo",kind:"fix",title:"Bug: undo takes back the wrong thing",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," pressing Ctrl+Z twice must take back the ",e.jsx("strong",{children:"last"})," two actions: first ",e.jsx("code",{children:"delete a line"}),", then ",e.jsx("code",{children:"make it bold"}),". Only ",e.jsx("code",{children:"type Hello"})," stays. The program works like a queue and undoes the first action first. Make it work like a stack."]}),starter:`import java.util.ArrayDeque;
import java.util.Deque;

public class Main {
    public static void main(String[] args) {
        Deque<String> done = new ArrayDeque<>();
        done.addLast("type Hello");
        done.addLast("make it bold");
        done.addLast("delete a line");

        // Ctrl+Z, twice
        System.out.println("Undo: " + done.pollFirst());
        System.out.println("Undo: " + done.pollFirst());
        System.out.println("Still done: " + done);
    }
}`,tests:[{expect:`Undo: delete a line
Undo: make it bold
Still done: [type Hello]`},{hidden:!0,change:[['"type Hello"','"type Bye"'],['"delete a line"','"delete a page"']]}],hintCount:2,served:!0},brackets:{id:"brackets",kind:"make",title:"Make: are the brackets balanced?",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," does every ",e.jsx("code",{children:"("})," and ",e.jsx("code",{children:"["})," have its partner, in the right order? Every compiler asks this, and so do many interviewers. An opening bracket goes on the stack. A closing one must fit the bracket on top. When you run it, type ",e.jsx("code",{children:"(a[1]+b)"})," and it says Balanced; ",e.jsx("code",{children:"(a[1)]"})," is Not balanced."]}),starter:`import java.util.ArrayDeque;
import java.util.Deque;
import java.util.Scanner;

public class Main {
    static boolean balanced(String text) {
        Deque<Character> open = new ArrayDeque<>();
        for (char c : text.toCharArray()) {
            if (c == '(' || c == '[') {
                open.push(c);
            } else if (c == ')' || c == ']') {
                // take the last open bracket off: does it fit?
            }
        }
        return true;   // is that enough?
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Text: ");
        String text = sc.nextLine();
        System.out.println(balanced(text) ? "Balanced" : "Not balanced");
    }
}`,tests:[{inputs:["(a[1]+b)"],expect:`Text: (a[1]+b)
Balanced`},{inputs:["(a[1)]"]},{inputs:["((a)"],hidden:!0},{inputs:["a)"],hidden:!0}],hintCount:3,served:!0}},d=R,N=[{label:"Who Is Next?",kicker:"THREE RULES",title:"The counter, the plates and the emergency ward",blocks:[r("Four people arrive: Ravi, Asha, Kiran, Meena. Who goes first? That depends on the rule. Try all three:"),e.jsx(C,{}),r("You wrote a stack yourself in the lab, with an array and a `top`. Java has all three ready."),u("Queue: first in, first out. Stack: last in, first out. PriorityQueue: the smallest (most urgent) first.")]},{label:"Queue and Deque",kicker:"OFFER, PEEK, POLL",title:"A line with two ends",blocks:[r('`Queue` is an interface. `ArrayDeque` is the class you will usually use. A **deque** (say "deck") is a double-ended queue: you can add and take at both ends. So one class can be a queue **and** a stack.'),e.jsx(D,{code:`Deque<String> d = new ArrayDeque<>();
d.offer("A");
d.offer("B");
d.push("Z");
d.peek()
d.poll()
d.pollLast()`,steps:[{line:1,boxes:[{items:[],ends:["front","back"]}],say:"An empty deque."},{line:2,boxes:[{items:["A"],hot:[0],ends:["front","back"]}],say:"`offer` joins at the **back**, as in a queue."},{line:3,boxes:[{items:["A","B"],hot:[1],ends:["front","back"]}],say:"B stands behind A."},{line:4,boxes:[{items:["Z","A","B"],hot:[0],ends:["front","back"]}],say:"`push` puts it at the **front**, as on a stack."},{line:5,boxes:[{items:["Z","A","B"],hot:[0],ends:["front","back"]}],out:"Z",say:"`peek` only looks. Nothing leaves."},{line:6,boxes:[{items:["A","B"],ends:["front","back"]}],out:"Z",say:"`poll` takes out the one in front. `pop` does the same."},{line:7,boxes:[{items:["A"],ends:["front","back"]}],out:"B",say:"`pollLast` takes from the other end."}]}),e.jsx(j,{head:["If it is empty","What you get"],rows:[["poll(), peek()","null, politely"],["remove(), pop()","NoSuchElementException"]]}),u("As a queue: `offer` and `poll`. As a stack: `push` and `pop`. To look only: `peek`.")]},{label:"Balanced?",kicker:"A STACK AT WORK",title:"How a compiler checks your brackets",blocks:[r("Why does the compiler know at once that a bracket is missing? It uses a stack. Each opening bracket goes on top. Each closing one must fit the one on top, which then comes off. At the end the stack must be empty. Type your own:"),e.jsx(Q,{}),E("🌐",l.orange,"Stacks are everywhere: Undo, the Back button of your browser, and the call stack that remembers which method called which (Lesson 8.1)."),u("Whatever was opened last must be closed first. That is a stack.")]},{label:"Code It",kicker:"HANDS ON",title:"Clinic, undo and brackets",blocks:[r("Run a clinic, trace both ends, cure an undo button, and write the bracket checker."),d.clinic,d.dequeTrace,d.fixUndo,d.brackets,u("Next, Lesson 14.5: what happens if you remove something while you are walking through it?")]}],B=[{q:"A printer prints the documents in the order they were sent. That is a…",options:["Stack","Queue","Set","PriorityQueue"],served:!0},{q:"The queue q is empty. What does q.poll() do?",options:["Throws an exception","Waits for an item","Gives null","Gives 0"],served:!0},{q:"A PriorityQueue<Integer> receives 7, 2, 5. Which one does poll() give first?",options:["2","7","5","Any of them"],served:!0},{q:"Which pair makes a Deque work as a stack?",options:["offer and poll","addLast and pollFirst","add and get","push and pop"],served:!0}];function K(s){return e.jsx(q,{...s,unitId:"Unit14_4",crumb:"MODULE 14 › LESSON 14.4",title:"Waiting in Line: Queue, Deque and PriorityQueue",sections:N,quiz:B,next:{title:"Lesson 14.5: Walk Safely, Iterator",text:"Remove one mark inside a for-each loop, and Java stops the program. Here is the safe way."}})}export{R as EXERCISES,K as default};
