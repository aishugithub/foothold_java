import{j as e,r as b}from"./index-bKGtgwdj.js";import{L as k,P as p,K as h,N as g,C as S}from"./Lesson-BnauvtxQ.js";import{T as t,M as v,t as j,C as c}from"./CodeExercise-Cgpj2cX0.js";import"./programs-BSGSBUqq.js";import"./grade-CIlBGfYX.js";const w=(i,r=t.navy)=>({padding:"7px 13px",borderRadius:999,cursor:"pointer",fontFamily:"inherit",fontSize:13.5,border:`1.5px solid ${i?r:t.border}`,background:i?r:t.card,color:i?"#fff":t.slate}),T=[["Visit every digit of the number","while (temp > 0) with % 10 and / 10","Lesson 6.4",t.blue],["Count the digits and add them up","counter++ and sum += d","Lessons 6.3, 6.4",t.teal],["Build the reverse; palindrome if it equals n","rev = rev * 10 + d, then ==","Lesson 6.4",t.blue],["Armstrong: cubes of digits add up to n","cubes += d * d * d","Lesson 6.4",t.purple],["Prime: stop at the first divisor","for, if, break","Lesson 6.5",t.red],['Say "one-digit", "two-digit", "three-digit"',"switch (digits) with default","Lesson 6.2",t.green]];function P(){const[i,r]=b.useState({});return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:{border:`1.5px solid ${t.amber}`,background:j(t.amber,"12"),borderRadius:12,padding:"10px 14px",fontSize:14.5,marginBottom:10,color:t.slate,lineHeight:1.6},children:[e.jsx("span",{style:{fontFamily:v,fontSize:11,color:t.bronze,letterSpacing:1.2},children:"THE MISSION"}),e.jsx("br",{}),"The maths club wants a Number Detective: give it any positive number and it reports how many digits it has, their sum, the number reversed, and whether it is a palindrome, an Armstrong number and a prime."]}),e.jsx("div",{style:{display:"grid",gap:6},children:T.map(([n,d,s,l],o)=>e.jsxs("label",{style:{display:"flex",alignItems:"center",gap:10,border:`1px solid ${i[o]?t.green:t.border}`,borderRadius:10,background:t.card,padding:"8px 12px",cursor:"pointer",flexWrap:"wrap"},children:[e.jsx("input",{type:"checkbox",checked:!!i[o],onChange:()=>r({...i,[o]:!i[o]}),style:{accentColor:t.green,width:17,height:17}}),e.jsx("span",{style:{flex:"1 1 220px",fontSize:14.5},children:n}),i[o]?e.jsxs(e.Fragment,{children:[e.jsx("span",{style:{fontFamily:c,fontSize:13.5,color:l,fontWeight:700},children:d}),e.jsx("span",{style:{fontFamily:v,fontSize:11,color:t.bronze},children:s})]}):e.jsx("span",{style:{fontSize:12.5,color:t.muted},children:"which tool? tick to check"})]},o))})]})}const m=[{t:"v1: peel and count",note:"One loop visits every digit. Copy n into temp first: the loop wears temp down to 0.",code:`int n = 153;
int temp = n;
int digits = 0, sum = 0;
while (temp > 0) {
    int d = temp % 10;
    digits++;
    sum += d;
    temp /= 10;
}
System.out.println("Digits: " + digits);
System.out.println("Digit sum: " + sum);`},{t:"v2: same loop, more answers",note:"No second loop needed: the same round also builds the reverse and the cubes. A switch turns the digit count into words.",code:`int n = 153;
int temp = n;
int digits = 0, sum = 0, rev = 0, cubes = 0;
while (temp > 0) {
    int d = temp % 10;
    digits++;
    sum += d;
    rev = rev * 10 + d;
    cubes += d * d * d;
    temp /= 10;
}
switch (digits) {
    case 1: System.out.println(n + " is a one-digit number"); break;
    case 2: System.out.println(n + " is a two-digit number"); break;
    case 3: System.out.println(n + " is a three-digit number"); break;
    default: System.out.println(n + " has " + digits + " digits");
}
System.out.println("Digit sum: " + sum);
System.out.println("Reversed: " + rev);
System.out.println("Palindrome: " + (rev == n));
System.out.println("Armstrong: " + (digits == 3 && cubes == n));`},{t:"v3: add the prime test",note:"A second loop with a flag and break. i * i <= n stops at √n, so even big numbers are quick.",code:`// … v2's loop and switch …
boolean prime = n > 1;
for (int i = 2; i * i <= n; i++) {
    if (n % i == 0) {
        prime = false;
        break;
    }
}
System.out.println("Prime: " + prime);`}];function E(){const[i,r]=b.useState(0);return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsx("div",{style:{display:"flex",gap:6,flexWrap:"wrap",marginBottom:10},children:m.map((n,d)=>e.jsx("button",{onClick:()=>r(d),style:w(i===d,t.blue),children:n.t},d))}),e.jsx(g,{color:t.blue,icon:"➕",children:m[i].note}),e.jsx("div",{style:{marginTop:10},children:e.jsx(S,{title:`inside main (${m[i].t})`,code:m[i].code})})]})}function $(i){let r=i,n=0,d=0,s=0,l=0;for(;r>0;){const a=r%10;n++,d+=a,s=s*10+a,l+=a*a*a,r=Math.trunc(r/10)}let o=i>1,x=null;for(let a=2;a*a<=i;a++)if(i%a===0){o=!1,x=a;break}const f=["","a one-digit number","a two-digit number","a three-digit number"][n];return{digits:n,sum:d,rev:s,cubes:l,prime:o,div:x,lines:[f?`${i} is ${f}`:`${i} has ${n} digits`,`Digit sum: ${d}`,`Reversed: ${s}`,`Palindrome: ${s===i}`,`Armstrong: ${n===3&&l===i}`,`Prime: ${o}`]}}function A(){const[i,r]=b.useState(153),n=$(i),d=[["Palindrome",n.rev===i,`${n.rev} ${n.rev===i?"==":"≠"} ${i}`],["Armstrong",n.digits===3&&n.cubes===i,n.digits===3?`cubes add to ${n.cubes}`:"only 3-digit numbers here"],["Prime",n.prime,n.prime?"no divisor up to √n":i<2?"below 2":`${i} % ${n.div} == 0`]];return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap",alignItems:"center"},children:[[153,121,7,97,370,1221,407].map(s=>e.jsx("button",{onClick:()=>r(s),style:{...w(i===s,t.blue),fontFamily:c},children:s},s)),e.jsx("input",{type:"number",value:i,onChange:s=>r(Math.min(99999999,Math.max(1,Math.trunc(+s.target.value)||1))),style:{width:110,padding:"6px 9px",fontFamily:c,border:`1.5px solid ${t.border}`,borderRadius:8,background:t.codeBg,color:t.text}})]}),e.jsxs("div",{className:"fh-two",style:{marginTop:10},children:[e.jsx("div",{style:{background:t.termBg,color:t.termText,fontFamily:c,fontSize:13.5,borderRadius:10,padding:"8px 14px",whiteSpace:"pre-wrap"},children:n.lines.join(`
`)}),e.jsx("div",{style:{display:"grid",gap:6},children:d.map(([s,l,o])=>e.jsxs("div",{style:{border:`1.5px solid ${l?t.green:t.border}`,borderRadius:10,padding:"6px 12px",background:l?j(t.green,"10"):t.card},children:[e.jsxs("strong",{style:{color:l?t.green:t.muted},children:[l?"✓":"✗"," ",s]})," ",e.jsx("span",{style:{fontSize:12.5,color:t.muted,fontFamily:c},children:o})]},s))})]}),e.jsxs("div",{style:{fontSize:13,color:t.muted,marginTop:6},children:["Hunt: find a number that is a palindrome ",e.jsx("em",{children:"and"})," prime (hint: three digits, starts with 1)."]})]})}const y=`public class Main {
    public static void main(String[] args) {
        int n = 153;
        int temp = n;
        int digits = 0, sum = 0, rev = 0, cubes = 0;
        while (temp > 0) {
            int d = temp % 10;
            digits++;
            sum += d;
            rev = rev * 10 + d;
            cubes += d * d * d;
            temp /= 10;
        }
        switch (digits) {
            case 1: System.out.println(n + " is a one-digit number"); break;
            case 2: System.out.println(n + " is a two-digit number"); break;
            case 3: System.out.println(n + " is a three-digit number"); break;
            default: System.out.println(n + " has " + digits + " digits");
        }
        System.out.println("Digit sum: " + sum);
        System.out.println("Reversed: " + rev);
        System.out.println("Palindrome: " + (rev == n));
        System.out.println("Armstrong: " + (digits == 3 && cubes == n));
        boolean prime = n > 1;
        for (int i = 2; i * i <= n; i++) {
            if (n % i == 0) {
                prime = false;
                break;
            }
        }
        System.out.println("Prime: " + prime);
    }
}`,C={full:{id:"full",kind:"type",title:"The Number Detective",task:e.jsxs(e.Fragment,{children:["Type the whole detective and run it. Then try ",e.jsx("code",{children:"n = 1221"}),", ",e.jsx("code",{children:"n = 97"})," and ",e.jsx("code",{children:"n = 370"}),"."]}),show:y,typeLines:[6,7,12,14,20,25],solution:y,hints:["One while loop does the digit work; one for loop does the prime test.","Each case in the switch ends with break;","(rev == n) needs brackets inside the println, or + would run first."],tests:[{expect:`153 is a three-digit number
Digit sum: 9
Reversed: 351
Palindrome: false
Armstrong: true
Prime: false`}],requires:[{re:/while\s*\(/,msg:"Peel the digits with a while loop."},{re:/switch\s*\(\s*digits\s*\)/,msg:"Use switch (digits) for the size line."},{re:/\bbreak\s*;[\s\S]*\bbreak\s*;[\s\S]*\bbreak\s*;[\s\S]*\bbreak\s*;/,msg:"The prime loop also needs a break."}]},fixPal:{id:"fixPal",kind:"fix",title:"Bug: the palindrome part",task:e.jsxs(e.Fragment,{children:["It should print ",e.jsx("code",{children:"Reversed: 1221"})," and ",e.jsx("code",{children:"Palindrome: true"}),". javac stops first. Then it never finishes: what makes ",e.jsx("code",{children:"temp"})," reach 0?"]}),starter:`public class Main {
    public static void main(String[] args) {
        int n = 1221;
        int temp = n;
        int rev = 0;
        while (temp > 0) {
            int d = temp % 10
            rev = rev * 10 + d;
        }
        System.out.println("Reversed: " + rev);
        System.out.println("Palindrome: " + (rev == n));
    }
}`,tests:[{expect:`Reversed: 1221
Palindrome: true`},{hidden:!0,change:[["n = 1221","n = 1234"]]}],hintCount:3,served:!0},perfect:{id:"perfect",kind:"make",title:"Make: a new detective skill, perfect numbers",task:e.jsxs(e.Fragment,{children:["A ",e.jsx("strong",{children:"perfect number"})," equals the sum of its divisors smaller than itself: 28 = 1 + 2 + 4 + 7 + 14. Set ",e.jsx("code",{children:"int n = 28;"}),", add up every ",e.jsx("code",{children:"i"})," from 1 to n − 1 that divides n, and print ",e.jsx("code",{children:"28 is a perfect number"})," (or ",e.jsx("code",{children:"… is not a perfect number"}),")."]}),starter:`public class Main {
    public static void main(String[] args) {
        int n = 28;
        int sum = 0;
        // loop i from 1 to n - 1, add the divisors
    }
}`,tests:[{expect:"28 is a perfect number"},{hidden:!0,change:[["n = 28","n = 12"]]},{hidden:!0,change:[["n = 28","n = 496"]]}],hintCount:3,served:!0}},u=C,N=[{label:"The Mission",kicker:"CAPSTONE",title:"The Number Detective",blocks:[e.jsx(p,{children:"Every decision and loop from Module 6 in one program. Plan first: which tool does each job? Think, then tick to check."}),e.jsx(P,{}),e.jsxs(h,{children:["Before coding, ask of each job: does it ",e.jsx("strong",{children:"choose"})," (if, switch) or ",e.jsx("strong",{children:"repeat"})," (while, for)? Does it need to ",e.jsx("strong",{children:"stop early"})," (break)?"]})]},{label:"Build in Steps",kicker:"ONE IDEA AT A TIME",title:"Three versions",blocks:[e.jsx(p,{children:"Each version adds one idea to the one before:"}),e.jsx(E,{}),e.jsxs(h,{children:["v1 ",e.jsx("strong",{children:"loops"}),", v2 gets ",e.jsx("strong",{children:"more out of the same loop"})," and ",e.jsx("strong",{children:"switches"}),", v3 adds a ",e.jsx("strong",{children:"second loop that stops early"}),"."]})]},{label:"Play It",kicker:"THE FINISHED PROGRAM",title:"Interrogate some numbers",blocks:[e.jsx(p,{children:"The v3 program, live. Feed it numbers and read its report, exactly as Java would print it:"}),e.jsx(A,{}),e.jsx(g,{color:t.purple,icon:"💡",children:"The four 3-digit Armstrong numbers are 153, 370, 371 and 407. Check them all."}),e.jsxs(h,{children:["The left side is the program's real output; the badges show ",e.jsx("em",{children:"why"}),". When your own program disagrees, compare it line by line."]})]},{label:"Code It",kicker:"HANDS ON",title:"Build it yourself",blocks:[e.jsx(p,{children:"Type the detective, fix a broken part, then teach it a new skill."}),u.full,u.fixPal,u.perfect,e.jsxs(g,{color:t.blue,icon:"🚀",children:["Challenge upgrades: make Armstrong work for any number of digits (raise each digit to the power ",e.jsx("code",{children:"digits"})," with a small inner loop); or add a ",e.jsx("code",{children:"switch (choice)"})," menu that prints only the report the user picks."]}),e.jsx(h,{children:"Your programs can now choose and repeat. Module 7 gives them a row of boxes to loop over: arrays."})]}],M=[{q:"Why does the detective copy n into temp before the digit loop?",options:["Java requires two variables","The loop divides temp down to 0, and n is still needed afterwards","temp is faster","To avoid a compile error"],served:!0},{q:"For n = 121, which is true?",options:["Armstrong","Prime","Palindrome","Perfect"],served:!0},{q:"The prime loop uses i * i <= n. For n = 97, the last i tried is…",options:["96","48","9","97"],served:!0},{q:"digits = 5. Which line does switch (digits) print?",options:["Nothing","The case 3 line","The default line","A compile error"],served:!0}];function L(i){return e.jsx(k,{...i,unitId:"Unit6_6",crumb:"MODULE 6 › LESSON 6.6",title:"Capstone: The Number Detective",sections:N,quiz:M,next:{title:"Module 6 Theory Corner",text:'"Explain the control statements in Java", entry vs exit controlled, break vs continue: the exam answers, part by part.'}})}export{C as EXERCISES,L as default};
