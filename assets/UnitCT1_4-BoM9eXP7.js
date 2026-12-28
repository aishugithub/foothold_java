import{j as e,r as S}from"./index-bKGtgwdj.js";import{L as T,P as u,K as m,N as w,b as y}from"./Lesson-BnauvtxQ.js";import{F as C}from"./FourMoves-qoOfLkp9.js";import{T as t,t as h,C as f,M as I}from"./CodeExercise-Cgpj2cX0.js";import"./programs-BSGSBUqq.js";import"./grade-CIlBGfYX.js";const g=({name:n,v:i,col:a=t.teal})=>e.jsxs("div",{style:{flex:"1 1 90px",border:`2px solid ${a}`,borderRadius:10,padding:"6px 10px",background:h(a,"0C")},children:[e.jsx("div",{style:{fontFamily:I,fontSize:11,color:a},children:n}),e.jsx("div",{style:{fontFamily:f,fontSize:18,fontWeight:700},children:i})]}),F=n=>{for(let i=2;i*i<=n;i++)if(n%i===0)return i;return 0},v=[["Go through every number 2 to 50","for loop","Lesson 6.3",t.blue],["Decide: is this one prime?","flag + break, i * i <= n","Lesson 6.5",t.red],["A loop that runs a loop","nested loops","Lesson CT 1.3",t.purple],["Count them and add them up","accumulators","Lessons 6.4, CT 1.1",t.teal],["Plan before code","the four moves + dry run","Lesson CT 1.1",t.orange]];function N(){const[n,i]=S.useState({}),a=v.every((c,s)=>n[s]);return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:{border:`2px solid ${t.amber}`,borderRadius:12,padding:"10px 14px",background:h(t.amber,"10"),fontSize:15,color:t.text,marginBottom:12},children:[e.jsx("strong",{children:"Mission:"})," how many prime numbers are there from 2 to 50, and what do they add up to? Print ",e.jsx("code",{children:"Primes up to 50: ..."})," and ",e.jsx("code",{children:"Their sum: ..."})]}),e.jsx("div",{style:{fontSize:13.5,color:t.muted,marginBottom:6},children:"Tick each tool once you remember where you learned it:"}),e.jsx("div",{style:{display:"grid",gap:6},children:v.map(([c,s,r,o],d)=>e.jsxs("button",{onClick:()=>i({...n,[d]:!n[d]}),style:{display:"flex",gap:10,alignItems:"center",textAlign:"left",cursor:"pointer",fontFamily:"inherit",borderRadius:10,padding:"8px 12px",border:`1.5px solid ${n[d]?o:t.border}`,background:n[d]?h(o,"10"):t.card},children:[e.jsx("span",{style:{fontSize:16,width:18},children:n[d]?"✓":"○"}),e.jsx("span",{style:{flex:2,fontSize:14,color:t.text},children:c}),e.jsx("span",{style:{flex:1.4,fontSize:13,fontFamily:f,color:o},children:s}),e.jsx("span",{style:{flex:1,fontSize:12,color:t.muted},children:r})]},d))}),a&&e.jsx("div",{style:{marginTop:10,fontSize:14,color:t.green,fontWeight:700},children:"✓ Nothing new to learn. This lesson is about putting the pieces together."})]})}const k=`public class Main {
    public static void main(String[] args) {
        int limit = 50;
        int count = 0;
        int total = 0;
        for (int n = 2; n <= limit; n++) {
            boolean prime = true;
            for (int i = 2; i * i <= n; i++) {
                if (n % i == 0) {
                    prime = false;
                    break;
                }
            }
            if (prime) {
                count++;
                total = total + n;
            }
        }
        System.out.println("Primes up to " + limit + ": " + count);
        System.out.println("Their sum: " + total);
    }
}`,j=[{s:"Step 1: Read limit. Set count = 0 and total = 0.",lines:[3,4,5],col:t.teal},{s:"Step 2: For n = 2 to limit, repeat Steps 3 to 5.",lines:[6,18],col:t.blue},{s:"Step 3: Assume n is prime (prime = true).",lines:[7],col:t.red},{s:"Step 4: For i = 2 while i * i <= n: if n % i == 0, set prime = false and stop this check.",lines:[8,9,10,11,12,13],col:t.purple},{s:"Step 5: If prime, add 1 to count and add n to total.",lines:[14,15,16,17],col:t.green},{s:"Step 6: Print count and total. Stop.",lines:[19,20],col:t.orange}];function M(){const[n,i]=S.useState(2),a=new Set(j[n].lines),c=j[n].col;return e.jsxs("div",{className:"fh-two",style:{margin:"6px 0 10px"},children:[e.jsx("div",{style:{display:"grid",gap:6,alignContent:"start"},children:j.map((s,r)=>e.jsx("button",{onClick:()=>i(r),style:{textAlign:"left",cursor:"pointer",fontFamily:"inherit",fontSize:14,borderRadius:9,padding:"8px 12px",border:`1.5px solid ${n===r?s.col:t.border}`,background:n===r?h(s.col,"12"):t.card,color:t.text},children:s.s},r))}),e.jsx("pre",{style:{fontFamily:f,fontSize:12.5,background:t.codeBg,border:`1px solid ${t.border}`,borderRadius:10,padding:"8px 0",margin:0,overflowX:"auto"},children:k.split(`
`).map((s,r)=>e.jsx("div",{style:{padding:"0 12px",background:a.has(r+1)?h(c,"22"):"transparent",fontWeight:a.has(r+1)?700:400},children:s},r))})]})}function R(){const[i,a]=S.useState(1),c=[];let s=0,r=0;for(let p=2;p<=i;p++){const l=F(p),x=l===0;x&&(s++,r+=p),c.push({m:p,d:l,p:x})}const o=c[c.length-1],d=i>=50;return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:{display:"flex",gap:8,flexWrap:"wrap",marginBottom:10},children:[e.jsx(g,{name:"n",v:o?o.m:"-",col:t.blue}),e.jsx(g,{name:"prime (flag)",v:o?String(o.p):"-",col:o?o.p?t.green:t.red:t.muted}),e.jsx(g,{name:"count",v:s,col:t.teal}),e.jsx(g,{name:"total",v:r,col:t.teal})]}),e.jsx("div",{style:{fontSize:13.5,color:t.slate,minHeight:22,marginBottom:8},children:o?o.p?`No i with i * i <= ${o.m} divides it: ${o.m} is prime, so count and total grow.`:`${o.m} % ${o.d} == 0, so the flag drops to false and break ends the check early.`:"Press Next n to start the outer loop at n = 2."}),e.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fill, minmax(38px, 1fr))",gap:4},children:Array.from({length:49},(p,l)=>l+2).map(p=>{const l=c.find(x=>x.m===p);return e.jsx("div",{style:{textAlign:"center",fontFamily:f,fontSize:13,padding:"4px 0",borderRadius:6,border:`1.5px solid ${l?l.p?t.green:t.border:t.border}`,background:l?l.p?h(t.green,"18"):t.deep:t.card,color:l?l.p?t.green:t.muted:t.slate,fontWeight:l&&l.p?700:400,outline:o&&o.m===p?`2px solid ${t.amber}`:"none"},children:p},p)})}),e.jsxs("div",{style:{display:"flex",gap:8,marginTop:10,flexWrap:"wrap"},children:[e.jsx("button",{onClick:()=>a(Math.min(50,i+1)),disabled:d,style:y(t.navy,"#fff",d),children:"Next n ▶"}),e.jsx("button",{onClick:()=>a(50),disabled:d,style:y(t.card,t.navy,d),children:"Run to 50"}),e.jsx("button",{onClick:()=>a(1),style:y(t.card,t.navy),children:"Reset"})]}),d&&e.jsxs("div",{style:{marginTop:10,fontFamily:f,fontSize:14.5,fontWeight:700,color:t.green},children:["Primes up to 50: ",s,e.jsx("br",{}),"Their sum: ",r]})]})}const O={primes:{id:"primes",kind:"type",title:"The mission",task:e.jsxs(e.Fragment,{children:["Type the highlighted lines and run. Then try ",e.jsx("code",{children:"limit = 100"})," (25 primes, sum 1060)."]}),show:k,typeLines:[6,7,14,16,18],solution:k,hints:["Step 2, the outer loop: for (int n = 2; n <= limit; n++) {","Step 3 sits INSIDE the outer loop: boolean prime = true;  (a fresh flag for every n)","Step 5: if (prime) {  ...  total = total + n;  and line 18 is the } that closes the outer loop."],tests:[{expect:`Primes up to 50: 15
Their sum: 328`}],requires:[{re:/boolean\s+prime\s*=\s*true/,msg:"Start each n with boolean prime = true;"}]},list:{id:"list",kind:"predict",title:"Predict: primes up to 20",task:e.jsx(e.Fragment,{children:"This version prints each prime it finds on one line, then the count. Write both lines."}),code:`public class Main {
    public static void main(String[] args) {
        int count = 0;
        for (int n = 2; n <= 20; n++) {
            boolean prime = true;
            for (int i = 2; i * i <= n; i++) {
                if (n % i == 0) {
                    prime = false;
                    break;
                }
            }
            if (prime) {
                System.out.print(n + " ");
                count++;
            }
        }
        System.out.println();
        System.out.println("Count: " + count);
    }
}`,hintCount:2,served:!0},fixFlag:{id:"fixFlag",kind:"fix",title:"Bug: only 2 primes up to 10?",task:e.jsxs(e.Fragment,{children:["It should print ",e.jsx("code",{children:"Primes up to 10: 4"})," (2, 3, 5, 7). javac stops first. Then it says 2: once the flag drops to false, does anything ever raise it again?"]}),starter:`public class Main {
    public static void main(String[] args) {
        int limit = 10;
        int count = 0;
        boolean prime = True;
        for (int n = 2; n <= limit; n++) {
            for (int i = 2; i * i <= n; i++) {
                if (n % i == 0) {
                    prime = false;
                    break;
                }
            }
            if (prime) {
                count++;
            }
        }
        System.out.println("Primes up to " + limit + ": " + count);
    }
}`,tests:[{expect:"Primes up to 10: 4"},{hidden:!0,change:[["limit = 10","limit = 30"]]}],hintCount:3,served:!0},perfects:{id:"perfects",kind:"make",title:"Make: every perfect number up to 500",task:e.jsxs(e.Fragment,{children:["Crack it yourself: print every perfect number from 2 to 500, one per line, then ",e.jsx("code",{children:"Count: 3"}),". It is CT 1.1's perfect-number test inside an outer loop. The algorithm is in the comments."]}),starter:`public class Main {
    public static void main(String[] args) {
        // Step 1: set found = 0
        // Step 2: for n = 2 to 500, repeat Steps 3 to 5
        // Step 3: set sum = 0 (fresh for every n)
        // Step 4: for i = 1 to n - 1, if n % i == 0, add i to sum
        // Step 5: if sum == n, print n and add 1 to found
        // Step 6: print "Count: " and found
    }
}`,tests:[{expect:`6
28
496
Count: 3`}],hintCount:3,served:!0}},b=O,P=[{label:"The Mission",kicker:"CAPSTONE",title:"Primes from 2 to 50: how many, and their sum?",blocks:[e.jsx(u,{children:"No new Java in this lesson. You already have every tool; the job is to plan and combine them. Check your toolkit:"}),e.jsx(N,{}),e.jsx(m,{children:"Real problems are rarely one new idea. They are old ideas in a new combination, and the four moves are how you find it."})]},{label:"Plan It",kicker:"THE FOUR MOVES",title:"Plan before you type",blocks:[e.jsx(u,{children:"Try each move yourself before you click it. Then compare with this plan:"}),e.jsx(C,{problem:"Count and add up the primes from 2 to 50.",answers:{decompose:`Three jobs:
1. go through every n from 2 to 50
2. decide whether n is prime
3. if it is, count it and add it to a running total`,pattern:"Job 2 is the same check for every n, so a loop runs it each time: a loop inside a loop. Jobs 1 and 3 repeat too: the outer loop and two accumulators.",abstract:'The story is just "primes up to a limit". Name the limit once (int limit = 50) and the same plan works for 100 or 1000.',algorithm:`Step 1: limit = 50, count = 0, total = 0.
Step 2: For n = 2 to limit, repeat Steps 3 to 5.
Step 3: prime = true.
Step 4: For i = 2 while i * i <= n: if n % i == 0, prime = false, break.
Step 5: If prime: count++, total = total + n.
Step 6: Print count and total.`}}),e.jsxs(m,{children:["Where a variable is set decides what it means. ",e.jsx("code",{children:"count"})," and ",e.jsx("code",{children:"total"})," are set once, before everything. ",e.jsx("code",{children:"prime"})," is set fresh for every n, inside the outer loop."]})]},{label:"Design It",kicker:"ALGORITHM TO CODE",title:"Each step has a home in the code",blocks:[e.jsx(u,{children:"Tap a step to light up its lines. Notice how Step 4 (the prime check) sits completely inside Step 2 (the outer loop):"}),e.jsx(M,{}),e.jsxs(w,{color:t.orange,icon:"⚠️",children:[e.jsx("code",{children:"break"})," leaves only the ",e.jsx("strong",{children:"inner"})," loop (the prime check). The outer loop carries on with the next n."]}),e.jsxs(m,{children:["Read nested code from the outside in: the outer loop picks n, the inner loop judges it, the ",e.jsx("code",{children:"if"})," after it records the verdict."]})]},{label:"See It Run",kicker:"DRY RUN",title:"Watch the primes light up",blocks:[e.jsx(u,{children:"One click is one round of the outer loop: one n checked from start to verdict. Watch the flag, the count and the total:"}),e.jsx(R,{}),e.jsx(m,{children:"The dry run doubles as a test: if your program does not print 15 and 328, compare it with this table to find the first round where it goes wrong."})]},{label:"Code It",kicker:"HANDS ON",title:"Crack it",blocks:[e.jsx(u,{children:"Four programs. The last one is a new problem: plan it with the four moves first."}),b.primes,b.list,b.fixFlag,b.perfects,e.jsx(m,{children:"Thinking I complete: plan, algorithm, dry run, code. Next, Module 7: one name for a hundred values, so your algorithms can work on whole lists of marks."})]}],L=[{q:"Why is boolean prime = true; the first line inside the outer loop, not before it?",options:["Java requires booleans inside loops","Each n needs a fresh assumption; set once outside, one false would stick for every later n","It makes the program faster","So break can reach it"],served:!0},{q:"Where does break jump to in the primes program?",options:["Out of both loops","Out of the inner loop only; the outer loop goes on to the next n","Back to the start of the inner loop","To the end of main"],served:!0},{q:"For n = 49, which i makes the prime check stop?",options:["2","5","7","48"],served:!0},{q:"count and total are set to 0 ...",options:["inside the inner loop","inside the outer loop","once, before the outer loop","after the outer loop"],served:!0}];function B(n){return e.jsx(T,{...n,unitId:"UnitCT1_4",crumb:"THINKING I › LESSON CT 1.4",title:"Capstone: Crack It Yourself",sections:P,quiz:L,next:{title:"Module 7: Arrays, One Name, a Hundred Values",text:"Thinking I complete. Next your algorithms work on whole rows of data: totals, toppers, searches and sorts."}})}export{O as EXERCISES,B as default};
