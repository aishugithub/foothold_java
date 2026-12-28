import{j as e,r as h}from"./index-bKGtgwdj.js";import{L as b,P as s,K as r,N as j}from"./Lesson-BnauvtxQ.js";import{F as a,h as d,T as n,t as x}from"./CodeExercise-Cgpj2cX0.js";import{T as f,p as o,r as c,a as w,s as u,h as k}from"./lessonBits-BvfSCJfE.js";import"./programs-BSGSBUqq.js";import"./grade-CIlBGfYX.js";function T(){const[t,i]=h.useState(!1);return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:{display:"flex",gap:6},children:[e.jsx("button",{onClick:()=>i(!1),style:o(!t),children:"Console program"}),e.jsx("button",{onClick:()=>i(!0),style:o(t,n.green),children:"Window program (GUI)"})]}),e.jsxs("div",{style:{...c,minHeight:150},children:[t?e.jsxs(a,{title:"Ticket Counter",width:280,height:110,style:{textAlign:"center",paddingTop:18,fontSize:14},children:["Tickets left: 5",e.jsx("div",{style:{marginTop:12},children:e.jsx(d,{style:{display:"inline-block"},children:"Book"})})]}):e.jsx("pre",{style:{...w,background:n.termBg,color:n.termText,minWidth:260},children:`Tickets left: 5
Book? (y/n): y
Tickets left: 4`}),e.jsx("div",{style:{...u,flex:"1 1 220px"},children:t?"The window waits. The user looks at all of it and clicks what they like, when they like.":"The program asks, the user answers, one line after another. The program decides the order."})]})]})}const g=[['JFrame frame = new JFrame("My First Window");',"A window object is made, with its title. Nothing is on the screen yet, and its size is 0 x 0."],['frame.add(new JLabel("Hello, window!"));',"A JLabel shows a piece of text. add puts it inside the frame."],["frame.setSize(300, 200);","300 pixels wide, 200 high. The title bar is part of that."],["frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);","Now the X button ends the program. Without this line the X only hides the window, and the program goes on running."],["frame.setVisible(true);","Only now does the window appear. Until this line, it was built in the dark."]];function S(){const[t,i]=h.useState(0);return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsx("div",{style:w,children:g.map(([p],m)=>e.jsx("div",{style:m===t?k:{opacity:m<t?1:.4},children:p},p))}),e.jsxs("div",{style:{display:"flex",gap:6},children:[e.jsx("button",{onClick:()=>i(Math.max(0,t-1)),style:o(!1),children:"◀ Back"}),e.jsx("button",{onClick:()=>i(Math.min(4,t+1)),style:o(!0),children:"Next line ▶"})]}),e.jsxs("div",{style:c,children:[e.jsx("div",{style:{opacity:t===4?1:.35,border:t===4?"none":`2px dashed ${n.borderStrong}`},children:e.jsx(a,{title:"My First Window",width:t>=2?270:150,height:t>=2?120:24,children:e.jsx("div",{style:{position:"absolute",left:4,top:"42%",fontSize:13,fontWeight:700},children:t>=1?"Hello, window!":""})})}),e.jsxs("div",{style:{...u,flex:"1 1 220px"},children:[e.jsx("strong",{children:t===4?"On the screen.":"In memory only (not visible)."})," ",g[t][1]]})]})]})}function J(){const[t,i]=h.useState(!1);return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:[e.jsx("button",{onClick:()=>i(!1),style:o(!t,n.red),children:"Two parts straight on the frame"}),e.jsx("button",{onClick:()=>i(!0),style:o(t,n.green),children:"Two parts on a JPanel"})]}),e.jsxs("div",{style:c,children:[e.jsx("div",{style:{...w,flex:"1 1 280px"},children:t?`JPanel panel = new JPanel();
panel.add(new JLabel("Tickets left: 5"));
panel.add(new JButton("Book"));
frame.add(panel);`:`frame.add(new JLabel("Tickets left: 5"));
frame.add(new JButton("Book"));`}),e.jsx(a,{title:"Ticket Counter",width:250,height:90,children:t?e.jsxs("div",{style:{display:"flex",justifyContent:"center",alignItems:"center",gap:8,paddingTop:6,fontSize:13,fontWeight:700},children:["Tickets left: 5 ",e.jsx(d,{children:"Book"})]}):e.jsx(d,{style:{height:"100%",boxSizing:"border-box",display:"flex",alignItems:"center",justifyContent:"center"},children:"Book"})})]}),e.jsx("div",{style:u,children:t?"The panel is a tray. It holds many parts side by side; the frame holds the one tray.":"The frame has one place in the middle. The button took it, and the label is nowhere to be seen. (Lesson 13.5 shows the other places.)"})]})}const y=`import javax.swing.JFrame;
import javax.swing.JLabel;

public class Main {
    public static void main(String[] args) {
        JFrame frame = new JFrame("My First Window");
        frame.add(new JLabel("Hello, window!"));
        frame.setSize(300, 200);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setVisible(true);
    }
}`,v=`System.out.println("Title: " + f.getTitle());
System.out.println("Size: " + f.getWidth() + " x " + f.getHeight());
System.out.println("Label: " + FhT.find(f, javax.swing.JLabel.class, 1).getText());`,F={hello:{id:"hello",kind:"type",gui:!0,title:"Your first window",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," can your program open a window of its own? Make one with the title ",e.jsx("code",{children:"My First Window"}),", 300 pixels wide and 200 high, that says ",e.jsx("code",{children:"Hello, window!"})]}),show:y,typeLines:[4,6,7,8,10],solution:y,picture:e.jsx(a,{title:"My First Window",width:240,height:110,children:e.jsx("div",{style:{position:"absolute",left:2,top:"42%",fontSize:12,fontWeight:700},children:"Hello, window!"})}),tests:[{label:"Your window",look:v,expect:`Title: My First Window
Size: 300 x 200
Label: Hello, window!`}],hints:["Line 4 is the class line: public class Main {",'JFrame frame = new JFrame("My First Window");  then  frame.add(new JLabel("Hello, window!"));',"frame.setSize(300, 200);  and the last one:  frame.setVisible(true);"]},fixHidden:{id:"fixHidden",kind:"fix",gui:!0,title:"Bug: where is the window?",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"}),' the program says "The window is ready", and there is no error. But no window comes up. Which line was forgotten?']}),starter:`import javax.swing.*;

public class Main {
    public static void main(String[] args) {
        JFrame frame = new JFrame("Library");
        frame.add(new JLabel("Return your books by Friday"));
        frame.setSize(320, 140);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        System.out.println("The window is ready");
    }
}`,tests:[{label:"Your window",look:`System.out.println("Title: " + f.getTitle());
System.out.println("Size: " + f.getWidth() + " x " + f.getHeight());
System.out.println("Label: " + FhT.find(f, javax.swing.JLabel.class, 1).getText());`,expect:`The window is ready
Title: Library
Size: 320 x 140
Label: Return your books by Friday`}],hintCount:2,served:!0},traceTwo:{id:"traceTwo",kind:"predict",gui:!0,title:"Predict: one window or two?",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," a frame is an object like any other, and ",e.jsx("code",{children:"a"})," and ",e.jsx("code",{children:"b"})," are references. What do the three lines print?"]}),code:`import javax.swing.JFrame;

public class Main {
    public static void main(String[] args) {
        JFrame a = new JFrame("Marks");
        JFrame b = a;
        b.setTitle("Fees");
        a.setSize(300, 200);
        b.setSize(400, 250);
        System.out.println(a.getTitle());
        System.out.println(a.getWidth());
        System.out.println(a.isVisible());
    }
}`,hintCount:2,served:!0},ticket:{id:"ticket",kind:"make",gui:!0,title:"A window class of your own",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," what would the window of a ticket counter look like as a class? ",e.jsx("code",{children:"CounterWindow"})," ",e.jsx("strong",{children:"is a"})," ",e.jsx("code",{children:"JFrame"}),", so its constructor sets itself up: a panel with the label ",e.jsx("code",{children:"Tickets left: 5"})," and the button ",e.jsx("code",{children:"Book"}),". (The button does nothing yet.)"]}),starter:`import javax.swing.*;

class CounterWindow extends JFrame {
    CounterWindow() {
        // 1. set the title: Ticket Counter
        // 2. make a JPanel; add the label "Tickets left: 5", then the button "Book"
        // 3. add the panel to this window
        // 4. set the size to 350 x 120, and EXIT_ON_CLOSE

    }
}

public class Main {
    public static void main(String[] args) {
        // 5. make a CounterWindow and show it

    }
}`,picture:e.jsx(a,{title:"Ticket Counter",width:270,height:62,children:e.jsxs("div",{style:{display:"flex",justifyContent:"center",alignItems:"center",gap:8,paddingTop:5,fontSize:12.5,fontWeight:700},children:["Tickets left: 5 ",e.jsx(d,{children:"Book"})]})}),tests:[{label:"Your window",look:`System.out.println("Title: " + f.getTitle());
System.out.println("Size: " + f.getWidth() + " x " + f.getHeight());
System.out.println("Label: " + FhT.find(f, javax.swing.JLabel.class, 1).getText());
System.out.println("Button: " + FhT.find(f, javax.swing.JButton.class, 1).getText());
System.out.println("On a panel: " + (FhT.count(f.getContentPane(), javax.swing.JPanel.class) == 1));`,expect:`Title: Ticket Counter
Size: 350 x 120
Label: Tickets left: 5
Button: Book
On a panel: true`}],hintCount:3,served:!0}},l=F,W=[{label:"Why Windows",kicker:"FROM ASKING TO WAITING",title:"Nobody books a film ticket in a console",blocks:[e.jsx(s,{children:"Every program so far talked through lines of text. The apps on your phone don't. They show everything at once and wait for you. Same ticket counter, two faces:"}),e.jsx(T,{}),e.jsxs(s,{children:["A program with windows, buttons and pictures has a ",e.jsx("strong",{children:"GUI"}),": a graphical user interface. Java gives you two packages for it."]}),e.jsx(f,{head:["Package","What it is","Names"],rows:[["java.awt","AWT, the first one (1996). It borrows its buttons from Windows, Mac or Linux, so a program looks different on each.","Frame, Button, Label"],["javax.swing","Swing, built on top of AWT. Java draws every button itself, so it looks the same everywhere.","JFrame, JButton, JLabel"]]}),e.jsxs(r,{children:["We use Swing: look for the ",e.jsx("strong",{children:"J"})," in front. Fonts, colours, layouts and events still come from ",e.jsx("code",{children:"java.awt"}),", so most programs import both."]})]},{label:"The Frame",kicker:"FIVE LINES, ONE WINDOW",title:"JFrame: build it in the dark, then switch on the light",blocks:[e.jsxs(s,{children:["A window is an object of the class ",e.jsx("code",{children:"JFrame"}),". Step through the five lines and watch when it really appears:"]}),e.jsx(S,{}),e.jsxs(j,{color:n.orange,icon:"🧮",children:["Sizes are in ",e.jsx("strong",{children:"pixels"}),", the tiny dots of the screen. Instead of guessing a size you can write ",e.jsx("code",{children:"frame.pack();"}),". Then the frame shrinks to fit what is inside it."]}),e.jsxs(r,{children:["Make the frame, add the parts, set size and close operation, and ",e.jsx("code",{children:"setVisible(true)"})," last."]})]},{label:"Parts & Panels",kicker:"WHAT GOES INSIDE",title:"Components, and a tray to carry them",blocks:[e.jsxs(s,{children:["The things inside a window are called ",e.jsx("strong",{children:"components"}),". A ",e.jsx("strong",{children:"container"})," is a component that holds others. These are the ones you will use most:"]}),e.jsx(f,{head:["Component","What the user sees","Example"],rows:[["JLabel","Text to read",'new JLabel("Name:")'],["JButton","Something to click",'new JButton("Save")'],["JTextField","A box to type in","new JTextField(10)"],["JCheckBox","A tick, on or off",'new JCheckBox("Bold")'],["JComboBox","A list to choose from","new JComboBox<>(names)"],["JPanel","Nothing: it is a container, a tray for the others","new JPanel()"]]}),e.jsx(s,{children:"Try to put two parts straight on the frame:"}),e.jsx(J,{}),e.jsx(r,{children:"Parts go on a panel, the panel goes on the frame. The frame is a container, the panel is a container, and a panel can even hold other panels."})]},{label:"Code It",kicker:"HANDS ON",title:"Open your own windows",blocks:[e.jsxs(s,{children:["Press ",e.jsx("strong",{children:"▶ Run"})," and your window opens in the box under the output. It's a real Java window: drag it by its title bar, close it with the X. The first one takes a few seconds to come up."]}),l.hello,l.fixHidden,l.traceTwo,l.ticket,e.jsxs("div",{style:{marginTop:18,padding:"12px 16px",borderRadius:10,background:x(n.blue,"0C"),border:`1px solid ${x(n.blue,"44")}`,fontSize:14.5,color:n.slate,lineHeight:1.65,maxWidth:"90ch"},children:["💻 The same programs run in Eclipse or with ",e.jsx("code",{children:"javac"})," and ",e.jsx("code",{children:"java"})," on your own computer. There the window opens on your desktop, in the style of Java."]}),e.jsx(r,{children:"Next: that small grey text deserves better. Fonts."})]}],L=[{q:"You made a JFrame, added a label and set its size. Nothing appears on the screen. Why?",options:["The label is empty","setVisible(true) was never called","JFrame needs a JPanel first","The size is in centimetres"],served:!0},{q:"What does setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE) do?",options:["Closes the window at once","Hides the X button","Ends the program when the user clicks the X","Asks the user to confirm"],served:!0},{q:"Which statement about Swing is right?",options:["It replaces the JVM","It works only on Windows","Its class names start with S","It is built on top of AWT and draws its own components"],served:!0},{q:"Which of these is a container?",options:["JPanel","JLabel","Font","String"],served:!0}];function N(t){return e.jsx(b,{...t,unitId:"Unit13_1",crumb:"MODULE 13 › LESSON 13.1",title:"A Window of Your Own: Frames",sections:W,quiz:L,next:{title:"Lesson 13.2 — Dress the Words: Fonts",text:"Serif or SansSerif, bold or italic, 12 or 48: one object holds all three choices."}})}export{F as EXERCISES,N as default};
