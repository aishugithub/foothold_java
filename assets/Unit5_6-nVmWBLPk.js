import{j as t,r as a}from"./index-bKGtgwdj.js";import{L as z,P as u,K as h,N as y,C as D}from"./Lesson-BnauvtxQ.js";import{T as e,M as w,t as F,C as T}from"./CodeExercise-Cgpj2cX0.js";import"./programs-BSGSBUqq.js";import"./grade-CIlBGfYX.js";const E=(n,o=e.navy)=>({padding:"7px 13px",borderRadius:999,cursor:"pointer",fontFamily:"inherit",fontSize:13.5,border:`1.5px solid ${n?o:e.border}`,background:n?o:e.card,color:n?"#fff":e.slate}),N=[["Cost of 2 dosas and 3 coffees","*  and  +","Lesson 5.1",e.blue],["5% GST in whole rupees","* then / (int division)","Lessons 5.1, 5.5",e.blue],["Is the bill at least ₹200, and are you a student?",">=  and  &&","Lesson 5.3",e.green],["10% off if so, otherwise nothing","? :","Lesson 5.4",e.purple],["Take the discount off the total","-=","Lesson 5.2",e.teal],["Each friend's share, and the coins left over","/  and  %","Lesson 5.1",e.orange]];function O(){const[n,o]=a.useState({});return t.jsxs("div",{style:{margin:"6px 0 10px"},children:[t.jsxs("div",{style:{border:`1.5px solid ${e.amber}`,background:F(e.amber,"12"),borderRadius:12,padding:"10px 14px",fontSize:14.5,marginBottom:10,color:e.slate,lineHeight:1.6},children:[t.jsx("span",{style:{fontFamily:w,fontSize:11,color:e.bronze,letterSpacing:1.2},children:"THE MISSION"}),t.jsx("br",{}),"The college canteen wants a billing program. It adds up the order, adds 5% GST, gives students 10% off bills of ₹200 or more, and splits the payable amount fairly between friends, saying how many rupees are left over."]}),t.jsx("div",{style:{display:"grid",gap:6},children:N.map(([r,i,l,f],s)=>t.jsxs("label",{style:{display:"flex",alignItems:"center",gap:10,border:`1px solid ${n[s]?e.green:e.border}`,borderRadius:10,background:e.card,padding:"8px 12px",cursor:"pointer",flexWrap:"wrap"},children:[t.jsx("input",{type:"checkbox",checked:!!n[s],onChange:()=>o({...n,[s]:!n[s]}),style:{accentColor:e.green,width:17,height:17}}),t.jsx("span",{style:{flex:"1 1 220px",fontSize:14.5},children:r}),n[s]?t.jsxs(t.Fragment,{children:[t.jsx("span",{style:{fontFamily:T,fontSize:13.5,color:f,fontWeight:700},children:i}),t.jsx("span",{style:{fontFamily:w,fontSize:11,color:e.bronze},children:l})]}):t.jsx("span",{style:{fontSize:12.5,color:e.muted},children:"which operator? tick to check"})]},s))})]})}const p=[{t:"v1: the order",note:"Start with arithmetic only: multiply each price by its quantity, add them up.",code:`int dosa = 60;
int coffee = 25;
int subtotal = dosa * 2 + coffee * 3;
System.out.println("Subtotal: " + subtotal);`},{t:"v2: add GST",note:"Multiply before dividing, or int division eats the GST (5 / 100 is 0). Precedence does the rest.",code:`int dosa = 60;
int coffee = 25;
int subtotal = dosa * 2 + coffee * 3;
int gst = subtotal * 5 / 100;
int total = subtotal + gst;
System.out.println("Subtotal: " + subtotal);
System.out.println("GST: " + gst);
System.out.println("Total: " + total);`},{t:"v3: discount and split",note:"A boolean asks the question, the ternary picks the discount, -= takes it off, and / with % shares the bill.",code:`int dosa = 60;
int coffee = 25;
int friends = 3;
boolean student = true;

int subtotal = dosa * 2 + coffee * 3;
int gst = subtotal * 5 / 100;
int total = subtotal + gst;

boolean eligible = student && total >= 200;
int discount = eligible ? total / 10 : 0;
total -= discount;

System.out.println("Total: " + total);
System.out.println("Discount: " + discount);
System.out.println("Each pays: " + total / friends);
System.out.println("Left over: " + total % friends);`}];function B(){const[n,o]=a.useState(0);return t.jsxs("div",{style:{margin:"6px 0 10px"},children:[t.jsx("div",{style:{display:"flex",gap:6,flexWrap:"wrap",marginBottom:10},children:p.map((r,i)=>t.jsx("button",{onClick:()=>o(i),style:E(n===i,e.blue),children:r.t},i))}),t.jsx(y,{color:e.blue,icon:"➕",children:p[n].note}),t.jsx("div",{style:{marginTop:10},children:t.jsx(D,{title:`inside main (${p[n].t})`,code:p[n].code})})]})}function R(){const[n,o]=a.useState(2),[r,i]=a.useState(3),[l,f]=a.useState(3),[s,C]=a.useState(!0),b=60*n+25*r,j=Math.trunc(b*5/100),d=b+j,c=s&&d>=200,S=c?Math.trunc(d/10):0,x=d-S,g=(M,v,L,I,q)=>t.jsxs("label",{style:{fontSize:13.5,color:e.slate},children:[M,": ",t.jsx("strong",{style:{color:e.navy},children:v}),t.jsx("input",{type:"range",min:I,max:q,value:v,onChange:G=>L(+G.target.value),style:{display:"block",width:200,accentColor:e.blue}})]});return t.jsxs("div",{style:{margin:"6px 0 10px",display:"grid",gridTemplateColumns:"minmax(230px, 1fr) minmax(260px, 1fr)",gap:16},children:[t.jsxs("div",{style:{display:"grid",gap:8,alignContent:"start"},children:[g("🥞 dosas (₹60)",n,o,0,6),g("☕ coffees (₹25)",r,i,0,8),g("👥 friends",l,f,1,6),t.jsxs("button",{onClick:()=>C(!s),style:{...E(s,e.green),width:"fit-content"},children:["boolean student = ",String(s),";"]})]}),t.jsxs("div",{children:[t.jsxs("div",{style:{background:e.termBg,color:e.termText,fontFamily:T,fontSize:13.5,borderRadius:10,padding:"12px 14px",whiteSpace:"pre",lineHeight:1.7,overflowX:"auto"},children:[`Subtotal: ${b}
GST: ${j}
`,t.jsx("span",{style:{color:c?"#9BE3BC":e.termText},children:`Discount: ${S}
`}),`Total: ${x}
Each pays: ${Math.trunc(x/l)}
Left over: ${x%l}`]}),t.jsxs("div",{style:{fontSize:12.5,color:e.muted,marginTop:8,lineHeight:1.6},children:["eligible = student && ",d," >= 200 → ",t.jsx("strong",{style:{color:c?e.green:e.red},children:String(c)}),". Try: 1 dosa + 1 coffee (too small for a discount), then switch student off."]})]})]})}const k=`public class Main {
    public static void main(String[] args) {
        int dosa = 60;
        int coffee = 25;
        int subtotal = dosa * 2 + coffee * 3;
        int gst = subtotal * 5 / 100;
        int total = subtotal + gst;
        System.out.println("Subtotal: " + subtotal);
        System.out.println("GST: " + gst);
        System.out.println("Total: " + total);
    }
}`,$={v2:{id:"v2",kind:"type",title:"Version 2: subtotal and GST",task:t.jsx(t.Fragment,{children:"Type it and press ▶ Run. 2 dosas and 3 coffees come to 195; 5% of that, in whole rupees, is 9."}),show:k,typeLines:[2,5,6,7],solution:k,hints:["subtotal = dosa * 2 + coffee * 3: the * are done before the +.","gst = subtotal * 5 / 100: multiply first (975), then divide (9)."],tests:[{expect:`Subtotal: 195
GST: 9
Total: 204`}],requires:[{re:/subtotal\s*\*\s*5\s*\/\s*100/,msg:"Work out GST as subtotal * 5 / 100."}]},fix3:{id:"fix3",kind:"fix",title:"Version 3: four bugs",task:t.jsxs(t.Fragment,{children:["With 2 dosas, 3 coffees, a student and 3 friends, the bill should print ",t.jsx("code",{children:"Total: 184"}),", ",t.jsx("code",{children:"Discount: 20"}),", ",t.jsx("code",{children:"Each pays: 61"}),", ",t.jsx("code",{children:"Left over: 1"}),". javac rejects two lines, and two more give wrong numbers."]}),starter:`public class Main {
    public static void main(String[] args) {
        int dosa = 60;
        int coffee = 25;
        int friends = 3;
        boolean student = true;

        int subtotal = dosa * 2 + coffee * 3;
        int gst = 5 / 100 * subtotal;
        int total = subtotal + gst;

        boolean eligible = student & total => 200;
        int discount = eligible ? total / 10 0;
        total -= discount;

        System.out.println("Total: " + total);
        System.out.println("Discount: " + discount);
        System.out.println("Each pays: " + total / friends);
        System.out.println("Left over: " + total / friends);
    }
}`,tests:[{expect:`Total: 184
Discount: 20
Each pays: 61
Left over: 1`},{hidden:!0,change:[["student = true","student = false"],["friends = 3","friends = 4"]]},{hidden:!0,change:[["dosa = 60","dosa = 75"]]}],hintCount:4,served:!0},own:{id:"own",kind:"make",title:"Make: your own canteen",task:t.jsxs(t.Fragment,{children:["Write your own bill with ",t.jsx("strong",{children:"three"})," menu items (your prices and quantities), 5% GST, a student discount using a ",t.jsx("code",{children:"boolean"})," with ",t.jsx("code",{children:"&&"})," and a ternary ",t.jsx("code",{children:"? :"}),", and a split between friends with ",t.jsx("code",{children:"/"})," and ",t.jsx("code",{children:"%"}),". Print at least the total, the discount, each share and the left over."]}),starter:`public class Main {
    public static void main(String[] args) {
        // three items with prices, friends, student

        // subtotal, gst, total

        // eligible, discount, total -= discount

        // print total, discount, share, left over
    }
}`,tests:[{}],hintCount:3,served:!0}},m=$,P=[{label:"The Mission",kicker:"CAPSTONE",title:"The canteen bill",blocks:[t.jsx(u,{children:"Everything from Module 5 in one program. Plan first: which operator does each part need? Think, then tick to check."}),t.jsx(O,{}),t.jsxs(h,{children:['Before you code, turn each sentence of the problem into one operator. "At least" is ',t.jsx("code",{children:">="}),', "and" is ',t.jsx("code",{children:"&&"}),', "left over" is ',t.jsx("code",{children:"%"}),"."]})]},{label:"Build in Steps",kicker:"ONE IDEA AT A TIME",title:"Three versions",blocks:[t.jsx(u,{children:"Each version adds one idea to the one before:"}),t.jsx(B,{}),t.jsxs(h,{children:["v1 ",t.jsx("strong",{children:"computes"}),", v2 respects ",t.jsx("strong",{children:"precedence"}),", v3 ",t.jsx("strong",{children:"asks a question"})," and ",t.jsx("strong",{children:"chooses"}),"."]})]},{label:"Play It",kicker:"THE FINISHED PROGRAM",title:"Run the canteen",blocks:[t.jsx(u,{children:"The v3 program, live. Change the order and watch every line of output follow the operators:"}),t.jsx(R,{}),t.jsxs(y,{color:e.purple,icon:"💡",children:["The discount appears only when both sides of ",t.jsx("code",{children:"&&"})," are true. Drop below ₹200 or switch ",t.jsx("code",{children:"student"})," off and the ternary picks 0."]}),t.jsx(h,{children:"One program, every operator family: arithmetic, assignment, relational, logical, ternary. Precedence makes the GST line work without brackets."})]},{label:"Code It",kicker:"HANDS ON",title:"Build it yourself",blocks:[t.jsx(u,{children:"Three programs: type v2, fix v3, then make your own."}),m.v2,m.fix3,m.own,t.jsxs(y,{color:e.blue,icon:"🚀",children:["Challenge upgrades: round each share ",t.jsx("em",{children:"up"})," so nobody is short, with ",t.jsx("code",{children:"(total + friends - 1) / friends"}),"; or give 15% off instead when the bill is over ₹500, with a nested ternary."]}),t.jsxs(h,{children:["Your program can compute and choose a value. Module 6 lets it choose whole blocks of code with ",t.jsx("code",{children:"if"})," and ",t.jsx("code",{children:"switch"}),", and repeat them with loops."]})]}],W=[{q:"subtotal = 195. What is subtotal * 5 / 100 in int arithmetic?",options:["9.75","9","10","0"],served:!0},{q:"Why does 5 / 100 * subtotal give 0?",options:["Precedence puts * first","5 / 100 is int division, so it is 0 before the multiply","GST cannot be an int","subtotal is 0"],served:!0},{q:"student = true, total = 190. What is student && total >= 200?",options:["true","false","190","Compile error"],served:!0},{q:"total = 184, friends = 3. Each share and the left over are…",options:["61 and 1","61.33 and 0","62 and 2","61 and 0"],served:!0}];function K(n){return t.jsx(z,{...n,unitId:"Unit5_6",crumb:"MODULE 5 › LESSON 5.6",title:"Capstone: The Canteen Bill",sections:P,quiz:W,next:{title:"Module 5 Theory Corner",text:'"List and explain the various types of operators with an example": the exam answer, part by part.'}})}export{$ as EXERCISES,K as default};
