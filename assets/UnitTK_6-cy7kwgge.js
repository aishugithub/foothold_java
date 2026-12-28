import{j as e,r as y}from"./index-bKGtgwdj.js";import{L as D,P as u,K as g,N as j,b as T}from"./Lesson-BnauvtxQ.js";import{T as t,M as L,C as p,t as A}from"./CodeExercise-Cgpj2cX0.js";import"./programs-BSGSBUqq.js";import"./grade-CIlBGfYX.js";const C=(n,i=t.navy)=>({padding:"7px 13px",borderRadius:999,cursor:"pointer",fontFamily:"inherit",fontSize:13.5,border:`1.5px solid ${n?i:t.border}`,background:n?i:t.card,color:n?"#fff":t.slate}),N={fontFamily:p,fontVariantLigatures:"none",fontSize:13,background:t.codeBg,border:`1px solid ${t.border}`,borderRadius:10,padding:"8px 12px",margin:"8px 0",lineHeight:1.6,overflowX:"auto",whiteSpace:"pre"},E=n=>({background:t.termBg,color:n?t.termErr:t.termText,fontFamily:p,fontSize:13,borderRadius:8,padding:"8px 12px",whiteSpace:"pre-wrap"}),k=[['Read a whole line such as "pen 2 12.50"',"sc.nextLine()","Lesson 7.0"],["Stop when the user types done, Done or DONE","equalsIgnoreCase","Lesson TK.2"],["Cut the line at its spaces","trim, indexOf, substring","Lesson TK.2"],['Turn "2" into the number 2',"Integer.parseInt","Lesson TK.1"],["Keep 12.50 exact and multiply it","BigDecimal, multiply, add","Lesson TK.4"],["Remember every item, however many","ArrayList","Lesson TK.5"],["Round the bill to whole rupees","Math.round","Lesson TK.3"]];function q(){const[n,i]=y.useState({}),r=Object.values(n).filter(Boolean).length;return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsx("div",{style:{...E(!1),marginBottom:10},children:`Item (or done): pen 2 12.50
Item (or done): notebook 3 45.25
Item (or done): eraser 1 5
Item (or done): done
PEN: 25.00
NOTEBOOK: 135.75
ERASER: 5
Items: 3
Total: 165.75
Pay (rounded): 166`}),e.jsxs("div",{style:{fontFamily:L,fontSize:11,color:t.bronze,letterSpacing:1.2,marginBottom:6},children:["WHAT THE PROGRAM NEEDS: TICK WHAT YOU KNOW (",r," / ",k.length,")"]}),e.jsx("div",{style:{display:"grid",gap:5},children:k.map(([o,c,l],d)=>e.jsxs("label",{style:{display:"flex",gap:10,alignItems:"center",flexWrap:"wrap",border:`1.5px solid ${n[d]?t.green:t.border}`,borderRadius:8,padding:"6px 10px",background:n[d]?A(t.green,"08"):t.card,cursor:"pointer"},children:[e.jsx("input",{type:"checkbox",checked:!!n[d],onChange:()=>i({...n,[d]:!n[d]})}),e.jsx("span",{style:{flex:"1 1 230px",fontSize:14},children:o}),e.jsx("code",{style:{fontFamily:p,fontSize:13,color:t.blue},children:c}),e.jsx("span",{style:{fontSize:12,color:t.muted,minWidth:80},children:l})]},d))})]})}const S=[{name:"1. One line, cut up",why:"Start small: read ONE line and cut it into its three parts. Print them to check the cuts.",code:`String line = sc.nextLine().trim();       // "pen 2 12.50"
int sp = line.indexOf(' ');                // 3
String name = line.substring(0, sp);       // "pen"
String rest = line.substring(sp + 1).trim();   // "2 12.50"
int sp2 = rest.indexOf(' ');               // 1
int qty = Integer.parseInt(rest.substring(0, sp2));                // 2
BigDecimal price = new BigDecimal(rest.substring(sp2 + 1).trim());  // 12.50`},{name:"2. Many lines, until done",why:"Wrap step 1 in while (true) and break on done (Lesson 6.5). Each line's cost goes into a list, because we don't know how many lines will come.",code:`ArrayList<String> items = new ArrayList<>();
ArrayList<BigDecimal> costs = new ArrayList<>();
while (true) {
    System.out.print("Item (or done): ");
    String line = sc.nextLine().trim();
    if (line.equalsIgnoreCase("done")) {
        break;
    }
    // ... step 1 cuts the line ...
    items.add(name.toUpperCase());
    costs.add(price.multiply(BigDecimal.valueOf(qty)));
}`},{name:"3. The bill",why:"Walk both lists with one index: items.get(i) and costs.get(i) belong together. Add the costs with BigDecimal, then round only at the very end, for the cash till.",code:`BigDecimal total = BigDecimal.ZERO;
for (int i = 0; i < items.size(); i++) {
    System.out.println(items.get(i) + ": " + costs.get(i));
    total = total.add(costs.get(i));
}
System.out.println("Total: " + total);
long rounded = Math.round(total.doubleValue());`}];function K(){const[n,i]=y.useState(0);return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsx("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:S.map((r,o)=>e.jsx("button",{onClick:()=>i(o),style:C(n===o,t.blue),children:r.name},o))}),e.jsx("div",{style:{fontSize:14,color:t.slate,margin:"10px 0 4px"},children:S[n].why}),e.jsx("div",{style:N,children:S[n].code})]})}function R(n){const i=/^(\d+)(?:\.(\d{1,2}))?$/.exec(n);return i?{c:Number(i[1])*100+Number((i[2]||"").padEnd(2,"0")),scale:(i[2]||"").length}:null}function I(n,i){const r=Math.floor(n/100),o=String(n%100).padStart(2,"0");return i===0?String(r):i===1?`${r}.${o[0]}`:`${r}.${o}`}function M(){const[n,i]=y.useState(["pen 2 12.50","notebook 3 45.25"]),[r,o]=y.useState("eraser 1 5"),c=[];let l=null;for(const s of n){const a=s.trim(),x=a.indexOf(" ");if(x<0){l=`StringIndexOutOfBoundsException: no space in "${a}"`;break}const m=a.slice(x+1).trim(),h=m.indexOf(" ");if(h<0){l=`StringIndexOutOfBoundsException: no second space in "${a}"`;break}const b=m.slice(0,h),f=R(m.slice(h+1).trim());if(!/^\d+$/.test(b)){l=`NumberFormatException: For input string: "${b}"`;break}if(!f){l=`NumberFormatException: "${m.slice(h+1).trim()}" is not a price (use digits and at most 2 decimals here)`;break}c.push({name:a.slice(0,x).toUpperCase(),c:f.c*Number(b),scale:f.scale})}const d=c.reduce((s,a)=>s+a.c,0),B=Math.max(0,...c.map(s=>s.scale)),w=()=>{r.trim()&&(i([...n,r]),o(""))};return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap",alignItems:"center"},children:[e.jsx("span",{style:{fontFamily:p},children:"Item (or done):"}),e.jsx("input",{value:r,onChange:s=>o(s.target.value),onKeyDown:s=>s.key==="Enter"&&w(),placeholder:"ruler 4 7.5",style:{fontFamily:p,fontSize:14,padding:"4px 8px",borderRadius:6,border:`1.5px solid ${t.blue}`,width:190}}),e.jsx("button",{onClick:w,style:T(t.navy,"#fff"),children:"Enter"}),e.jsx("button",{onClick:()=>i([]),style:T(t.card,t.navy),children:"Clear"})]}),e.jsxs("div",{style:{...E(!!l),marginTop:10},children:[n.map((s,a)=>e.jsxs("div",{children:["Item (or done): ",e.jsx("span",{style:{color:t.termIn},children:s})]},a)),e.jsxs("div",{children:["Item (or done): ",e.jsx("span",{style:{color:t.termIn},children:"done"})]}),l?e.jsxs("div",{style:{color:t.termErr},children:['Exception in thread "main" java.lang.',l]}):e.jsxs(e.Fragment,{children:[c.map((s,a)=>e.jsxs("div",{children:[s.name,": ",I(s.c,s.scale)]},a)),e.jsxs("div",{children:["Items: ",c.length]}),e.jsxs("div",{children:["Total: ",I(d,B)]}),e.jsxs("div",{children:["Pay (rounded): ",Math.floor(d/100+.5)]})]})]}),e.jsx("div",{style:{fontSize:13.5,color:t.slate,marginTop:8},children:'Try a price with one decimal (7.5), an item typed with extra spaces, or "pen two 5": what does the real program do with that?'})]})}const O=`import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        ArrayList<String> items = new ArrayList<>();
        ArrayList<BigDecimal> costs = new ArrayList<>();
        while (true) {
            System.out.print("Item (or done): ");
            String line = sc.nextLine().trim();
            if (line.equalsIgnoreCase("done")) {
                break;
            }
            int sp = line.indexOf(' ');
            String name = line.substring(0, sp);
            String rest = line.substring(sp + 1).trim();
            int sp2 = rest.indexOf(' ');
            int qty = Integer.parseInt(rest.substring(0, sp2));
            BigDecimal price = new BigDecimal(rest.substring(sp2 + 1).trim());
            items.add(name.toUpperCase());
            costs.add(price.multiply(BigDecimal.valueOf(qty)));
        }
        BigDecimal total = BigDecimal.ZERO;
        for (int i = 0; i < items.size(); i++) {
            System.out.println(items.get(i) + ": " + costs.get(i));
            total = total.add(costs.get(i));
        }
        System.out.println("Items: " + items.size());
        System.out.println("Total: " + total);
        long rounded = Math.round(total.doubleValue());
        System.out.println("Pay (rounded): " + rounded);
    }
}`,P=`Item (or done): pen 2 12.50
Item (or done): notebook 3 45.25
Item (or done): eraser 1 5
Item (or done): done
PEN: 25.00
NOTEBOOK: 135.75
ERASER: 5
Items: 3
Total: 165.75
Pay (rounded): 166`,z={shopTyped:{id:"shopTyped",kind:"type",title:"The Stationery Shop Bill",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," read shopping lines such as ",e.jsx("code",{children:"pen 2 12.50"})," (item, how many, price each) until the user types done, then print each item's cost, the number of items, the exact total and the total rounded to whole rupees. When you run it, type ",e.jsx("code",{children:"pen 2 12.50"}),", ",e.jsx("code",{children:"notebook 3 45.25"}),", ",e.jsx("code",{children:"eraser 1 5"})," and ",e.jsx("code",{children:"done"}),", one line at a time."]}),show:O,typeLines:[6,12,16,20,21,23,28],solution:O,hints:["Line 6 is the main method line: public static void main(String[] args) {","String line = sc.nextLine().trim();  then  int sp = line.indexOf(' ');","int qty = Integer.parseInt(rest.substring(0, sp2));  and  BigDecimal price = new BigDecimal(rest.substring(sp2 + 1).trim());","costs.add(price.multiply(BigDecimal.valueOf(qty)));  and  total = total.add(costs.get(i));"],tests:[{inputs:["pen 2 12.50","notebook 3 45.25","eraser 1 5","done"],expect:P},{inputs:["ruler 4 7.5","Done"],expect:`Item (or done): ruler 4 7.5
Item (or done): Done
RULER: 30.0
Items: 1
Total: 30.0
Pay (rounded): 30`,hidden:!0,why:"Done with a capital D must stop too, and the price keeps its own decimals."}],requires:[{re:/new\s+BigDecimal\s*\(/,msg:"Keep the price exact: new BigDecimal(...)."},{re:/equalsIgnoreCase\s*\(/,msg:"Stop on done in any capitals: equalsIgnoreCase."}]},costlyMake:{id:"costlyMake",kind:"make",title:"Upgrade: the costliest line",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," the shop wants to know which line of the bill cost the most. Before the ",e.jsx("code",{children:"Items:"})," line, find the index of the biggest cost (start at 0, compare with ",e.jsx("code",{children:"compareTo"}),", since ",e.jsx("code",{children:">"})," does not work on BigDecimal) and print ",e.jsx("code",{children:"Costliest: "})," and that item. With the same four lines as before, it prints ",e.jsx("code",{children:"Costliest: NOTEBOOK"}),"."]}),starter:`import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        ArrayList<String> items = new ArrayList<>();
        ArrayList<BigDecimal> costs = new ArrayList<>();
        while (true) {
            System.out.print("Item (or done): ");
            String line = sc.nextLine().trim();
            if (line.equalsIgnoreCase("done")) {
                break;
            }
            int sp = line.indexOf(' ');
            String name = line.substring(0, sp);
            String rest = line.substring(sp + 1).trim();
            int sp2 = rest.indexOf(' ');
            int qty = Integer.parseInt(rest.substring(0, sp2));
            BigDecimal price = new BigDecimal(rest.substring(sp2 + 1).trim());
            items.add(name.toUpperCase());
            costs.add(price.multiply(BigDecimal.valueOf(qty)));
        }
        BigDecimal total = BigDecimal.ZERO;
        for (int i = 0; i < items.size(); i++) {
            System.out.println(items.get(i) + ": " + costs.get(i));
            total = total.add(costs.get(i));
        }
        // find the costliest line here (compareTo), then print Costliest: and its item
        System.out.println("Items: " + items.size());
        System.out.println("Total: " + total);
        long rounded = Math.round(total.doubleValue());
        System.out.println("Pay (rounded): " + rounded);
    }
}`,tests:[{inputs:["pen 2 12.50","notebook 3 45.25","eraser 1 5","done"],expect:`Item (or done): pen 2 12.50
Item (or done): notebook 3 45.25
Item (or done): eraser 1 5
Item (or done): done
PEN: 25.00
NOTEBOOK: 135.75
ERASER: 5
Costliest: NOTEBOOK
Items: 3
Total: 165.75
Pay (rounded): 166`},{inputs:["pen 10 12.50","bag 1 99.99","done"],hidden:!0}],hintCount:3,served:!0}},v=z,W=[{label:"The Mission",kicker:"CAPSTONE",title:"A bill from plain text",blocks:[e.jsxs(u,{children:["A stationery shop types each line of an order as plain text: the item, how many, and the price of one. The program must read lines until ",e.jsx("code",{children:"done"}),", cost each line exactly, and print the bill. Here is a run, and everything it needs:"]}),e.jsx(q,{}),e.jsx(g,{children:"No new Java in this lesson: every line uses a tool from Lessons TK.1 to TK.5 (and Scanner from 7.0)."})]},{label:"Build in Steps",kicker:"ONE IDEA AT A TIME",title:"Cut one line, then many, then the bill",blocks:[e.jsx(u,{children:"Big programs are built in small, tested steps. Each step adds one idea to the one before:"}),e.jsx(K,{}),e.jsxs(j,{color:t.purple,icon:"💡",children:["Why two lists? ",e.jsx("code",{children:"items"})," holds Strings and ",e.jsx("code",{children:"costs"})," holds BigDecimals, and index i of both belongs to the same line of the bill. (Module 8 onwards gives a neater way: one list of objects that each hold a name and a cost.)"]}),e.jsx(g,{children:"Cut text with indexOf and substring, turn the pieces into numbers, keep the money in BigDecimal, keep the lines in lists."})]},{label:"Play It",kicker:"TRY IT",title:"Run the shop",blocks:[e.jsx(u,{children:"This is the finished program, running in the page. Type order lines and press Enter; the bill is worked out as if you had typed done:"}),e.jsx(M,{}),e.jsx(j,{color:t.red,icon:"🧪",children:'"pen two 5" crashes with a NumberFormatException, and a line with no spaces crashes in substring. Lesson 10.4 (try and catch) lets the shop say "please type it again" instead.'}),e.jsx(g,{children:"Text from users is messy. trim, equalsIgnoreCase and careful cutting make the program forgiving."})]},{label:"Code It",kicker:"HANDS ON",title:"Type the shop, then upgrade it",blocks:[e.jsx(u,{children:"Type the full program: the key lines are blank. Then add the costliest line of the bill."}),v.shopTyped,v.costlyMake,e.jsx(g,{children:"Toolkit complete: wrappers, Strings, Math, BigDecimal and ArrayList. These are the tools the lab programs use (Experiments 1 and 3), and Module 8 starts building classes of your own."})]}],F=[{q:`line is "pen 2 12.50". What is line.substring(0, line.indexOf(' '))?`,options:['"pen "','"pen"','"2"','"pen 2"'],served:!0},{q:"Why is the price a BigDecimal and not a double?",options:["BigDecimal is faster","To keep money exact: no 0.30000000000000004","double can't hold 12.50","Scanner needs it"],served:!0},{q:"Why are the items kept in an ArrayList, not an array?",options:["Arrays can't hold Strings","Nobody knows in advance how many lines will be typed","ArrayList is required by Scanner","To sort them"],served:!0},{q:"Which comparison finds a bigger BigDecimal cost?",options:["a > b","a.compareTo(b) > 0","a.equals(b)","a - b > 0"],served:!0}];function Z(n){return e.jsx(D,{...n,unitId:"UnitTK_6",crumb:"TOOLKIT › LESSON TK.6",title:"Capstone: The Stationery Shop Bill",sections:W,quiz:F,next:{title:"Module 8: Building Classes",text:"Toolkit complete. Next you stop only using Java's classes and start building your own: methods, constructors and private fields."}})}export{z as EXERCISES,Z as default};
