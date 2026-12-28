import{j as e}from"./index-bKGtgwdj.js";import{A as m}from"./AssignmentShell-BKKUvytB.js";import{h as i,F as d}from"./CodeExercise-Cgpj2cX0.js";import"./Lesson-BnauvtxQ.js";import"./programs-BSGSBUqq.js";import"./TestShell-CRXFZ9eh.js";import"./grade-CIlBGfYX.js";const n=({children:t})=>e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," ",t]}),a=({title:t,h:r,col:s,grid:h,grid3:l,style:c,children:u})=>e.jsx(d,{title:t,width:330,height:r,children:e.jsx("div",{style:{height:"100%",boxSizing:"border-box",padding:4,fontSize:13,fontWeight:700,gap:6,justifyContent:s?"space-between":"center",alignItems:"center",...h||l?{display:"grid",gridTemplateColumns:l?"1fr 1fr 1fr":"1fr 1fr",alignItems:"stretch"}:{display:"flex",flexDirection:s?"column":"row"},...c},children:u})}),o=[{q:"Which line lets a program use JFrame, JLabel, JButton and the other Swing parts?",options:["import java.awt.JFrame;","import java.swing.*;","import javax.swing.*;","import swing.*;"]},{q:"Which line makes a window with Fees in its title bar?",options:['JFrame f = JFrame("Fees");','JFrame f = new Frame("Fees");','JFrame f = new JFrame("Fees");',"JFrame f = new JFrame(Fees);"]},{q:"The frame is ready. Which line makes it appear on the screen?",options:['frame.setVisible("true");',"frame.setVisible();","frame.setVisible(true);","frame.visible = true;"]},{q:"Which line makes a Serif font of size 24 that is bold AND italic?",options:['new Font("Serif", "BOLD ITALIC", 24)','new Font("Serif", Font.BOLD | Font.ITALIC, 24)','new Font("Serif", Font.BOLD, Font.ITALIC, 24)','new Font(Font.BOLD | Font.ITALIC, "Serif", 24)']},{q:"Which line makes the TEXT of a label blue?",options:["label.setColor(Color.BLUE);",'label.setForeground("blue");',"label.setForeground(Color.BLUE);","label.setTextColor(Color.BLUE);"]},{q:"Which line gives a panel a table of 3 rows and 2 columns?",options:["panel.setGrid(3, 2);","panel.setLayout(GridLayout(3, 2));","panel.setLayout(new GridLayout(2, 3));","panel.setLayout(new GridLayout(3, 2));"]},{q:"Which line puts the button along the bottom edge of the frame?",options:["frame.add(BorderLayout.SOUTH, button, 1);","frame.add(button, BorderLayout.BOTTOM);","frame.add(button, BorderLayout.SOUTH);","frame.add(button, SOUTH);"]},{q:"You extend JPanel to draw on it. Which method header is right?",options:["public int paintComponent(Graphics g)","public void paintComponent()","public void paintComponent(Graphics g)","void paintComponent(Graphics g)"]},{q:"A class implements ActionListener. Which method must it have?",options:["public void actionPerformed()","public void actionPerformed(ActionEvent e)","public void onClick(ActionEvent e)","void actionPerformed(ActionEvent e)"]},{q:"The class Main implements ActionListener and has a JButton called save. Which line in its constructor makes Main hear the clicks on save?",options:["addActionListener(save, this);","save.actionPerformed(this);","save.addActionListener(this);","this.addActionListener(save);"]},{q:"Program: The hostel office window",program:{kind:"write",id:"t5aOffice",gui:!0,title:"The hostel office window",task:e.jsx(e.Fragment,{children:e.jsxs(n,{children:["make a window with the title ",e.jsx("code",{children:"Hostel Office"}),", 320 wide and 150 high, that shows the label ",e.jsx("code",{children:"Open from 8 to 6"}),". The program must end when the window is closed (EXIT_ON_CLOSE)."]})}),picture:e.jsx(a,{title:"Hostel Office",h:70,children:"Open from 8 to 6"}),starter:`import javax.swing.*;

public class Main {
    public static void main(String[] args) {
        // TODO: make the window, add the label, set size and close operation, show it

    }
}`,tests:[{label:"The checker looks at your window",look:`System.out.println("Title: " + f.getTitle());
System.out.println("Size: " + f.getWidth() + " x " + f.getHeight());
System.out.println("Label: " + FhT.find(f, javax.swing.JLabel.class, 1).getText());`,expect:`Title: Hostel Office
Size: 320 x 150
Label: Open from 8 to 6`}],hintCount:2,served:!0,chars:247}},{q:"Program: Bus pass: three parts on a panel",program:{kind:"write",id:"t5aPass",gui:!0,title:"Bus pass: three parts on a panel",task:e.jsx(e.Fragment,{children:e.jsxs(n,{children:["make the window ",e.jsx("code",{children:"Bus Pass"})," (360 x 120). On a JPanel put the label ",e.jsx("code",{children:"Route 5C"}),", the label ",e.jsx("code",{children:"Valid till June"})," and the button ",e.jsx("code",{children:"Renew"}),", in this order."]})}),picture:e.jsxs(a,{title:"Bus Pass",h:46,children:["Route 5C  Valid till June ",e.jsx(i,{children:"Renew"})]}),starter:`import javax.swing.*;

public class Main {
    public static void main(String[] args) {
        JFrame frame = new JFrame("Bus Pass");
        // TODO: make a panel, add the two labels and the button, add the panel to the frame

        frame.setSize(360, 120);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setVisible(true);
    }
}`,tests:[{label:"The checker looks at your window",look:`System.out.println("Title: " + f.getTitle());
System.out.println("Size: " + f.getWidth() + " x " + f.getHeight());
FhT.describe(f.getContentPane(), "");`,expect:`Title: Bus Pass
Size: 360 x 120
BorderLayout
  CENTER: JPanel
    FlowLayout
      JLabel [Route 5C]
      JLabel [Valid till June]
      JButton [Renew]`}],hintCount:2,served:!0,chars:347}},{q:"Program: Science Fair banner",program:{kind:"write",id:"t5aFair",gui:!0,title:"Science Fair banner",task:e.jsx(e.Fragment,{children:e.jsxs(n,{children:["make the window ",e.jsx("code",{children:"Banner"})," (420 x 140) with the label ",e.jsx("code",{children:"Science Fair 2027"}),", written in the font Serif, bold and italic, size 34."]})}),picture:e.jsx(a,{title:"Banner",h:64,children:e.jsx("span",{style:{fontFamily:"serif",fontStyle:"italic",fontSize:28},children:"Science Fair 2027"})}),starter:`import java.awt.Font;
import javax.swing.*;

public class Main {
    public static void main(String[] args) {
        JFrame frame = new JFrame("Banner");
        // TODO: make the label, make the font, give the font to the label, add the label

        frame.setSize(420, 140);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setVisible(true);
    }
}`,tests:[{label:"The checker looks at your window",look:`System.out.println("Title: " + f.getTitle());
System.out.println("Label: " + FhT.find(f, javax.swing.JLabel.class, 1).getText());
System.out.println("Font: " + FhT.font(FhT.find(f, javax.swing.JLabel.class, 1).getFont()));`,expect:`Title: Banner
Label: Science Fair 2027
Font: Serif bold italic 34`}],hintCount:2,served:!0,chars:352}},{q:"Program: The exit sign",program:{kind:"write",id:"t5aExit",gui:!0,title:"The exit sign",task:e.jsx(e.Fragment,{children:e.jsxs(n,{children:["make the window ",e.jsx("code",{children:"Sign"})," (240 x 120) with a label ",e.jsx("code",{children:"EXIT"}),": white text on a red background."]})}),picture:e.jsx(a,{title:"Sign",h:56,style:{background:"red",color:"#fff"},children:"EXIT"}),starter:`import java.awt.Color;
import javax.swing.*;

public class Main {
    public static void main(String[] args) {
        JFrame frame = new JFrame("Sign");
        JLabel sign = new JLabel("EXIT", JLabel.CENTER);
        // TODO: white text, red background, and make the label paint its background

        frame.add(sign);
        frame.setSize(240, 120);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setVisible(true);
    }
}`,tests:[{label:"The checker looks at your window",look:`System.out.println("Text: " + FhT.find(f, javax.swing.JLabel.class, 1).getText() + ", " + FhT.colour(FhT.find(f, javax.swing.JLabel.class, 1).getForeground()));
System.out.println("Behind: " + FhT.colour(FhT.find(f, javax.swing.JLabel.class, 1).getBackground()));
System.out.println("Background is painted: " + FhT.find(f, javax.swing.JLabel.class, 1).isOpaque());`,expect:`Text: EXIT, white
Behind: red
Background is painted: true`}],hintCount:2,served:!0,chars:365}},{q:"Program: A colour turned grey",program:{kind:"write",id:"t5aGrey",title:"A colour turned grey",task:e.jsx(e.Fragment,{children:e.jsxs(n,{children:["read the red, green and blue parts of a colour (0 to 255) and turn the colour into a grey: each part of the grey is the average of the three (whole number). Ask with ",e.jsx("code",{children:"Red: "}),", ",e.jsx("code",{children:"Green: "})," and ",e.jsx("code",{children:"Blue: "}),". Make two Color objects, and print the first as ",e.jsx("code",{children:"Colour: 200 100 30"})," and the grey as ",e.jsx("code",{children:"Grey: 110 110 110"}),", using the getters of the Color objects. No window is needed."]})}),tests:[{inputs:["200","100","30"],expect:`Red: 200
Green: 100
Blue: 30
Colour: 200 100 30
Grey: 110 110 110`},{inputs:["255","255","255"],hidden:!0},{inputs:["0","0","10"],hidden:!0}],hintCount:2,served:!0,chars:483}},{q:"Program: A form in a grid",program:{kind:"write",id:"t5aForm",gui:!0,title:"A form in a grid",task:e.jsx(e.Fragment,{children:e.jsxs(n,{children:["make the window ",e.jsx("code",{children:"New Student"})," (340 x 160) with a panel that has a GridLayout of 3 rows and 2 columns: the label ",e.jsx("code",{children:"Name:"})," and a text field, the label ",e.jsx("code",{children:"Register no:"})," and a text field, the button ",e.jsx("code",{children:"Save"})," and the button ",e.jsx("code",{children:"Clear"}),"."]})}),picture:e.jsxs(a,{title:"New Student",h:90,grid:!0,children:[["Name:","","Register no:",""].map((t,r)=>e.jsx("span",{style:t?{}:{background:"#fff",border:"1px solid #7a8a99"},children:t},r)),e.jsx(i,{children:"Save"}),e.jsx(i,{children:"Clear"})]}),starter:`import java.awt.GridLayout;
import javax.swing.*;

public class Main {
    public static void main(String[] args) {
        JFrame frame = new JFrame("New Student");
        // TODO: make the panel with a 3 x 2 grid and add its six parts, row by row

        frame.add(form);
        frame.setSize(340, 160);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setVisible(true);
    }
}`,tests:[{label:"The checker looks at your window",look:`System.out.println("Title: " + f.getTitle());
FhT.describe(f.getContentPane(), "");`,expect:`Title: New Student
BorderLayout
  CENTER: JPanel
    GridLayout 3 x 2
      JLabel [Name:]
      JTextField []
      JLabel [Register no:]
      JTextField []
      JButton [Save]
      JButton [Clear]`}],hintCount:2,served:!0,chars:466}},{q:"Program: A music player with borders",program:{kind:"write",id:"t5aPlayer",gui:!0,title:"A music player with borders",task:e.jsx(e.Fragment,{children:e.jsxs(n,{children:["make the window ",e.jsx("code",{children:"Player"})," (360 x 180): the label ",e.jsx("code",{children:"Now playing"})," at the top (NORTH), the label ",e.jsx("code",{children:"Vande Mataram"})," in the middle (CENTER), and at the bottom (SOUTH) a panel with the buttons ",e.jsx("code",{children:"Back"}),", ",e.jsx("code",{children:"Play"})," and ",e.jsx("code",{children:"Next"}),"."]})}),picture:e.jsxs(a,{title:"Player",h:110,col:!0,children:[e.jsx("span",{children:"Now playing"}),e.jsx("span",{children:"Vande Mataram"}),e.jsxs("span",{style:{display:"flex",gap:6},children:[e.jsx(i,{children:"Back"}),e.jsx(i,{children:"Play"}),e.jsx(i,{children:"Next"})]})]}),starter:`import java.awt.BorderLayout;
import javax.swing.*;

public class Main {
    public static void main(String[] args) {
        JFrame frame = new JFrame("Player");
        // TODO: a panel with the three buttons, then the three parts of the frame

        frame.setSize(360, 180);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setVisible(true);
    }
}`,tests:[{label:"The checker looks at your window",look:`System.out.println("Title: " + f.getTitle());
FhT.describe(f.getContentPane(), "");`,expect:`Title: Player
BorderLayout
  NORTH: JLabel [Now playing]
  CENTER: JLabel [Vande Mataram]
  SOUTH: JPanel
    FlowLayout
      JButton [Back]
      JButton [Play]
      JButton [Next]`}],hintCount:2,served:!0,chars:503}},{q:"Program: Draw a No Entry sign",program:{kind:"write",id:"t5aNoEntry",gui:!0,title:"Draw a No Entry sign",task:e.jsx(e.Fragment,{children:e.jsxs(n,{children:["on a panel, draw a filled red circle whose box starts at (60, 20) and is 120 wide and 120 high. On it draw a filled white bar that starts at (80, 70), 80 wide and 20 high. Then write ",e.jsx("code",{children:"NO ENTRY"})," in black at (90, 165). The window ",e.jsx("code",{children:"Road Sign"})," is 260 x 230."]})}),picture:e.jsxs(d,{title:"Road Sign",width:250,height:180,children:[e.jsx("div",{style:{position:"absolute",left:60,top:20,width:120,height:120,borderRadius:"50%",background:"red"}}),e.jsx("div",{style:{position:"absolute",left:80,top:70,width:80,height:20,background:"#fff"}}),e.jsx("div",{style:{position:"absolute",left:90,top:152,fontSize:12},children:"NO ENTRY"})]}),starter:`import java.awt.*;
import javax.swing.*;

public class Main extends JPanel {
    // TODO: override paintComponent: red circle, white bar, black text


    public static void main(String[] args) {
        JFrame frame = new JFrame("Road Sign");
        frame.add(new Main());
        frame.setSize(260, 230);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setVisible(true);
    }
}`,tests:[{label:"The checker looks at your window",look:`javax.swing.JPanel p = FhT.find(f, javax.swing.JPanel.class, 1);
int[][] at = { { 120, 40 }, { 70, 80 }, { 120, 80 }, { 85, 72 }, { 120, 130 }, { 62, 22 } };
String[] name = { "Above the bar", "Left of the bar", "Middle of the bar", "Corner of the bar", "Below the bar", "Corner of the circle's box is red" };
for (int i = 0; i < 5; i++) System.out.println(name[i] + ": " + FhT.pixel(p, at[i][0], at[i][1]));
System.out.println(name[5] + ": " + FhT.pixel(p, 62, 22).equals("red"));`,expect:`Above the bar: red
Left of the bar: red
Middle of the bar: white
Corner of the bar: white
Below the bar: red
Corner of the circle's box is red: false`}],hintCount:2,served:!0,chars:469}},{q:"Program: A button that greets",program:{kind:"write",id:"t5aGreet",gui:!0,title:"A button that greets",task:e.jsx(e.Fragment,{children:e.jsxs(n,{children:["a panel shows the label ",e.jsx("code",{children:"Press the button"})," and the button ",e.jsx("code",{children:"Greet"}),". When the button is clicked, the label changes to ",e.jsx("code",{children:"Good morning!"}),". The window ",e.jsx("code",{children:"Greeter"})," is 320 x 110."]})}),picture:e.jsxs(a,{title:"Greeter",h:46,children:["Press the button ",e.jsx(i,{children:"Greet"})]}),starter:`import java.awt.event.*;
import javax.swing.*;

public class Main extends JPanel implements ActionListener {
    JLabel label = new JLabel("Press the button");
    JButton greet = new JButton("Greet");

    public Main() {
        // TODO: add the label and the button, and sign up as the button's listener

    }

    // TODO: write actionPerformed: it changes the text of the label


    public static void main(String[] args) {
        JFrame frame = new JFrame("Greeter");
        frame.add(new Main());
        frame.setSize(320, 110);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setVisible(true);
    }
}`,tests:[{label:"The checker looks at your window",look:`System.out.println("Before: " + FhT.find(f, javax.swing.JLabel.class, 1).getText());
FhT.button(f, "Greet").doClick();
System.out.println("After a click: " + FhT.find(f, javax.swing.JLabel.class, 1).getText());`,expect:`Before: Press the button
After a click: Good morning!`}],hintCount:2,served:!0,chars:496}},{q:"Program: Do you agree?",program:{kind:"write",id:"t5aTerms",gui:!0,title:"Do you agree?",task:e.jsx(e.Fragment,{children:e.jsxs(n,{children:["a panel shows the check box ",e.jsx("code",{children:"I agree"})," and the label ",e.jsx("code",{children:"Please tick the box"}),". When the box is ticked, the label says ",e.jsx("code",{children:"Thank you"}),". When the tick is removed, it says ",e.jsx("code",{children:"Please tick the box"})," again. The window ",e.jsx("code",{children:"Library Rules"})," is 340 x 110."]})}),picture:e.jsx(a,{title:"Library Rules",h:46,children:"☑ I agree  Thank you"}),starter:`import java.awt.event.*;
import javax.swing.*;

public class Main extends JPanel implements ActionListener {
    JCheckBox agree = new JCheckBox("I agree");
    JLabel label = new JLabel("Please tick the box");

    public Main() {
        add(agree);
        add(label);
        // TODO: sign up as the listener of the check box

    }

    public void actionPerformed(ActionEvent e) {
        // TODO: ticked: "Thank you". Not ticked: "Please tick the box"

    }

    public static void main(String[] args) {
        JFrame frame = new JFrame("Library Rules");
        frame.add(new Main());
        frame.setSize(340, 110);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setVisible(true);
    }
}`,tests:[{label:"The checker looks at your window",look:`javax.swing.JCheckBox b = FhT.find(f, javax.swing.JCheckBox.class, 1);
System.out.println(FhT.text(b) + " " + FhT.find(f, javax.swing.JLabel.class, 1).getText());
for (int i = 1; i <= 3; i++) { b.doClick(); System.out.println("Click " + i + ": " + FhT.find(f, javax.swing.JLabel.class, 1).getText()); }`,expect:`JCheckBox [I agree] Please tick the box
Click 1: Thank you
Click 2: Please tick the box
Click 3: Thank you`}],hintCount:2,served:!0,chars:568}}];function j(t){return e.jsx(m,{...t,unitId:"UnitT5A_1",crumb:"UNIT V › ASSIGNMENT 1",title:"Assignment 1: Java Syntax",about:"Syllabus Unit V (Module 13): frames, labels and panels, fonts, colours, shapes, layout managers and listeners. Choose the right Java, then write ten small programs. The checker opens your window, looks at it and clicks in it.",minutes:60,quiz:o})}const k=o,F=Object.fromEntries(o.filter(t=>t.program).map(t=>[t.program.id,t.program]));export{F as EXERCISES,k as QUESTIONS,j as default};
