import{j as e,r as h}from"./index-bKGtgwdj.js";import{L as C,P as u,K as x,N as w,b as y}from"./Lesson-BnauvtxQ.js";import{T as n,C as c,t as k,M as F}from"./CodeExercise-Cgpj2cX0.js";import"./programs-BSGSBUqq.js";import"./grade-CIlBGfYX.js";const m=(t,r=n.navy)=>({padding:"7px 13px",borderRadius:999,cursor:"pointer",fontFamily:"inherit",fontSize:13.5,border:`1.5px solid ${t?r:n.border}`,background:t?r:n.card,color:t?"#fff":n.slate}),b=({name:t,v:r,col:i=n.teal})=>e.jsxs("div",{style:{flex:"1 1 90px",border:`2px solid ${i}`,borderRadius:10,padding:"6px 10px",background:k(i,"0C")},children:[e.jsx("div",{style:{fontFamily:F,fontSize:11,color:i},children:t}),e.jsx("div",{style:{fontFamily:c,fontSize:18,fontWeight:700},children:r})]}),f=({lines:t,col:r=n.termText})=>e.jsx("pre",{style:{margin:0,minHeight:60,fontFamily:c,fontSize:15,lineHeight:1.5,background:n.termBg,color:n.termText,borderRadius:10,padding:"10px 14px"},children:t.map((i,s)=>e.jsx("div",{style:{color:r},children:i||" "},s))});function N(){const[t,r]=h.useState(4),[i,s]=h.useState(!1),l=Array.from({length:t},()=>"*"),o=Array.from({length:t},(a,j)=>"*".repeat(j+1));return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:{display:"flex",gap:14,alignItems:"center",flexWrap:"wrap",marginBottom:10},children:[e.jsxs("label",{style:{fontSize:14,color:n.slate},children:["rows = ",e.jsx("strong",{style:{fontFamily:c},children:t})," ",e.jsx("input",{type:"range",min:1,max:8,value:t,onChange:a=>r(+a.target.value),style:{accentColor:n.blue,verticalAlign:"middle"}})]}),e.jsx("button",{onClick:()=>s(!1),style:m(!i,n.orange),children:"One loop"}),e.jsx("button",{onClick:()=>s(!0),style:m(i,n.green),children:"Loop inside a loop"})]}),e.jsxs("div",{className:"fh-two",children:[e.jsx("pre",{style:{margin:0,fontFamily:c,fontSize:13.5,background:n.codeBg,border:`1.5px solid ${i?n.green:n.orange}`,borderRadius:10,padding:"8px 12px"},children:i?`for (int i = 1; i <= ${t}; i++) {
    for (int j = 1; j <= i; j++) {
        System.out.print("*");
    }
    System.out.println();
}`:`for (int i = 1; i <= ${t}; i++) {
    System.out.println("*");
}`}),e.jsx(f,{lines:i?o:l})]}),e.jsx("div",{style:{fontSize:13.5,marginTop:6,color:i?n.green:n.orange},children:i?"Row i gets i stars: the inner loop's length depends on the outer loop's i.":"One loop repeats the same row. Every row is one star: a column, not a triangle."})]})}function O(){const[t,r]=h.useState(!1);return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:{display:"flex",gap:8,marginBottom:8},children:[e.jsx("button",{onClick:()=>r(!1),style:m(!t,n.blue),children:"print"}),e.jsx("button",{onClick:()=>r(!0),style:m(t,n.blue),children:"println"})]}),e.jsxs("div",{className:"fh-two",children:[e.jsx("pre",{style:{margin:0,fontFamily:c,fontSize:13.5,background:n.codeBg,border:`1px solid ${n.border}`,borderRadius:10,padding:"8px 12px"},children:`for (int j = 1; j <= 4; j++) {
    System.out.${t?"println":"print"}(j + " ");
}`}),e.jsx(f,{lines:t?["1","2","3","4"]:["1 2 3 4"]})]}),e.jsx("div",{style:{fontSize:13.5,marginTop:6,color:n.slate},children:t?"println ends the line after every item: a column.":"print stays on the same line: a row. A bare System.out.println(); then ends the row."})]})}function A(){const r=[];for(let d=1;d<=4;d++){for(let p=1;p<=d;p++)r.push({i:d,j:p,kind:"star"});r.push({i:d,j:"-",kind:"nl"})}const[i,s]=h.useState(0),l=[""];r.slice(0,i).forEach(d=>{d.kind==="star"?l[l.length-1]+="*":l.push("")});const o=r[i-1]||{i:"-",j:"-",kind:""},a=i>=r.length,j=o.kind==="star"?3:o.kind==="nl"?5:0,T=["for (int i = 1; i <= 4; i++) {","    for (int j = 1; j <= i; j++) {",'        System.out.print("*");',"    }","    System.out.println();","}"];return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:{display:"flex",gap:8,flexWrap:"wrap",marginBottom:10},children:[e.jsx(b,{name:"outer i (hour hand)",v:o.i,col:n.blue}),e.jsx(b,{name:"inner j (minute hand)",v:o.j,col:n.purple}),e.jsx(b,{name:"stars in this row",v:o.i==="-"?"-":`${o.kind==="nl"?o.i:o.j} of ${o.i}`,col:n.teal})]}),e.jsxs("div",{className:"fh-two",children:[e.jsx("pre",{style:{margin:0,fontFamily:c,fontSize:13.5,background:n.codeBg,border:`1px solid ${n.border}`,borderRadius:10,padding:"8px 0"},children:T.map((d,p)=>e.jsx("div",{style:{padding:"0 12px",background:j===p+1?k(n.amber,"33"):"transparent",fontWeight:j===p+1?700:400},children:d},p))}),e.jsx(f,{lines:l})]}),e.jsxs("div",{style:{display:"flex",gap:8,marginTop:10},children:[e.jsx("button",{onClick:()=>s(i+1),disabled:a,style:y(n.navy,"#fff",a),children:"Next step ▶"}),e.jsx("button",{onClick:()=>s(r.length),disabled:a,style:y(n.card,n.navy,a),children:"Run to the end"}),e.jsx("button",{onClick:()=>s(0),style:y(n.card,n.navy),children:"Reset"})]}),e.jsx("div",{style:{fontSize:13,color:n.muted,marginTop:6},children:"Like a clock: the minute hand (j) goes all the way round for every single tick of the hour hand (i)."})]})}const S={stars:{name:"Star triangle",rule:"row i: i stars",gen:t=>Array.from({length:t},(r,i)=>"*".repeat(i+1)),code:t=>`for (int i = 1; i <= ${t}; i++) {
    for (int j = 1; j <= i; j++) {
        System.out.print("*");
    }
    System.out.println();
}`},numbers:{name:"Number staircase",rule:"row i: 1 to i",gen:t=>Array.from({length:t},(r,i)=>Array.from({length:i+1},(s,l)=>l+1).join(" ")),code:t=>`for (int i = 1; i <= ${t}; i++) {
    for (int j = 1; j <= i; j++) {
        System.out.print(j + " ");
    }
    System.out.println();
}`},same:{name:"Row number",rule:"row i: i, printed i times",gen:t=>Array.from({length:t},(r,i)=>Array(i+1).fill(i+1).join(" ")),code:t=>`for (int i = 1; i <= ${t}; i++) {
    for (int j = 1; j <= i; j++) {
        System.out.print(i + " ");
    }
    System.out.println();
}`},floyd:{name:"Floyd's triangle",rule:"row i: the next i numbers",gen:t=>{let r=1;return Array.from({length:t},(i,s)=>Array.from({length:s+1},()=>r++).join(" "))},code:t=>`int num = 1;
for (int i = 1; i <= ${t}; i++) {
    for (int j = 1; j <= i; j++) {
        System.out.print(num + " ");
        num++;
    }
    System.out.println();
}`},down:{name:"Upside down",rule:"row i: n - i + 1 stars",gen:t=>Array.from({length:t},(r,i)=>"*".repeat(t-i)),code:t=>`for (int i = ${t}; i >= 1; i--) {
    for (int j = 1; j <= i; j++) {
        System.out.print("*");
    }
    System.out.println();
}`}};function E(){const[t,r]=h.useState("numbers"),[i,s]=h.useState(4),l=S[t];return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsx("div",{style:{display:"flex",gap:6,flexWrap:"wrap",marginBottom:8},children:Object.entries(S).map(([o,a])=>e.jsx("button",{onClick:()=>r(o),style:m(t===o,n.blue),children:a.name},o))}),e.jsxs("label",{style:{fontSize:14,color:n.slate},children:["rows = ",e.jsx("strong",{style:{fontFamily:c},children:i})," ",e.jsx("input",{type:"range",min:1,max:7,value:i,onChange:o=>s(+o.target.value),style:{accentColor:n.blue,verticalAlign:"middle"}})]}),e.jsxs("div",{style:{fontSize:14,color:n.purple,fontWeight:700,margin:"8px 0"},children:["The rule (abstraction): ",l.rule]}),e.jsxs("div",{className:"fh-two",children:[e.jsx("pre",{style:{margin:0,fontFamily:c,fontSize:13.5,background:n.codeBg,border:`1px solid ${n.border}`,borderRadius:10,padding:"8px 12px"},children:l.code(i)}),e.jsx(f,{lines:l.gen(i)})]})]})}const v=`public class Main {
    public static void main(String[] args) {
        int rows = 4;
        for (int i = 1; i <= rows; i++) {
            for (int j = 1; j <= i; j++) {
                System.out.print(j + " ");
            }
            System.out.println();
        }
    }
}`,R={stair:{id:"stair",kind:"type",title:"Number staircase",task:e.jsxs(e.Fragment,{children:["Type the highlighted lines. Then change ",e.jsx("code",{children:"rows"})," to 6, and try ",e.jsx("code",{children:'print(i + " ")'})," instead of ",e.jsx("code",{children:"j"}),"."]}),show:v,typeLines:[4,5,6,8],solution:v,hints:["Outer loop: for (int i = 1; i <= rows; i++) {","Inner loop: for (int j = 1; j <= i; j++) {  (j stops at i, so each row is longer)",'System.out.print(j + " "); inside, and System.out.println(); after the inner loop ends the row.'],tests:[{expect:`1
1 2
1 2 3
1 2 3 4`}],requires:[{re:/j\s*<=\s*i/,msg:"The inner loop must run up to i, so row i has i numbers."}]},pred:{id:"pred",kind:"predict",title:"Predict: a times table grid",task:e.jsxs(e.Fragment,{children:["Both loops run 3 times. Each item is ",e.jsx("code",{children:"i * j"}),". Write the three lines it prints (spaces between numbers)."]}),code:`public class Main {
    public static void main(String[] args) {
        for (int i = 1; i <= 3; i++) {
            for (int j = 1; j <= 3; j++) {
                System.out.print(i * j + " ");
            }
            System.out.println();
        }
    }
}`,hintCount:2,served:!0},fixFloyd:{id:"fixFloyd",kind:"fix",title:"Bug: Floyd's triangle",task:e.jsxs(e.Fragment,{children:["It should print Floyd's triangle with 3 rows: ",e.jsx("code",{children:"1"}),", ",e.jsx("code",{children:"2 3"}),", ",e.jsx("code",{children:"4 5 6"}),". javac stops first. Then every row restarts at 1: where should the counter be set?"]}),starter:`public class Main {
    public static void main(String[] args) {
        for (int i = 1; i <= 3; i++) {
            int num = 1;
            for (int j = 1; j <= i; j++) {
                System.out.print(num + " ");
                num++;
            }
            System.out.println()
        }
    }
}`,tests:[{expect:`1
2 3
4 5 6`},{hidden:!0,change:[["i <= 3","i <= 4"]]}],hintCount:3,served:!0},table:{id:"table",kind:"make",title:"Make: tables of 1 to 3",task:e.jsxs(e.Fragment,{children:["Print the first five multiples of 1, 2 and 3, one table per row: ",e.jsx("code",{children:"1 2 3 4 5"}),", then ",e.jsx("code",{children:"2 4 6 8 10"}),", then ",e.jsx("code",{children:"3 6 9 12 15"}),". The algorithm is in the comments."]}),starter:`public class Main {
    public static void main(String[] args) {
        // Step 1: for t = 1 to 3 (one row per table), repeat Steps 2 and 3
        // Step 2: for k = 1 to 5, print t * k and a space on the same line
        // Step 3: end the row
    }
}`,tests:[{expect:`1 2 3 4 5
2 4 6 8 10
3 6 9 12 15`}],hintCount:3,served:!0}},g=R,I=[{label:"The Need",kicker:"SHAPES FROM LOOPS",title:"One loop makes a column. What makes a triangle?",blocks:[e.jsx(u,{children:"Exam papers love patterns: triangles of stars, staircases of numbers. Try drawing a triangle with one loop, then with a loop inside a loop:"}),e.jsx(N,{}),e.jsxs(x,{children:["A pattern is rows of things. One loop decides ",e.jsx("strong",{children:"which row"}),"; a second loop inside it decides ",e.jsx("strong",{children:"what goes in that row"}),"."]})]},{label:"Nested Loops",kicker:"THE CLOCK",title:"A loop inside a loop",blocks:[e.jsxs(u,{children:["First a small tool: ",e.jsx("code",{children:"print"})," stays on the line, ",e.jsx("code",{children:"println"})," ends it. Patterns need both:"]}),e.jsx(O,{}),e.jsx(u,{children:"Now step through a triangle. Watch the inner loop run all its rounds for every single round of the outer loop:"}),e.jsx(A,{}),e.jsxs(w,{color:n.orange,icon:"⚠️",children:["The ",e.jsx("code",{children:"println()"})," goes ",e.jsx("strong",{children:"after"})," the inner loop's closing brace, still inside the outer loop. One line too high and every star sits on its own row."]}),e.jsxs(x,{children:["Rows: outer loop. Items in a row: inner loop. End of row: ",e.jsx("code",{children:"System.out.println();"})," between the two closing braces."]})]},{label:"Pattern Toolkit",kicker:"SAME SKELETON",title:"Change one thing, get a new pattern",blocks:[e.jsx(u,{children:"Every pattern below has the same two loops. Only the rule for row i changes: how many items, and what each item is. Switch patterns and rows:"}),e.jsx(E,{}),e.jsxs(w,{color:n.blue,icon:"🧭",children:["The four moves for any pattern: ",e.jsx("strong",{children:"decompose"})," it into rows; spot the ",e.jsx("strong",{children:"pattern"})," from row to row; ",e.jsx("strong",{children:"abstract"}),' it as "row i has ... items, each item is ..."; then the ',e.jsx("strong",{children:"algorithm"})," is the two loops."]}),e.jsx(x,{children:"Floyd's triangle needs one more variable, a counter that keeps counting across rows. Set it before the outer loop."})]},{label:"Code It",kicker:"HANDS ON",title:"Your patterns",blocks:[e.jsx(u,{children:"Four programs. Write the rule for row i first, then the loops."}),g.stair,g.pred,g.fixFloyd,g.table,e.jsx(x,{children:"Next, the capstone: you crack a problem yourself with all three tools: the accumulator, the prime flag and nested loops."})]}],$=[{q:"Outer loop i = 1 to 4, inner loop j = 1 to i. How many times does the inner body run in total?",options:["4","8","10","16"],served:!0},{q:"Where does System.out.println(); go in a pattern program?",options:["Inside the inner loop","After the inner loop, inside the outer loop","After the outer loop","Before the outer loop"],served:!0},{q:'Rule: "row i has the numbers 1 to i". Which inner loop?',options:["for (int j = 1; j <= 4; j++)","for (int j = 1; j <= i; j++)","for (int j = i; j <= 4; j++)","for (int j = 0; j < 4; j++)"],served:!0},{q:"In Floyd's triangle, why is int num = 1; written before the outer loop?",options:["It must count on across rows, not restart at 1 each row","Java requires it","To make it faster","So it can be printed"],served:!0}];function _(t){return e.jsx(C,{...t,unitId:"UnitCT1_3",crumb:"THINKING I › LESSON CT 1.3",title:"Patterns: Loops Inside Loops",sections:I,quiz:$,next:{title:"Lesson CT 1.4: Capstone: Crack It Yourself",text:"How many primes are there up to 50, and what do they add up to? You plan it, dry-run it and code it."}})}export{R as EXERCISES,_ as default};
