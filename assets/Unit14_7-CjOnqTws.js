import{j as e,r as w}from"./index-bKGtgwdj.js";import{L as v}from"./Lesson-BnauvtxQ.js";import{T as o,C as S}from"./CodeExercise-Cgpj2cX0.js";import{p as b,s as C}from"./lessonBits-BvfSCJfE.js";import{p as u,n as T,i as f,S as j,b as L,a as A,t as q}from"./traceBits-CJXftcqP.js";import"./programs-BSGSBUqq.js";import"./grade-CIlBGfYX.js";const k=[40,10,30,10,20];function I(){const[i,m]=w.useState(k),[l,h]=w.useState("Press a tool."),r=i.every((t,s)=>!s||i[s-1]<=t),c=t=>{let s=0,n=i.length-1;for(;s<=n;){const p=s+n>>1;if(i[p]<t)s=p+1;else if(i[p]>t)n=p-1;else return p}return-(s+1)},d=(t,s)=>{m(s([...i])),h(t)},y=(t,s)=>h(`${t}  gives  ${s}`),a=(t,s,n)=>e.jsx("button",{onClick:s,style:{...b(!1,n),fontFamily:S},children:t},t);return e.jsxs("div",{style:{margin:"6px 0 12px"},children:[e.jsx(A,{label:`list ${r?"(sorted)":"(not sorted)"}`,items:i,col:r?o.green:o.blue}),e.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap",margin:"8px 0"},children:[a("sort",()=>d("Collections.sort(list);",t=>t.sort((s,n)=>s-n)),o.green),a("reverse",()=>d("Collections.reverse(list);",t=>t.reverse()),o.green),a("swap 0, 4",()=>d("Collections.swap(list, 0, 4);",t=>([t[0],t[4]]=[t[4],t[0]],t)),o.green),a("shuffle",()=>d("Collections.shuffle(list);",t=>t.map(s=>[Math.random(),s]).sort((s,n)=>s[0]-n[0]).map(s=>s[1])),o.green),a("max",()=>y("Collections.max(list)",Math.max(...i)),o.purple),a("min",()=>y("Collections.min(list)",Math.min(...i)),o.purple),a("frequency of 10",()=>y("Collections.frequency(list, 10)",i.filter(t=>t===10).length),o.purple),a("binarySearch 40",()=>y("Collections.binarySearch(list, 40)",`${c(40)}${r?"":c(40)<0?"   WRONG: 40 is in it, but the list is not sorted":"   (only by luck: the list is not sorted)"}`),o.red),e.jsx("button",{onClick:()=>{m(k),h("Press a tool.")},style:b(!1),children:"Reset"})]}),e.jsx("div",{style:q(!1),children:l})]})}const M={start:{q:"What do you need?",a:[["Look things up by a key","map"],["Each thing only once","set"],["To know who is next","next"],["Just a row of things","list"]]},map:{q:"In which order should the keys come out?",a:[["I don't care","HashMap"],["Sorted","TreeMap"],["As they were put in","LinkedHashMap"]]},set:{q:"In which order should the items come out?",a:[["I don't care","HashSet"],["Sorted","TreeSet"],["As they came","LinkedHashSet"]]},next:{q:"Who goes first?",a:[["Who came first, or who came last","ArrayDeque"],["The most urgent","PriorityQueue"]]},list:{q:"Does the size change?",a:[["Yes","ArrayList"],["Never","List.of(...) or an array"]]}};function W(){const[i,m]=w.useState("start"),[l,h]=w.useState([]),r=M[i];return e.jsxs("div",{style:{border:`1.5px solid ${o.border}`,borderRadius:12,padding:14,background:o.card,margin:"6px 0 12px"},children:[l.length>0&&e.jsx("div",{style:{...C,marginTop:0},children:l.join(" → ")}),r?e.jsxs(e.Fragment,{children:[e.jsx("div",{style:{fontWeight:700,margin:"4px 0 8px",color:o.text},children:r.q}),e.jsx("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:r.a.map(([c,d])=>e.jsx("button",{onClick:()=>{h([...l,c]),m(d)},style:b(!1,o.blue),children:c},c))})]}):e.jsx("div",{style:{fontFamily:S,fontSize:20,fontWeight:700,color:o.green,margin:"6px 0"},children:i}),l.length>0&&e.jsx("button",{onClick:()=>{m("start"),h([])},style:{...b(!1),marginTop:10},children:"Start again"})]})}const x=`import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<Integer> marks = new ArrayList<>();
        Collections.addAll(marks, 64, 91, 78, 64, 35);
        System.out.println("Highest: " + Collections.max(marks));
        System.out.println("Lowest: " + Collections.min(marks));
        System.out.println("How many 64s: " + Collections.frequency(marks, 64));

        Collections.sort(marks);
        System.out.println(marks);
        System.out.println("91 is at index " + Collections.binarySearch(marks, 91));
        Collections.reverse(marks);
        System.out.println(marks);
        Collections.swap(marks, 0, 4);
        System.out.println(marks);
    }
}`,R={tools:{id:"tools",kind:"type",title:"Six tools on one list",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," from the marks 64, 91, 78, 64 and 35, find the highest, the lowest and how often 64 comes. Then sort them, find 91, turn the list round and swap its two ends. Not a single loop is needed."]}),show:x,typeLines:[8,9,11,13,16,20],solution:x,tests:[{expect:`Highest: 91
Lowest: 35
How many 64s: 2
[35, 64, 64, 78, 91]
91 is at index 4
[91, 78, 64, 64, 35]
[35, 78, 64, 64, 91]`}],forbids:[{re:/\b(for|while)\b/,msg:"No loops here: let Collections do the work."}],hints:["Collections.addAll(marks, 64, 91, 78, 64, 35);  adds them all in one line.","Collections.frequency(marks, 64)  counts how often 64 is in the list.","The list always goes into the round brackets: Collections.sort(marks);"]},copyTrace:{id:"copyTrace",kind:"predict",title:"Predict: who else was sorted?",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," ",e.jsx("code",{children:"b = a"})," gives the same list a second name. ",e.jsx("code",{children:"new ArrayList<>(a)"})," makes a copy. Then a is sorted. What are the four lines?"]}),code:`import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<String> a = new ArrayList<>(List.of("cat", "ant", "dog", "bee"));
        List<String> b = a;
        List<String> c = new ArrayList<>(a);
        Collections.sort(a);
        System.out.println(b);
        System.out.println(c);
        Collections.sort(a, Collections.reverseOrder());
        System.out.println(a.get(0) + " " + Collections.max(a));
        Collections.swap(c, 0, 3);
        System.out.println(c);
    }
}`,hintCount:3,served:!0},fixSearch:{id:"fixSearch",kind:"fix",title:"Bug: seat 50 is booked, isn't it?",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," is seat 50 booked? It is in the list, so the answer must be true. The program says false, because ",e.jsx("code",{children:"binarySearch"})," looks in the middle and throws half of the list away. That works only in a sorted list."]}),starter:`import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<Integer> booked = new ArrayList<>(List.of(50, 10, 40, 20, 30));
        boolean found = Collections.binarySearch(booked, 50) >= 0;
        System.out.println("Seat 50 booked: " + found);
    }
}`,tests:[{expect:"Seat 50 booked: true"},{hidden:!0,change:[["50, 10, 40, 20, 30","60, 10, 40, 20, 30"]]},{hidden:!0,change:[["50, 10, 40, 20, 30","90, 70, 50, 20, 60"]]}],hintCount:2,served:!0},vote:{id:"vote",kind:"make",title:"Make: count the votes",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," who is the class representative? Each word of the line is a vote. Print the name with the most votes and how many there were. If several have the most, print them all in alphabetical order. When you run it, type ",e.jsx("code",{children:"Asha Ravi Asha Meena Ravi Asha"}),"."]}),starter:`import java.util.Collections;
import java.util.Map;
import java.util.Scanner;
import java.util.TreeMap;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Votes: ");
        String[] votes = sc.nextLine().split(" ");
        Map<String, Integer> count = new TreeMap<>();
        // 1. count the votes of each name
        // 2. find the highest count
        // 3. print every name that has it
    }
}`,tests:[{inputs:["Asha Ravi Asha Meena Ravi Asha"],expect:`Votes: Asha Ravi Asha Meena Ravi Asha
Winner: Asha with 3`},{inputs:["Om Jo Om Jo Zoya"],hidden:!0}],hintCount:3,served:!0}},g=R,H=[{label:"The Tool Class",kicker:"COLLECTIONS, WITH AN S",title:"Ready tools for every list",blocks:[u("You wrote a bubble sort in the lab and searched for the largest mark with a loop. That was good practice. In daily work you use the class `Collections`. All its methods are static, like those of `Math`:"),e.jsx(I,{}),T("🔤",o.orange,"`Collection` without an s is the interface above List, Set and Queue. `Collections` with an s is the class with the tools. Interviewers love this question."),f("sort, reverse, shuffle and swap **change** the list. max, min, frequency and binarySearch only **answer**.")]},{label:"Two Traps",kicker:"SORT FIRST, COPY FIRST",title:"What can still go wrong",blocks:[u("**Trap 1: binarySearch in a list that isn't sorted.** It doesn't warn you. It may give a wrong answer. Watch it look for 50 in this list:"),e.jsx(j,{code:`list = [50, 10, 40, 20, 30]
Collections.binarySearch(list, 50)`,steps:[{line:1,boxes:[{items:[50,10,40,20,30]}],say:"50 is clearly there, at index 0."},{line:2,boxes:[{items:[50,10,40,20,30],hot:[2]}],say:"It looks in the middle: 40. We want 50, which is larger, so it throws the left half away. And 50 was in it."},{line:2,boxes:[{items:["-","-","-",20,30],hot:[3]}],say:"The middle of the rest: 20. Too small, go right."},{line:2,boxes:[{items:["-","-","-","-",30],hot:[4]}],out:"-6",err:!0,say:'30 is too small as well. Nothing is left. A negative answer means "not found".'}]}),u("**Trap 2: sorting somebody else's list.** `Collections.sort(list)` changes the list itself. If another part of the program needs the old order, sort a copy: `new ArrayList<>(list)`."),f("Sort before `binarySearch`. Copy before you sort a list that isn't yours.")]},{label:"Which One?",kicker:"THE CHOICE",title:"Pick the right container",blocks:[u("This is what the whole module leads to. Answer two questions and you have your container:"),e.jsx(W,{}),u("Now without help. Which container would you take?"),e.jsx(L,{groups:{list:"ArrayList",set:"HashSet",tree:"TreeSet",map:"HashMap",q:"ArrayDeque",pq:"PriorityQueue"},items:[["The marks of a class in the order they were typed; duplicates allowed","list","A plain row."],["Roll number → student, as fast as possible","map","A key and its value."],["Has this email address been used before?","set","Only: is it there?"],["The Undo button of an editor","q","Used as a stack: push and pop."],["All different words of a book, printed from A to Z","tree","No duplicates, always sorted."],["Patients in an emergency ward","pq","The most urgent first."],["Songs waiting to be played, one after the other","q","Used as a queue: offer and poll."],["How often does each letter come?","map","Letter → count."]]}),f("Not sure? Take `ArrayList` for a row and `HashMap` for look-up. They are right most of the time.")]},{label:"Code It",kicker:"HANDS ON",title:"Tools, copies and votes",blocks:[u("Six tools on one list, a list with two names, a search that fails, and an election."),g.tools,g.copyTrace,g.fixSearch,g.vote,f("Next, the capstone: a registration desk for the college fest that needs five containers at once.")]}],O=[{q:"What is the difference between Collection and Collections?",options:["None","Collection is older","Collections holds more items","Collection is an interface, Collections a class with static tools"],served:!0},{q:"What must be true before you call Collections.binarySearch(list, x)?",options:["The list is sorted","x is in the list","The list has no duplicates","The list is a LinkedList"],served:!0},{q:"You store the capital of each country and look it up by country. Which one?",options:["TreeSet","ArrayDeque","HashMap","PriorityQueue"],served:!0},{q:"List<Integer> b = a; Collections.sort(a); What about b?",options:["b keeps the old order","b is sorted too","b is empty","A compile error"],served:!0}];function Q(i){return e.jsx(v,{...i,unitId:"Unit14_7",crumb:"MODULE 14 › LESSON 14.7",title:"The Collections Class, and Which Container to Choose",sections:H,quiz:O,next:{title:"Lesson 14.8: Capstone, The Fest Registration Desk",text:"Events, seats, a waiting list and a rank list: the whole module in one program."}})}export{R as EXERCISES,Q as default};
