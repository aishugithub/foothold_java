import{j as e,r as p}from"./index-bKGtgwdj.js";import{L as B,P as h,K as d,N as k}from"./Lesson-BnauvtxQ.js";import{h as v,F as y,T as a,C as J,M as L,t as F}from"./CodeExercise-Cgpj2cX0.js";import{a as j,r as C,s as S,p as b}from"./lessonBits-BvfSCJfE.js";import"./programs-BSGSBUqq.js";import"./grade-CIlBGfYX.js";const m=["Tea","Coffee","Juice"],g=["rgb(255,200,0)","#00f","#0f0"];function f({votes:t,onVote:s,w:n=320,extra:c,title:r="Canteen Poll",label:l="What do you drink?"}){return e.jsxs(y,{title:r,width:n,children:[e.jsx("div",{style:{textAlign:"center",fontFamily:"Georgia, serif",fontWeight:700,fontSize:21},children:l}),e.jsx("svg",{width:"100%",viewBox:"0 0 320 180",style:{display:"block"},children:t.map((o,i)=>e.jsxs("g",{children:[e.jsx("rect",{x:30+i*100,y:150-Math.min(o,9)*15,width:"60",height:Math.min(o,9)*15,fill:g[i]}),e.jsxs("text",{x:30+i*100,y:"170",fontSize:"13",fontWeight:"700",children:[m[i],": ",o]})]},i))}),e.jsxs("div",{style:{display:"flex",justifyContent:"center",gap:6,paddingBottom:6},children:[m.map((o,i)=>e.jsx(v,{onClick:s?()=>s(i):void 0,style:s?{cursor:"pointer"}:void 0,children:o},o)),c]})]})}const E=[["A window with the title Canteen Poll","JFrame, setSize, setVisible","13.1"],["A big heading in bold Serif",'new Font("Serif", Font.BOLD, 24)',"13.2"],["A colour of its own for each drink","Color[] colors","13.3"],["Bars that are as high as the votes","paintComponent, fillRect","13.4"],["Heading on top, bars in the middle, buttons below","BorderLayout, and a panel with FlowLayout","13.5"],["A click adds a vote","ActionListener, getActionCommand()","13.6"],["The bar grows at once","bars.repaint()","13.7"]];function A(){const[t,s]=p.useState([2,1,3]),[n,c]=p.useState({});return e.jsxs("div",{style:{...C,alignItems:"flex-start"},children:[e.jsxs("div",{children:[e.jsx(f,{votes:t,onVote:r=>s(t.map((l,o)=>o===r?Math.min(9,l+1):l))}),e.jsx("div",{style:S,children:"Vote: click a drink."})]}),e.jsxs("div",{style:{display:"grid",gap:6,flex:"1 1 320px"},children:[E.map(([r,l,o],i)=>e.jsxs("div",{onClick:()=>c({...n,[i]:!n[i]}),style:{cursor:"pointer",border:`1.5px solid ${n[i]?a.green:a.border}`,borderRadius:10,padding:"6px 11px",background:n[i]?F(a.green,"0A"):a.card,fontSize:14},children:[r," ",n[i]&&e.jsxs("span",{style:{fontFamily:J,fontSize:12.5,color:a.green},children:[" ",l]})," ",e.jsx("span",{style:{fontFamily:L,fontSize:11,color:a.bronze},children:o})]},r)),e.jsx("div",{style:{fontSize:13,color:a.muted},children:"Name the tool for each need, then tap to check."})]})]})}function O(){const[t,s]=p.useState(4),n=t*15;return e.jsxs("div",{style:C,children:[e.jsxs("svg",{width:"250",viewBox:"0 0 250 185",style:{background:"#eee",border:`1px solid ${a.borderStrong}`,borderRadius:8},children:[e.jsx("line",{x1:"0",x2:"250",y1:"150",y2:"150",stroke:"#888",strokeDasharray:"4 3"}),e.jsx("text",{x:"4",y:"164",fontSize:"11",children:"y = 150 (the floor)"}),e.jsx("rect",{x:"130",y:150-n,width:"60",height:n,fill:g[0]}),e.jsx("circle",{cx:"130",cy:150-n,r:"4",fill:"#c62828"}),e.jsxs("text",{x:"122",y:150-n-6,fontSize:"11",textAnchor:"end",children:["y = 150 - ",n," = ",150-n]})]}),e.jsxs("div",{style:{flex:"1 1 260px"},children:[e.jsxs("div",{style:{display:"flex",gap:6},children:[e.jsx("button",{onClick:()=>s(Math.max(0,t-1)),style:b(!1),children:"One vote less"}),e.jsx("button",{onClick:()=>s(Math.min(8,t+1)),style:b(!0),children:"One vote more"})]}),e.jsx("div",{style:j,children:`int h = votes[i] * 15;             // ${t} * 15 = ${n}
g.fillRect(30 + i * 100, 150 - h, 60, h);`}),e.jsxs("div",{style:S,children:["A rectangle starts at its ",e.jsx("strong",{children:"top"})," left corner, and y grows downwards. So a bar that stands on the floor must begin h pixels above it."]})]})]})}const T=`class Bars extends JPanel {
    String[] names;
    int[] votes;
    Color[] colors = {Color.ORANGE, Color.BLUE, Color.GREEN};

    Bars(String[] names, int[] votes) {
        this.names = names;
        this.votes = votes;
    }

    public void paintComponent(Graphics g) {
        super.paintComponent(g);
        for (int i = 0; i < votes.length; i++) {
            int h = votes[i] * 15;
            g.setColor(colors[i]);
            g.fillRect(30 + i * 100, 150 - h, 60, h);
            g.setColor(Color.BLACK);
            g.drawString(names[i] + ": " + votes[i], 30 + i * 100, 170);
        }
    }
}`,x=`import java.awt.*;
import javax.swing.*;

${T}

public class Main {
    public static void main(String[] args) {
        String[] names = {"Tea", "Coffee", "Juice"};
        int[] votes = {4, 2, 5};
        JFrame frame = new JFrame("Bars");
        frame.add(new Bars(names, votes));
        frame.setSize(340, 230);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setVisible(true);
    }
}`,w=`import java.awt.*;
import java.awt.event.*;
import javax.swing.*;

${T}

public class Main extends JPanel implements ActionListener {
    String[] names = {"Tea", "Coffee", "Juice"};
    int[] votes = {0, 0, 0};
    Bars bars = new Bars(names, votes);

    public Main() {
        setLayout(new BorderLayout());
        JLabel title = new JLabel("What do you drink?", JLabel.CENTER);
        title.setFont(new Font("Serif", Font.BOLD, 24));
        add(title, BorderLayout.NORTH);
        add(bars, BorderLayout.CENTER);
        JPanel buttons = new JPanel();
        for (String n : names) {
            JButton b = new JButton(n);
            b.addActionListener(this);
            buttons.add(b);
        }
        add(buttons, BorderLayout.SOUTH);
    }

    public void actionPerformed(ActionEvent e) {
        for (int i = 0; i < names.length; i++) {
            if (e.getActionCommand().equals(names[i])) {
                votes[i]++;
            }
        }
        bars.repaint();
    }

    public static void main(String[] args) {
        JFrame frame = new JFrame("Canteen Poll");
        frame.add(new Main());
        frame.setSize(360, 310);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setVisible(true);
    }
}`,R=`javax.swing.JPanel p = FhT.find(f, javax.swing.JPanel.class, 1);
java.awt.image.BufferedImage im = FhT.shot(p);
for (int i = 0; i < 3; i++) {
int top = 0;
while (top < 150 && FhT.colour(new java.awt.Color(im.getRGB(60 + i * 100, top))).equals("238,238,238")) top++;
System.out.println("Bar " + (i + 1) + ": " + FhT.colour(new java.awt.Color(im.getRGB(60 + i * 100, Math.min(top, 149)))) + ", " + (150 - top) + " high");
}`,P=(t,s)=>`javax.swing.JPanel p = FhT.find(f, Bars.class, 1);
javax.swing.JLabel l = FhT.find(f, javax.swing.JLabel.class, 1);
String[] clicks = {${t.map(n=>`"${n}"`).join(", ")}};
for (String c : clicks) {
FhT.button(f, c).doClick();
java.awt.image.BufferedImage im = FhT.shot(p);
String s = c + ":";
for (int i = 0; i < 3; i++) {
int top = 0;
while (top < 150 && FhT.colour(new java.awt.Color(im.getRGB(60 + i * 100, top))).equals("238,238,238")) top++;
s += " " + (150 - top) / 15;
}
System.out.println(s);
}`,N={bars:{id:"bars",kind:"type",gui:!0,title:"Step 1: bars from an array",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," how do the votes 4, 2 and 5 become a picture? Draw one bar for each drink, 15 pixels high for every vote, all standing on the same floor at y = 150."]}),show:x,typeLines:[4,14,17,18,19,24],solution:x,picture:e.jsx(y,{title:"Bars",width:270,children:e.jsx("svg",{width:"100%",viewBox:"0 0 320 190",style:{display:"block"},children:[4,2,5].map((t,s)=>e.jsxs("g",{children:[e.jsx("rect",{x:30+s*100,y:150-t*15,width:"60",height:t*15,fill:g[s]}),e.jsxs("text",{x:30+s*100,y:"170",fontSize:"13",fontWeight:"700",children:[m[s],": ",t]})]},s))})}),tests:[{label:"Your bars",look:R,expect:`Bar 1: orange, 60 high
Bar 2: blue, 30 high
Bar 3: green, 75 high`}],requires:[{re:/g\s*\.\s*fillRect\s*\([^;]*\bh\b/,msg:"The height of the bar comes from the votes: use h in fillRect."}],hints:["class Bars extends JPanel {   and   public void paintComponent(Graphics g) {","int h = votes[i] * 15;   g.setColor(colors[i]);","g.fillRect(30 + i * 100, 150 - h, 60, h);   Line 24 is the } that ends the class."]},poll:{id:"poll",kind:"type",gui:!0,title:"Step 2: the whole poll",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," can the class vote by clicking? Put the heading on top, the bars in the middle and a button for each drink below. A click adds one vote, and its bar grows at once."]}),show:w,typeLines:[33,35,37,41,49,50,53,56],solution:w,picture:e.jsx(f,{votes:[2,1,3],w:270}),tests:[{label:"The checker votes: Tea, Juice, Juice, Coffee, Juice (bars counted in votes)",look:P(["Tea","Juice","Juice","Coffee","Juice"]),expect:`Tea: 1 0 0
Juice: 1 0 1
Juice: 1 0 2
Coffee: 1 1 2
Juice: 1 1 3`}],requires:[{re:/bars\s*\.\s*repaint\s*\(\s*\)/,msg:"After the vote, ask the bars for a new picture: bars.repaint();"}],hints:['setLayout(new BorderLayout());   title.setFont(new Font("Serif", Font.BOLD, 24));   add(bars, BorderLayout.CENTER);',"b.addActionListener(this);","if (e.getActionCommand().equals(names[i])) {   and after the loop   bars.repaint();"]},winner:{id:"winner",kind:"modify",gui:!0,title:"Step 3: who leads? And start again",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," which drink is ahead? After every click the heading should say ",e.jsx("code",{children:"Tea leads"}),", or ",e.jsx("code",{children:"It is a tie"})," when two or more share the first place. Add a fourth button, ",e.jsx("code",{children:"Reset"}),": it sets all votes to 0, and the heading becomes ",e.jsx("code",{children:"What do you drink?"})," again."]}),starter:`import java.awt.*;
import java.awt.event.*;
import javax.swing.*;

class Bars extends JPanel {
    String[] names;
    int[] votes;
    Color[] colors = {Color.ORANGE, Color.BLUE, Color.GREEN};

    Bars(String[] names, int[] votes) {
        this.names = names;
        this.votes = votes;
    }

    public void paintComponent(Graphics g) {
        super.paintComponent(g);
        for (int i = 0; i < votes.length; i++) {
            int h = votes[i] * 15;
            g.setColor(colors[i]);
            g.fillRect(30 + i * 100, 150 - h, 60, h);
            g.setColor(Color.BLACK);
            g.drawString(names[i] + ": " + votes[i], 30 + i * 100, 170);
        }
    }
}

public class Main extends JPanel implements ActionListener {
    String[] names = {"Tea", "Coffee", "Juice"};
    int[] votes = {0, 0, 0};
    Bars bars = new Bars(names, votes);

    public Main() {
        setLayout(new BorderLayout());
        JLabel title = new JLabel("What do you drink?", JLabel.CENTER);
        title.setFont(new Font("Serif", Font.BOLD, 24));
        add(title, BorderLayout.NORTH);
        add(bars, BorderLayout.CENTER);
        JPanel buttons = new JPanel();
        for (String n : names) {
            JButton b = new JButton(n);
            b.addActionListener(this);
            buttons.add(b);
        }
        add(buttons, BorderLayout.SOUTH);
    }

    public void actionPerformed(ActionEvent e) {
        for (int i = 0; i < names.length; i++) {
            if (e.getActionCommand().equals(names[i])) {
                votes[i]++;
            }
        }
        bars.repaint();
    }

    public static void main(String[] args) {
        JFrame frame = new JFrame("Canteen Poll");
        frame.add(new Main());
        frame.setSize(360, 310);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setVisible(true);
    }
}`,picture:e.jsx(f,{votes:[2,1,3],w:290,label:"Juice leads",extra:e.jsx(v,{children:"Reset"})}),tests:[{label:"The checker votes: Tea, Juice, Juice, Reset",look:`javax.swing.JPanel p = FhT.find(f, Bars.class, 1);
javax.swing.JLabel l = FhT.find(f, javax.swing.JLabel.class, 1);
String[] clicks = {"Tea", "Juice", "Juice", "Reset"};
for (String c : clicks) {
FhT.button(f, c).doClick();
java.awt.image.BufferedImage im = FhT.shot(p);
String s = c + ":";
for (int i = 0; i < 3; i++) {
int top = 0;
while (top < 150 && FhT.colour(new java.awt.Color(im.getRGB(60 + i * 100, top))).equals("238,238,238")) top++;
s += " " + (150 - top) / 15;
}
System.out.println(s + ", " + l.getText());
}`,expect:`Tea: 1 0 0, Tea leads
Juice: 1 0 1, It is a tie
Juice: 1 0 2, Juice leads
Reset: 0 0 0, What do you drink?`},{hidden:!0,label:"Another vote",look:`javax.swing.JPanel p = FhT.find(f, Bars.class, 1);
javax.swing.JLabel l = FhT.find(f, javax.swing.JLabel.class, 1);
String[] clicks = {"Coffee", "Coffee", "Reset", "Tea", "Coffee", "Juice", "Coffee"};
for (String c : clicks) {
FhT.button(f, c).doClick();
java.awt.image.BufferedImage im = FhT.shot(p);
String s = c + ":";
for (int i = 0; i < 3; i++) {
int top = 0;
while (top < 150 && FhT.colour(new java.awt.Color(im.getRGB(60 + i * 100, top))).equals("238,238,238")) top++;
s += " " + (150 - top) / 15;
}
System.out.println(s + ", " + l.getText());
}`}],hintCount:3,served:!0}},u=N,M=[{label:"The Mission",kicker:"ALL SIX TOPICS, ONE WINDOW",title:"The canteen asks: tea, coffee or juice?",blocks:[e.jsx(h,{children:"The canteen wants to know what to buy more of. Your program shows three buttons and three bars. This is the finished window, drawn in the page. Vote a little, then name the tool behind each part:"}),e.jsx(A,{}),e.jsx(d,{children:"A bigger program is the small ones you know, each in its place: draw, arrange, listen, repaint."})]},{label:"The Plan",kicker:"WHO DOES WHAT",title:"One class draws, one class listens, the array is shared",blocks:[e.jsxs(h,{children:["Two classes, each with one job. ",e.jsx("code",{children:"Bars"})," only draws what is in the array ",e.jsx("code",{children:"votes"}),". ",e.jsx("code",{children:"Main"})," arranges the window and changes the array. Both hold a reference to the ",e.jsx("strong",{children:"same"})," array, so ",e.jsx("code",{children:"Bars"})," sees every new vote:"]}),e.jsx("div",{style:j,children:`Main  -- votes --+                       click: votes[i]++;  bars.repaint();
                 +--> [ 2 | 1 | 3 ]
Bars  -- votes --+                       paintComponent: h = votes[i] * 15`}),e.jsx(h,{children:"The only sum you need is the one for a bar:"}),e.jsx(O,{}),e.jsx(k,{color:a.blue,icon:"📐",children:"Keep the data (votes) apart from the picture (Bars). Then you can later draw a pie in place of the bars and change nothing else."}),e.jsx(d,{children:"Data in one place, drawing in another, and repaint() to join them."})]},{label:"Build It",kicker:"THREE STEPS",title:"From bars to a finished poll",blocks:[u.bars,u.poll,u.winner,e.jsx(d,{children:"That is a complete GUI application: frame, font, colours, shapes, layouts, events. In the lab, Experiments 9 and 10 ask for nothing you haven't done here."})]}],I=[{q:"Bars stand on the floor y = 150. Where does a bar of height 60 begin?",options:["y = 210","y = 90","y = 60","y = 150"],served:!0},{q:"Bars never gets the new votes passed to it, and still draws them. Why?",options:["repaint() sends them","votes is static","Java copies the array at each click","Main and Bars refer to the same array object"],served:!0},{q:"Three buttons, one listener. How is the drink found in this program?",options:["getActionCommand() gives the button's text","The buttons have numbers","getSource() gives an int","By the mouse position"],served:!0},{q:"The three buttons sit in a row at the bottom. Which layouts make that happen?",options:["Two GridLayouts","Only BorderLayout","A FlowLayout panel in the SOUTH of a BorderLayout","setBounds for each button"],served:!0}];function U(t){return e.jsx(B,{...t,unitId:"Unit13_8",crumb:"MODULE 13 › LESSON 13.8",title:"Capstone: The Canteen Poll",sections:M,quiz:I,next:{title:"Theory Corner — frames, fonts, shapes, layouts and events",text:"The exam answers for syllabus Unit V, at 3, 5 and 14 marks."}})}export{N as EXERCISES,U as default};
