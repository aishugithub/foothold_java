import{j as e,r as b}from"./index-bKGtgwdj.js";import{L as F,P as f,K as y,N as E,C as T}from"./Lesson-BnauvtxQ.js";import{T as t,C as g,t as x}from"./CodeExercise-Cgpj2cX0.js";import"./programs-BSGSBUqq.js";import"./grade-CIlBGfYX.js";const j=(n,c=t.navy)=>({padding:"7px 13px",borderRadius:999,cursor:"pointer",fontFamily:"inherit",fontSize:13.5,border:`1.5px solid ${n?c:t.border}`,background:n?c:t.card,color:n?"#fff":t.slate}),v=({v:n,col:c,bg:l,dim:p})=>e.jsx("div",{style:{width:34,height:30,display:"flex",alignItems:"center",justifyContent:"center",borderRadius:6,fontFamily:g,fontSize:12.5,border:`1.5px solid ${c||t.border}`,background:l||t.card,opacity:p?.3:1},children:n});function N(){const[n,c]=b.useState(7),[l,p]=b.useState(5),[d,o]=b.useState(!0),h=100,i=[];for(let s=1;s<=h;s++)s%n===0&&s%l===0&&i.push(s);const a=i[0],r=d&&a?a:h;return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:{display:"flex",gap:16,flexWrap:"wrap",alignItems:"center"},children:[[["divisible by",n,c],["and by",l,p]].map(([s,u,m])=>e.jsxs("label",{style:{fontSize:13.5,color:t.slate},children:[s," ",e.jsx("strong",{style:{fontFamily:g},children:u}),e.jsx("input",{type:"range",min:2,max:12,value:u,onChange:C=>m(+C.target.value),style:{display:"block",width:130,accentColor:t.blue}})]},s)),e.jsx("button",{onClick:()=>o(!d),style:j(d,t.green),children:d?"with break ✓":"without break"})]}),e.jsx("div",{style:{display:"flex",flexWrap:"wrap",gap:3,marginTop:10},children:Array.from({length:h},(s,u)=>u+1).map(s=>{const u=i.includes(s),m=s<=r;return e.jsx(v,{v:s,dim:!m,col:u&&m?t.green:m?t.blue:t.border,bg:s===a&&m?x(t.green,"30"):u&&m?x(t.green,"14"):m?x(t.blue,"0A"):t.card},s)})}),e.jsx("div",{style:{fontSize:14,marginTop:8},children:a?e.jsxs(e.Fragment,{children:["First match: ",e.jsx("strong",{style:{color:t.green},children:a}),". Numbers checked: ",e.jsx("strong",{style:{color:d?t.green:t.red},children:r}),!d&&e.jsxs("span",{style:{color:t.red},children:[" (the loop kept going long after the answer was found",i.length>1?`, and found ${i.length-1} more you didn't want`:"",")"]})]}):e.jsx("span",{style:{color:t.muted},children:"No number up to 100 matches; the loop runs all 100 rounds either way."})})]})}const S={three:["i % 3 == 0",n=>n%3===0,"multiples of 3"],odd:["i % 2 != 0",n=>n%2!==0,"odd numbers"],seven:["i % 10 == 7",n=>n%10===7,"numbers ending in 7"]};function I(){const[n,c]=b.useState("three"),[l,p,d]=S[n],o=Array.from({length:20},(i,a)=>a+1),h=o.filter(i=>!p(i)).reduce((i,a)=>i+a,0);return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsx("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:Object.entries(S).map(([i,a])=>e.jsxs("button",{onClick:()=>c(i),style:j(n===i,t.purple),children:["skip ",a[2]]},i))}),e.jsx(T,{code:`int sum = 0;
for (int i = 1; i <= 20; i++) {
    if (${l}) {
        continue;   // jump to i++, skip the rest
    }
    sum += i;
}`}),e.jsx("div",{style:{display:"flex",flexWrap:"wrap",gap:3,marginTop:10},children:o.map(i=>e.jsx(v,{v:p(i)?"↷":i,col:p(i)?t.purple:t.green,bg:p(i)?x(t.purple,"10"):x(t.green,"10")},i))}),e.jsxs("div",{style:{fontSize:14,marginTop:8},children:["sum = ",e.jsx("strong",{style:{fontFamily:g,color:t.green},children:h})," ",e.jsx("span",{style:{color:t.muted,fontSize:13},children:"(↷ = continue: the round was skipped, but the loop carried on)"})]})]})}function M(){const[n,c]=b.useState(91),[l,p]=b.useState(!1),d=l?Math.floor(Math.sqrt(n)):n-1;let o=null,h=0;for(let r=2;r<=d;r++)if(h++,n%r===0){o=r;break}const i=n>1&&o===null,a=Array.from({length:Math.max(0,Math.min(d,60)-1)},(r,s)=>s+2);return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap",alignItems:"center"},children:[[91,97,49,2,221,1009].map(r=>e.jsx("button",{onClick:()=>c(r),style:{...j(n===r,t.blue),fontFamily:g},children:r},r)),e.jsx("input",{type:"number",value:n,onChange:r=>c(Math.min(1e5,Math.max(2,Math.trunc(+r.target.value)||2))),style:{width:90,padding:"6px 9px",fontFamily:g,border:`1.5px solid ${t.border}`,borderRadius:8,background:t.codeBg,color:t.text}}),e.jsx("button",{onClick:()=>p(!l),style:j(l,t.teal),children:l?"i * i <= n ✓":"Only test up to √n"})]}),e.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:3,marginTop:10},children:[a.map(r=>{const s=o===null||r<=o,u=r===o;return e.jsx(v,{v:r,dim:!s,col:u?t.red:s?t.blue:t.border,bg:u?x(t.red,"22"):s?x(t.blue,"0A"):t.card},r)}),d>60&&e.jsxs("span",{style:{alignSelf:"center",fontSize:12.5,color:t.muted},children:["… up to ",d]})]}),e.jsx("div",{style:{fontSize:14.5,marginTop:8},children:i?e.jsxs(e.Fragment,{children:[e.jsxs("strong",{style:{color:t.green},children:[n," is prime."]})," No divisor found in ",h," check",h===1?"":"s","."]}):e.jsxs(e.Fragment,{children:[e.jsxs("strong",{style:{color:t.red},children:[n," is not prime"]}),": ",n," % ",o," == 0 (",n," = ",o," × ",n/o,"). ",e.jsx("code",{children:"break"})," after ",h," check",h===1?"":"s","."]})}),!l&&i&&n>50&&e.jsx("div",{style:{fontSize:13,color:t.teal,marginTop:4},children:`Turn on "only test up to √n": if n had a divisor bigger than √n, its partner would be smaller than √n and we'd have found it already.`})]})}const w=`public class Main {
    public static void main(String[] args) {
        int checks = 0;
        for (int n = 1; n <= 100; n++) {
            checks++;
            if (n % 7 == 0 && n % 5 == 0) {
                System.out.println("Found: " + n);
                break;
            }
        }
        System.out.println("Checks made: " + checks);
    }
}`,A={find:{id:"find",kind:"type",title:"Search and stop",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," find the first number from 1 to 100 that divides exactly by both 7 and 5, print it, and stop looking. The program also counts how many numbers it checked. Once it runs, delete the ",e.jsx("code",{children:"break;"}),' and run again: how many checks now, and how many "Found" lines?']}),show:w,typeLines:[2,5,6,8],solution:w,hints:["checks++ goes first inside the loop, so every round is counted.","break; sits inside the if, after the println."],tests:[{expect:`Found: 35
Checks made: 35`}],requires:[{re:/\bbreak\s*;/,msg:"Stop the loop with break; once found."}]},predict:{id:"predict",kind:"predict",title:"Predict: break meets continue",task:e.jsx(e.Fragment,{children:"Even numbers are skipped; 8 stops everything. What prints?"}),code:`public class Main {
    public static void main(String[] args) {
        for (int i = 1; i <= 10; i++) {
            if (i == 8) {
                break;
            }
            if (i % 2 == 0) {
                continue;
            }
            System.out.println(i);
        }
        System.out.println("End");
    }
}`,hintCount:3,served:!0},fixPrime:{id:"fixPrime",kind:"fix",title:"Bug: the prime checker",task:e.jsxs(e.Fragment,{children:["It should print ",e.jsx("code",{children:"97 is prime"}),". javac stops on a word from another language. Then it says 97 is not prime: what divides every number?"]}),starter:`public class Main {
    public static void main(String[] args) {
        int n = 97;
        boolean prime = True;
        for (int i = 1; i < n; i++) {
            if (n % i == 0) {
                prime = false;
                break;
            }
        }
        if (prime) {
            System.out.println(n + " is prime");
        } else {
            System.out.println(n + " is not prime");
        }
    }
}`,tests:[{expect:"97 is prime"},{hidden:!0,change:[["n = 97","n = 91"]]},{hidden:!0,change:[["n = 97","n = 29"]]}],hintCount:3,served:!0},budget:{id:"budget",kind:"make",title:"Make: skip and stop",task:e.jsxs(e.Fragment,{children:["Add up 1, 2, 3, … but ",e.jsx("strong",{children:"skip"})," multiples of 3 (",e.jsx("code",{children:"continue"}),"), and ",e.jsx("strong",{children:"stop"})," as soon as the total goes past 40 (",e.jsx("code",{children:"break"}),"). Then print the total and the last number added, like ",e.jsx("code",{children:"Total: 48, last added: 11"}),"."]}),starter:`public class Main {
    public static void main(String[] args) {
        int total = 0;
        int last = 0;
        for (int i = 1; i <= 100; i++) {
            // continue for multiples of 3
            // add i, remember it in last
            // break once total > 40
        }
        System.out.println("Total: " + total + ", last added: " + last);
    }
}`,tests:[{expect:"Total: 48, last added: 11"},{hidden:!0,change:[["total = 0","total = 10"]]}],hintCount:3,served:!0}},k=A,O=[{label:"break",kicker:"STOP NOW",title:"Found it? Stop looking",blocks:[e.jsxs(f,{children:["Looking for your roll number on a notice board, you stop reading once you see it. ",e.jsx("code",{children:"break"})," does the same: it leaves the loop ",e.jsx("strong",{children:"immediately"}),". Find the first number divisible by both, with and without break:"]}),e.jsx(N,{}),e.jsxs(y,{children:[e.jsx("code",{children:"break"})," jumps straight out of the nearest loop (or switch, Lesson 6.2). The line after the loop runs next."]})]},{label:"continue",kicker:"SKIP THIS ROUND",title:"Not this one, next please",blocks:[e.jsxs(f,{children:[e.jsx("code",{children:"continue"})," skips the ",e.jsx("strong",{children:"rest of this round only"})," and goes on with the next one. Pick what to skip:"]}),e.jsx(I,{}),e.jsxs(E,{color:t.orange,icon:"🔁",children:["Same as C. Java adds one thing: a ",e.jsx("strong",{children:"labelled break"}),". Put ",e.jsx("code",{children:"outer:"})," before an outer loop, and ",e.jsx("code",{children:"break outer;"})," inside an inner loop jumps out of both at once. C needs a ",e.jsx("code",{children:"goto"})," for that, and Java has no goto. You will use it in Lesson 7.4 to stop a search through rows and columns."]}),e.jsxs(y,{children:[e.jsx("code",{children:"break"})," = leave the loop. ",e.jsx("code",{children:"continue"})," = skip to the next round. In a ",e.jsx("code",{children:"for"}),", continue still runs the ",e.jsx("code",{children:"i++"}),"."]})]},{label:"Prime Check",kicker:"BREAK AT WORK",title:"Is it prime?",blocks:[e.jsxs(f,{children:["A prime has no divisor except 1 and itself. Try 2, 3, 4… and ",e.jsx("code",{children:"break"}),` at the first divisor: one is enough to say "not prime". Try 91 (looks prime, isn't) and 1009:`]}),e.jsx(M,{}),e.jsx(T,{title:"The QB prime program",code:`boolean prime = true;
for (int i = 2; i * i <= n; i++) {
    if (n % i == 0) {
        prime = false;
        break;
    }
}`}),e.jsxs(y,{children:["A ",e.jsx("strong",{children:"flag"})," (",e.jsx("code",{children:"boolean prime = true"}),") starts hopeful; the loop tries to prove it wrong and breaks the moment it does. Start at ",e.jsx("code",{children:"i = 2"}),": every number divides by 1."]})]},{label:"Code It",kicker:"HANDS ON",title:"Escape hatches in code",blocks:[e.jsx(f,{children:"Type, predict, fix, make."}),k.find,k.predict,k.fixPrime,k.budget,e.jsx(y,{children:"You now have every tool in Module 6. The capstone puts them all in one program: the Number Detective."})]}],P=[{q:"What does continue do inside a for loop?",options:["Ends the loop","Skips the rest of this round and goes to the next","Restarts the loop from i = 0","Ends the program"],served:!0},{q:"for (int i = 1; i <= 5; i++) { if (i == 3) break; System.out.print(i); } prints…",options:["12","123","1245","12345"],served:!0},{q:"In a prime check, why start dividing at 2?",options:["1 is not an int","Every number divides by 1, so it would always look not-prime","It's faster","Java needs it"],served:!0},{q:"Which jumps out of two nested loops at once in Java?",options:["break twice in a row","continue","A labelled break: break outer;","goto"],served:!0}];function D(n){return e.jsx(F,{...n,unitId:"Unit6_5",crumb:"MODULE 6 › LESSON 6.5",title:"Escape Hatches: break and continue",sections:O,quiz:P,next:{title:"Lesson 6.6 — Capstone: The Number Detective",text:"Give it any number: prime? palindrome? Armstrong? Every decision and loop from Module 6, in one program."}})}export{A as EXERCISES,D as default};
