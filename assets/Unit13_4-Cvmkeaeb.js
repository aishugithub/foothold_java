import{j as e,r as f}from"./index-bKGtgwdj.js";import{L as F,P as c,N as O,K as g}from"./Lesson-BnauvtxQ.js";import{F as u,T as m}from"./CodeExercise-Cgpj2cX0.js";import{a as y,T as R,p as b,r as C,S as p,s as E}from"./lessonBits-BvfSCJfE.js";import"./programs-BSGSBUqq.js";import"./grade-CIlBGfYX.js";const w={drawRect:{args:(t,n,i,r)=>`${t}, ${n}, ${i}, ${r}`,el:(t,n,i,r)=>e.jsx("rect",{x:t,y:n,width:i,height:r,fill:"none",stroke:"#1565C0",strokeWidth:"2"})},fillRect:{args:(t,n,i,r)=>`${t}, ${n}, ${i}, ${r}`,el:(t,n,i,r)=>e.jsx("rect",{x:t,y:n,width:i,height:r,fill:"#1565C0"})},fillOval:{args:(t,n,i,r)=>`${t}, ${n}, ${i}, ${r}`,el:(t,n,i,r)=>e.jsx("ellipse",{cx:t+i/2,cy:n+r/2,rx:i/2,ry:r/2,fill:"#1565C0"})},drawLine:{args:(t,n,i,r)=>`${t}, ${n}, ${t+i}, ${n+r}`,el:(t,n,i,r)=>e.jsx("line",{x1:t,y1:n,x2:t+i,y2:n+r,stroke:"#1565C0",strokeWidth:"2"})}};function A(){const[t,n]=f.useState("fillRect"),[i,r]=f.useState([60,40,120,70]),l=s=>S=>r(i.map((k,T)=>s===T?S:k)),[o,a,h,d]=i;return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsx("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:Object.keys(w).map(s=>e.jsx("button",{onClick:()=>n(s),style:b(s===t,m.blue),children:s},s))}),e.jsxs("div",{style:C,children:[e.jsxs("svg",{viewBox:"-26 -18 346 226",width:"360",style:{maxWidth:"100%",background:"#fff",border:`1px solid ${m.borderStrong}`,borderRadius:8},children:[e.jsx("rect",{x:"0",y:"0",width:"320",height:"208",fill:"#eee"}),[0,50,100,150,200,250,300].map(s=>e.jsxs("g",{children:[e.jsx("line",{x1:s,y1:"0",x2:s,y2:"208",stroke:"#d5d5d5"}),e.jsx("text",{x:s,y:"-5",fontSize:"10",textAnchor:"middle",fill:"#666",children:s}),s<=200&&e.jsxs(e.Fragment,{children:[e.jsx("line",{x1:"0",y1:s,x2:"320",y2:s,stroke:"#d5d5d5"}),e.jsx("text",{x:"-4",y:s+4,fontSize:"10",textAnchor:"end",fill:"#666",children:s})]})]},s)),t!=="drawLine"&&t!=="drawRect"&&t!=="fillRect"&&e.jsx("rect",{x:o,y:a,width:h,height:d,fill:"none",stroke:"#c62828",strokeDasharray:"4 3"}),w[t].el(o,a,h,d),e.jsx("circle",{cx:o,cy:a,r:"4",fill:"#c62828"})]}),e.jsxs("div",{style:{display:"grid",gap:4},children:[e.jsx(p,{label:"x",value:o,min:0,max:200,step:10,onChange:l(0)}),e.jsx(p,{label:"y",value:a,min:0,max:140,step:10,onChange:l(1)}),e.jsx(p,{label:t==="drawLine"?"across":"width",value:h,min:10,max:120,step:10,onChange:l(2)}),e.jsx(p,{label:t==="drawLine"?"down":"height",value:d,min:10,max:100,step:10,onChange:l(3)})]})]}),e.jsx("div",{style:y,children:`g.${t}(${w[t].args(o,a,h,d)});`}),e.jsx("div",{style:E,children:t==="drawLine"?"A line has a start (the red dot) and an end: x1, y1, x2, y2.":t==="fillOval"?"An oval is described by the box round it (dashed). The red dot is the corner of that box, not the centre. Equal width and height give a circle.":"x, y is the top left corner (the red dot); then the width and the height."})]})}const j=[[`g.setColor(Color.CYAN);
g.fillRect(0, 0, 300, 130);`,e.jsx("rect",{width:"300",height:"130",fill:"#0ff"},"a")],[`g.setColor(Color.YELLOW);
g.fillOval(200, 20, 60, 60);`,e.jsx("circle",{cx:"230",cy:"50",r:"30",fill:"#ff0"},"b")],[`g.setColor(Color.GREEN);
g.fillRect(0, 100, 300, 60);`,e.jsx("rect",{y:"100",width:"300",height:"60",fill:"#0f0"},"c")]];function L(){const[t,n]=f.useState(1);return e.jsxs("div",{style:C,children:[e.jsxs("div",{style:{flex:"1 1 280px"},children:[e.jsx("div",{style:y,children:j.map(([i],r)=>e.jsx("div",{style:{opacity:r<t?1:.35,marginBottom:4},children:i},i))}),e.jsx("button",{onClick:()=>n(t===3?1:t+1),style:b(!0),children:t===3?"Start again":"Next lines ▶"})]}),e.jsx(u,{title:"Morning",width:300,height:160,children:e.jsx("svg",{width:"300",height:"160",children:j.slice(0,t).map(i=>i[1])})})]})}const M=({s:t=1})=>e.jsxs("svg",{width:300*t,height:200*t,viewBox:"0 0 300 200",children:[e.jsx("rect",{width:"300",height:"200",fill:"#eee"}),e.jsx("rect",{x:"50",y:"30",width:"180",height:"40",fill:"rgb(255,153,51)"}),e.jsx("rect",{x:"50",y:"70",width:"180",height:"40",fill:"#fff"}),e.jsx("rect",{x:"50",y:"110",width:"180",height:"40",fill:"rgb(19,136,8)"}),e.jsx("circle",{cx:"140",cy:"90",r:"17",fill:"none",stroke:"rgb(0,0,128)"})]}),P=()=>e.jsxs("svg",{width:"270",height:"185",viewBox:"0 0 360 246",children:[e.jsx("rect",{x:"100",y:"100",width:"160",height:"100",fill:"rgb(255,200,0)"}),e.jsx("polygon",{points:"90,100 180,40 270,100",fill:"#f00"}),e.jsx("rect",{x:"165",y:"150",width:"30",height:"50",fill:"#00f"}),e.jsx("text",{x:"150",y:"225",fontSize:"13",fontWeight:"700",children:"My house"})]}),v=`import java.awt.*;
import javax.swing.*;

public class Main extends JPanel {
    @Override
    public void paintComponent(Graphics g) {
        super.paintComponent(g);
        g.setColor(Color.ORANGE);
        g.fillRect(100, 100, 160, 100);
        g.setColor(Color.RED);
        int[] x = {90, 180, 270};
        int[] y = {100, 40, 100};
        g.fillPolygon(x, y, 3);
        g.setColor(Color.BLUE);
        g.fillRect(165, 150, 30, 50);
        g.setColor(Color.BLACK);
        g.drawString("My house", 150, 225);
    }

    public static void main(String[] args) {
        JFrame frame = new JFrame("House");
        frame.add(new Main());
        frame.setSize(380, 300);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setVisible(true);
    }
}`,W=(...t)=>`javax.swing.JPanel p = FhT.find(f, javax.swing.JPanel.class, 1);
${t.map(([n,i,r])=>`System.out.println("${n} (${i}, ${r}): " + FhT.pixel(p, ${i}, ${r}));`).join(`
`)}`,$={house:{id:"house",kind:"type",gui:!0,title:"Draw a house",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," what shapes is a house made of? Draw one: an orange rectangle for the walls, a red triangle for the roof, a blue door, and its name underneath."]}),show:v,typeLines:[4,6,9,13,17,18],solution:v,picture:e.jsx(u,{title:"House",width:270,height:185,children:e.jsx(P,{})}),tests:[{label:"The colours of your drawing",look:W(["Walls",120,180],["Roof",180,70],["Door",180,170],["Outside",20,20]),expect:`Walls (120, 180): orange
Roof (180, 70): red
Door (180, 170): blue
Outside (20, 20): 238,238,238`}],requires:[{re:/g\s*\.\s*drawString\s*\(\s*"My house"/,msg:'Write the name under the house with g.drawString("My house", 150, 225).'}],hints:["public class Main extends JPanel {   and   public void paintComponent(Graphics g) {","g.fillRect(100, 100, 160, 100);   and   g.fillPolygon(x, y, 3);",'g.drawString("My house", 150, 225);   Line 18 is the } that ends paintComponent.']},fixSun:{id:"fixSun",kind:"fix",gui:!0,title:"Bug: the sun doesn't rise",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," the picture has a sky, a field, and a yellow sun at the top right. Only the sun is missing, though its two lines are there. What happened to it?"]}),starter:`import java.awt.*;
import javax.swing.*;

public class Main extends JPanel {
    public void paintComponent(Graphics g) {
        super.paintComponent(g);
        g.setColor(Color.YELLOW);
        g.fillOval(200, 20, 60, 60);
        g.setColor(Color.CYAN);
        g.fillRect(0, 0, 300, 130);
        g.setColor(Color.GREEN);
        g.fillRect(0, 130, 300, 70);
    }

    public static void main(String[] args) {
        JFrame frame = new JFrame("Morning");
        frame.add(new Main());
        frame.setSize(300, 230);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setVisible(true);
    }
}`,picture:e.jsx(u,{title:"Morning",width:225,height:150,children:e.jsxs("svg",{width:"225",height:"150",viewBox:"0 0 300 200",children:[e.jsx("rect",{width:"300",height:"130",fill:"#0ff"}),e.jsx("rect",{y:"130",width:"300",height:"70",fill:"#0f0"}),e.jsx("circle",{cx:"230",cy:"50",r:"30",fill:"#ff0"})]})}),tests:[{label:"The colours of your drawing",look:`javax.swing.JPanel p = FhT.find(f, javax.swing.JPanel.class, 1);
System.out.println("Sun (230, 50): " + FhT.pixel(p, 230, 50));
System.out.println("Sky (50, 50): " + FhT.pixel(p, 50, 50));
System.out.println("Field (50, 160): " + FhT.pixel(p, 50, 160));`,expect:`Sun (230, 50): yellow
Sky (50, 50): cyan
Field (50, 160): green`}],hintCount:2,served:!0},traceRect:{id:"traceRect",kind:"predict",gui:!0,title:"Predict: inside or outside?",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," ",e.jsx("code",{children:"java.awt.Rectangle"}),' only remembers x, y, width and height; it draws nothing. Games use it to ask "did the mouse hit this box?" Remember that y grows ',e.jsx("strong",{children:"downwards"}),". What is printed?"]}),code:`import java.awt.Rectangle;

public class Main {
    public static void main(String[] args) {
        Rectangle door = new Rectangle(20, 30, 100, 50);
        System.out.println("Right edge: " + (door.x + door.width));
        System.out.println("Bottom edge: " + (door.y + door.height));
        System.out.println(door.contains(60, 40));
        System.out.println(door.contains(60, 100));
        door.y = door.y + 70;
        System.out.println(door.contains(60, 100));
    }
}`,hintCount:2,served:!0},flag:{id:"flag",kind:"make",gui:!0,title:"The tricolour",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," can you draw our flag with three rectangles and a circle? The sizes and colours are in the comments. (The 24 spokes of the wheel wait for you in this lesson's Extra Mile.)"]}),starter:`import java.awt.*;
import javax.swing.*;

public class Main extends JPanel {
    public void paintComponent(Graphics g) {
        super.paintComponent(g);
        // three stripes, each 180 wide and 40 high, starting at x = 50:
        //   y = 30:  saffron, new Color(255, 153, 51)
        //   y = 70:  white
        //   y = 110: green, new Color(19, 136, 8)
        // the wheel: a navy circle, new Color(0, 0, 128), only its outline,
        //   in a box at 123, 73 that is 34 wide and 34 high

    }

    public static void main(String[] args) {
        JFrame frame = new JFrame("Flag");
        frame.add(new Main());
        frame.setSize(300, 230);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setVisible(true);
    }
}`,picture:e.jsx(u,{title:"Flag",width:225,height:150,children:e.jsx(M,{s:.75})}),tests:[{label:"The colours of your drawing",look:`javax.swing.JPanel p = FhT.find(f, javax.swing.JPanel.class, 1);
System.out.println("Top (60, 50): " + FhT.pixel(p, 60, 50));
System.out.println("Middle (60, 90): " + FhT.pixel(p, 60, 90));
System.out.println("Bottom (60, 130): " + FhT.pixel(p, 60, 130));
System.out.println("Wheel (123, 90): " + FhT.pixel(p, 123, 90));
System.out.println("Inside the wheel (140, 90): " + FhT.pixel(p, 140, 90));`,expect:`Top (60, 50): 255,153,51
Middle (60, 90): white
Bottom (60, 130): 19,136,8
Wheel (123, 90): 0,0,128
Inside the wheel (140, 90): white`}],hintCount:3,served:!0}},x=$,J=[{label:"The Canvas",kicker:"A PANEL YOU PAINT",title:"Java calls you when it is time to paint",blocks:[e.jsxs(c,{children:["A window gets covered, uncovered, made bigger, closed and opened. Each time, its picture has to be painted again. So you don't draw once. You write down ",e.jsx("strong",{children:"how"})," to draw, in a method called ",e.jsx("code",{children:"paintComponent"}),", and Swing calls it whenever it needs to."]}),e.jsx("div",{style:y,children:`public class Main extends JPanel {                 // 1. a panel of your own
    @Override
    public void paintComponent(Graphics g) {       // 2. Swing hands you a pen: g
        super.paintComponent(g);                   // 3. wipe the panel clean first
        g.setColor(Color.RED);                     // 4. dip the pen in red
        g.fillOval(50, 40, 100, 100);              // 5. draw
    }
}`}),e.jsxs(O,{color:m.red,icon:"⚠️",children:["You never call ",e.jsx("code",{children:"paintComponent"})," yourself. And spell it exactly: ",e.jsx("code",{children:"paintcomponent"})," is a different method that nobody calls. ",e.jsx("code",{children:"@Override"})," makes the compiler catch that mistake."]}),e.jsx(g,{children:"Extend JPanel, override paintComponent, draw with g. This is overriding (Lesson 10.3) at work: Swing calls its own method, and yours runs."})]},{label:"The Pen",kicker:"x, y, WIDTH, HEIGHT",title:"Say where, then how big",blocks:[e.jsxs(c,{children:["The point (0, 0) is the ",e.jsx("strong",{children:"top left"})," corner. x grows to the right, as in maths. But y grows ",e.jsx("strong",{children:"down"}),", like the lines of a page. Move the sliders:"]}),e.jsx(A,{}),e.jsx(R,{head:["Method","What it draws"],rows:[["drawLine(x1, y1, x2, y2)","A line from one point to another"],["drawRect / fillRect(x, y, w, h)","A rectangle: outline / filled"],["drawRoundRect(x, y, w, h, aw, ah)","A rectangle with round corners"],["drawOval / fillOval(x, y, w, h)","An oval inside that box; a circle when w = h"],["drawArc / fillArc(x, y, w, h, start, turn)","A piece of an oval, in degrees; 0 is at 3 o'clock"],["drawPolygon / fillPolygon(xs, ys, n)","A shape with n corners, given as two arrays"],["drawString(text, x, y)","Text; y is the line the letters stand on"],["setColor(c) / setFont(f)","The colour and font for everything drawn after it"]]}),e.jsx(g,{children:"draw… gives the outline, fill… the solid shape. The first two numbers say where, the next two how big."})]},{label:"Order Matters",kicker:"THICK PAINT",title:"What you paint last lies on top",blocks:[e.jsx(c,{children:"Java works like a painter with thick paint. Every new shape covers whatever was there before it:"}),e.jsx(L,{}),e.jsx(g,{children:"Background first, details last."})]},{label:"Code It",kicker:"HANDS ON",title:"Draw with numbers",blocks:[e.jsx(c,{children:"The checker looks at your picture the way you do: it paints your panel and reads the colour at a few points."}),x.house,x.fixSun,x.traceRect,x.flag,e.jsx(g,{children:"You can draw anything now. Next: who decides where a button goes?"})]}],N=[{q:"Where is the point (0, 0) of a panel?",options:["The top left corner","The centre","The bottom left corner","Wherever the mouse is"],served:!0},{q:"What does g.drawOval(50, 50, 80, 80) draw?",options:["A filled circle with its centre at (50, 50)","An egg 50 high","A square","The outline of a circle inside the box from (50, 50) to (130, 130)"],served:!0},{q:"Who calls paintComponent?",options:["You, from main","The compiler","Swing, whenever the panel has to be painted","Nobody: it only documents the drawing"],served:!0},{q:"A black square is painted first, and a red circle on the same spot after it. What do you see?",options:["Only the square","The circle on top of the square","A dark red mixture","An error"],served:!0}];function Y(t){return e.jsx(F,{...t,unitId:"Unit13_4",crumb:"MODULE 13 › LESSON 13.4",title:"Draw It Yourself: Shapes",sections:J,quiz:N,next:{title:"Lesson 13.5 — Who Sits Where? Layout Managers",text:"Flow, Border, Grid: three ways to seat the parts, and what happens to each when the window grows."}})}export{$ as EXERCISES,Y as default};
