import{j as e,r as v}from"./index-bKGtgwdj.js";import{L as T,P as g,K as b,C as M,N as A}from"./Lesson-BnauvtxQ.js";import{T as t,M as f,t as x,C as y}from"./CodeExercise-Cgpj2cX0.js";import"./programs-BSGSBUqq.js";import"./grade-CIlBGfYX.js";const C=(s,l=t.navy)=>({padding:"7px 13px",borderRadius:999,cursor:"pointer",fontFamily:"inherit",fontSize:13.5,border:`1.5px solid ${s?l:t.border}`,background:s?l:t.card,color:s?"#fff":t.slate}),R=["Anu","Ravi","Meera","Kabir"],k=["Java","Maths","Physics"],E=[[78,90,87],[95,74,59],[91,88,94],[45,62,70]],F=[["String[] names, subjects","an array of Strings, not just ints","Lesson 7.1"],["int[][] marks","one row per student, one column per subject","Lesson 7.4"],["Row total and average","sum along a row, cast before dividing","Lesson 7.2"],["Topper","largest total, and remember WHO","Lesson 7.2"],["Best in each subject","walk DOWN a column: loops swapped","New today"],["Pass or fail","every subject ≥ 40: a flag + break","Lessons 6.5, 7.3"]];function P(){const[s,l]=v.useState({});return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:{border:`1.5px solid ${t.amber}`,background:x(t.amber,"12"),borderRadius:12,padding:"10px 14px",fontSize:14.5,marginBottom:10,lineHeight:1.6},children:[e.jsx("span",{style:{fontFamily:f,fontSize:11,color:t.bronze,letterSpacing:1.2},children:"THE SPEC"}),e.jsx("br",{}),"The class teacher has a marks sheet: 4 students × 3 subjects. She wants each student's ",e.jsx("strong",{children:"total and average"}),", the ",e.jsx("strong",{children:"topper"}),", the ",e.jsx("strong",{children:"best score in each subject"})," and who got it, and ",e.jsx("strong",{children:"pass / fail"})," (pass = 40 or more in every subject)."]}),e.jsx("div",{style:{fontSize:13.5,color:t.slate,marginBottom:6},children:"Tick each tool you already have:"}),F.map(([d,i,h],c)=>e.jsxs("label",{style:{display:"flex",gap:10,alignItems:"center",padding:"7px 10px",border:`1px solid ${s[c]?t.green:t.border}`,borderRadius:9,marginBottom:5,background:s[c]?x(t.green,"08"):t.card,cursor:"pointer"},children:[e.jsx("input",{type:"checkbox",checked:!!s[c],onChange:()=>l({...s,[c]:!s[c]}),style:{accentColor:t.green,width:17,height:17}}),e.jsx("span",{style:{fontFamily:y,fontSize:13.5,flex:"0 0 210px"},children:d}),e.jsx("span",{style:{fontSize:13.5,color:t.slate,flex:1},children:i}),e.jsx("span",{style:{fontFamily:f,fontSize:11,color:h==="New today"?t.amber:t.bronze},children:h})]},d))]})}const j=[{t:"v1: totals",why:"Row by row: the outer loop picks a student, the inner loop adds that student's subjects. Reset total for each student.",code:`for (int s = 0; s < marks.length; s++) {
    int total = 0;
    for (int j = 0; j < marks[s].length; j++) {
        total += marks[s][j];
    }
    double avg = (double) total / marks[s].length;
    System.out.println(names[s] + ": " + total + " (" + avg + ")");
}`},{t:"v2: + topper",why:"Keep two things from the loop: the best total so far and the index of who scored it. names[best] turns the index back into a name.",code:`int best = 0, bestTotal = -1;
for (int s = 0; s < marks.length; s++) {
    int total = 0;
    for (int j = 0; j < marks[s].length; j++) total += marks[s][j];
    if (total > bestTotal) {
        bestTotal = total;
        best = s;
    }
}
System.out.println("Topper: " + names[best] + " with " + bestTotal);`},{t:"v3: + subject best",why:"Swap the loops: the OUTER loop picks a subject (column), the inner loop walks down the students. Same max-with-position idea.",code:`for (int j = 0; j < subjects.length; j++) {
    int who = 0;
    for (int s = 1; s < marks.length; s++) {
        if (marks[s][j] > marks[who][j]) who = s;
    }
    System.out.println(subjects[j] + ": " + marks[who][j] + " by " + names[who]);
}`}];function I(){const[s,l]=v.useState(0);return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsx("div",{style:{display:"flex",gap:6,marginBottom:8,flexWrap:"wrap"},children:j.map((d,i)=>e.jsx("button",{onClick:()=>l(i),style:C(s===i,t.blue),children:d.t},d.t))}),e.jsx(M,{code:j[s].code}),e.jsx(A,{color:t.purple,icon:"💡",children:j[s].why})]})}function B(){const[s,l]=v.useState(E.map(a=>[...a])),d=(a,n,o)=>{const r=s.map(p=>[...p]);r[a][n]=Math.max(0,Math.min(100,Math.trunc(+o)||0)),l(r)},i=s.map(a=>a.reduce((n,o)=>n+o,0)),h=i.indexOf(Math.max(...i)),c=k.map((a,n)=>{let o=0;for(let r=1;r<s.length;r++)s[r][n]>s[o][n]&&(o=r);return o}),S={padding:"6px 8px",background:t.deep,border:`1px solid ${t.border}`,fontSize:12.5,textAlign:"left"},u={padding:"4px 8px",border:`1px solid ${t.border}`,fontFamily:y,fontSize:14};return e.jsxs("div",{style:{margin:"6px 0 10px",overflowX:"auto"},children:[e.jsxs("table",{style:{borderCollapse:"collapse",minWidth:520},children:[e.jsx("thead",{children:e.jsx("tr",{children:["names[s]",...k.map((a,n)=>`${a} [${n}]`),"Total","Average","Result"].map(a=>e.jsx("th",{style:S,children:a},a))})}),e.jsx("tbody",{children:s.map((a,n)=>{const o=a.every(r=>r>=40);return e.jsxs("tr",{style:{background:n===h?x(t.amber,"1C"):t.card},children:[e.jsxs("td",{style:{...u,fontWeight:700},children:[n===h?"👑 ":"",R[n]]}),a.map((r,p)=>e.jsx("td",{style:{...u,background:c[p]===n?x(t.green,"1C"):"transparent"},children:e.jsx("input",{type:"number",value:r,onChange:w=>d(n,p,w.target.value),style:{width:54,padding:"3px 5px",fontFamily:y,fontSize:14,border:`1.5px solid ${r<40?t.red:t.border}`,borderRadius:6,background:t.codeBg,color:t.text}})},p)),e.jsx("td",{style:{...u,fontWeight:700},children:i[n]}),e.jsx("td",{style:u,children:(i[n]/a.length).toFixed(2)}),e.jsx("td",{style:{...u,color:o?t.green:t.red,fontWeight:700},children:o?"PASS":"FAIL"})]},n)})})]}),e.jsx("div",{style:{fontSize:13.5,color:t.slate,marginTop:8},children:"Change any mark. 👑 = topper (largest total). Green cell = best in that subject. A mark below 40 turns the result to FAIL. Try giving Kabir 100 in every subject, or Meera 39 in Physics."})]})}const O={totals:{id:"totals",kind:"make",title:"Step 1: totals and averages",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," from a table of marks (one row per student, one column per subject), work out each student's total and average. For each student print ",e.jsx("code",{children:"Anu: 255 (85.0)"}),": name, total, and average in brackets. Four lines."]}),starter:`public class Main {
    public static void main(String[] args) {
        String[] names = {"Anu", "Ravi", "Meera", "Kabir"};
        String[] subjects = {"Java", "Maths", "Physics"};
        int[][] marks = {
            {78, 90, 87},
            {95, 74, 59},
            {91, 88, 94},
            {45, 62, 70}
        };
        // one line per student
    }
}`,tests:[{expect:`Anu: 255 (85.0)
Ravi: 228 (76.0)
Meera: 273 (91.0)
Kabir: 177 (59.0)`},{hidden:!0,change:[["{78, 90, 87}","{78, 90, 88}"],["{45, 62, 70}","{100, 99, 98}"]]}],hintCount:3,served:!0},topper:{id:"topper",kind:"make",title:"Step 2: the topper",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," find the student with the largest total in the marks table. Print ",e.jsx("code",{children:"Topper: Meera with 273"}),"."]}),starter:`public class Main {
    public static void main(String[] args) {
        String[] names = {"Anu", "Ravi", "Meera", "Kabir"};
        String[] subjects = {"Java", "Maths", "Physics"};
        int[][] marks = {
            {78, 90, 87},
            {95, 74, 59},
            {91, 88, 94},
            {45, 62, 70}
        };
        int best = 0, bestTotal = -1;
        // find the largest total and remember who
    }
}`,tests:[{expect:"Topper: Meera with 273"},{hidden:!0,change:[["{45, 62, 70}","{99, 99, 99}"]]}],hintCount:3,served:!0},subjBest:{id:"subjBest",kind:"make",title:"Step 3: best in each subject",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," find the best mark in each subject and who scored it. Walk ",e.jsx("strong",{children:"down"})," each column. For each subject print ",e.jsx("code",{children:"Java: 95 by Ravi"}),", then Maths, then Physics."]}),starter:`public class Main {
    public static void main(String[] args) {
        String[] names = {"Anu", "Ravi", "Meera", "Kabir"};
        String[] subjects = {"Java", "Maths", "Physics"};
        int[][] marks = {
            {78, 90, 87},
            {95, 74, 59},
            {91, 88, 94},
            {45, 62, 70}
        };
        // outer loop: subjects; inner loop: students
    }
}`,tests:[{expect:`Java: 95 by Ravi
Maths: 90 by Anu
Physics: 94 by Meera`},{hidden:!0,change:[["{45, 62, 70}","{96, 62, 97}"]]}],hintCount:3,served:!0},fixAvg:{id:"fixAvg",kind:"fix",title:"Bug: subject averages",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," find the class average of each subject (an average down each column). It should print ",e.jsx("code",{children:"Java average: 77.25"}),", ",e.jsx("code",{children:"Maths average: 78.5"}),", ",e.jsx("code",{children:"Physics average: 77.5"}),". It crashes, and after that the decimals vanish."]}),starter:`public class Main {
    public static void main(String[] args) {
        String[] names = {"Anu", "Ravi", "Meera", "Kabir"};
        String[] subjects = {"Java", "Maths", "Physics"};
        int[][] marks = {
            {78, 90, 87},
            {95, 74, 59},
            {91, 88, 94},
            {45, 62, 70}
        };
        for (int j = 0; j < marks.length; j++) {
            int sum = 0;
            for (int s = 0; s < marks.length; s++) {
                sum += marks[s][j];
            }
            double avg = sum / marks.length;
            System.out.println(subjects[j] + " average: " + avg);
        }
    }
}`,tests:[{expect:`Java average: 77.25
Maths average: 78.5
Physics average: 77.5`},{hidden:!0,change:[["{45, 62, 70}","{46, 62, 71}"]]}],hintCount:2,served:!0},passFail:{id:"passFail",kind:"make",title:"Challenge: pass or fail",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," decide for each student whether they passed: a student fails if ",e.jsx("strong",{children:"any"})," subject is below 40. Change Kabir's Java mark to ",e.jsx("code",{children:"35"})," in the array. Then, for each student, print ",e.jsx("code",{children:"Anu: PASS"})," or ",e.jsx("code",{children:"Kabir: FAIL"}),". Use a ",e.jsx("code",{children:"boolean"})," flag and ",e.jsx("code",{children:"break"}),"."]}),starter:`public class Main {
    public static void main(String[] args) {
        String[] names = {"Anu", "Ravi", "Meera", "Kabir"};
        String[] subjects = {"Java", "Maths", "Physics"};
        int[][] marks = {
            {78, 90, 87},
            {95, 74, 59},
            {91, 88, 94},
            {45, 62, 70}
        };
        // set marks[3][0] = 35; then a flag per student
    }
}`,tests:[{expect:`Anu: PASS
Ravi: PASS
Meera: PASS
Kabir: FAIL`},{hidden:!0,change:[["{95, 74, 59}","{95, 39, 40}"]]}],hintCount:3,served:!0}},m=O,N=[{label:"The Mission",kicker:"CAPSTONE",title:"The class marks register",blocks:[e.jsx(g,{children:"Everything from Module 7 in one real program. First, the spec and the tools you'll need:"}),e.jsx(P,{}),e.jsxs(b,{children:["Two parallel arrays share an index: ",e.jsx("code",{children:"names[s]"})," and ",e.jsx("code",{children:"marks[s]"})," are the same student. That's how a number turns back into a name."]})]},{label:"Build in Steps",kicker:"ONE IDEA AT A TIME",title:"Three versions",blocks:[e.jsx(g,{children:"Don't write it all at once. Each version adds one idea to the last:"}),e.jsx(I,{}),e.jsx(b,{children:"Row-wise (per student): outer loop = rows. Column-wise (per subject): outer loop = columns. Same grid, loops swapped."})]},{label:"Play It",kicker:"THE FINISHED PROGRAM",title:"Your register, live",blocks:[e.jsx(g,{children:"This is what your program computes. Edit the marks and watch every answer update:"}),e.jsx(B,{}),e.jsxs(b,{children:["A program built on ",e.jsx("code",{children:".length"})," works for any class size: add a fifth student row and a fifth name, and nothing else changes."]})]},{label:"Code It",kicker:"BUILD IT",title:"Write the register",blocks:[e.jsx(g,{children:"Same data in every exercise. Build it step by step, then take the challenge."}),m.totals,m.topper,m.subjBest,m.fixAvg,m.passFail,e.jsx(b,{children:'You can store, walk, search, sort and summarise a whole class. Next: the Module 7 Theory Corner, with the exam answer "Describe arrays and their types".'})]}],z=[{q:"names[2] and marks[2] refer to…",options:["Different students","The same student: the arrays share the index","The third subject","Nothing, it's a compile error"],served:!0},{q:"To find each SUBJECT's highest mark, the outer loop should run over…",options:["Students (rows)","Subjects (columns)","Both at once","It doesn't matter"],served:!0},{q:"Why is int total = 0; inside the outer loop?",options:["So each student's total starts from 0","Java requires it","To make it faster","So it can be printed"],served:!0},{q:"The marks sheet gets a 5th student. What must change in a program built on .length?",options:["Every loop","Only the arrays: add a name and a row","The averages formula","Nothing works any more"],served:!0}];function W(s){return e.jsx(T,{...s,unitId:"Unit7_6",crumb:"MODULE 7 › LESSON 7.6",title:"Capstone: The Marks Register",sections:N,quiz:z,next:{title:"Module 7 Theory Corner",text:'"Describe arrays and their types", 1-D vs 2-D, C arrays vs Java arrays: the exam answers, part by part.'}})}export{O as EXERCISES,W as default};
