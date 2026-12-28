import{j as e}from"./index-bKGtgwdj.js";import{A as p}from"./AssignmentShell-BKKUvytB.js";import{h as o,F as r}from"./CodeExercise-Cgpj2cX0.js";import"./Lesson-BnauvtxQ.js";import"./programs-BSGSBUqq.js";import"./TestShell-CRXFZ9eh.js";import"./grade-CIlBGfYX.js";const t=({children:n})=>e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," ",n]}),a=({title:n,h:i,col:s,grid:l,grid3:c,style:h,children:u})=>e.jsx(r,{title:n,width:330,height:i,children:e.jsx("div",{style:{height:"100%",boxSizing:"border-box",padding:4,fontSize:13,fontWeight:700,gap:6,justifyContent:s?"space-between":"center",alignItems:"center",...l||c?{display:"grid",gridTemplateColumns:c?"1fr 1fr 1fr":"1fr 1fr",alignItems:"stretch"}:{display:"flex",flexDirection:s?"column":"row"},...h},children:u})}),d=[{q:"What does this print?",code:`Color a = new Color(10, 20, 30);
Color b = new Color(a.getBlue(), a.getGreen(), a.getRed());
System.out.println(b.getRed() + " " + b.getGreen() + " " + b.getBlue());`,options:["10 20 30","30 20 10","30 30 30","60"]},{q:"What does this print?",code:`int style = Font.PLAIN;
boolean bold = true, italic = false;
if (bold) style = style | Font.BOLD;
if (italic) style = style | Font.ITALIC;
Font f = new Font("Serif", style, 20);
System.out.println(f.isBold() + " " + f.isItalic() + " " + f.isPlain());`,options:["false false true","true false false","true false true","true true false"]},{q:"What does this print?",code:`class Bell implements ActionListener {
    int rings = 0;
    public void actionPerformed(ActionEvent e) { rings++; }
}
// in main:
Bell bell = new Bell();
JButton b = new JButton("Ring");
b.addActionListener(bell);
b.addActionListener(bell);
b.doClick();
b.doClick();
b.doClick();
System.out.println(bell.rings);`,options:["0","2","3","6"]},{q:"The panel is a grid that is filled row by row. Which row and column does E stand in, and what does this print?",code:`JPanel p = new JPanel(new GridLayout(2, 3));
for (String s : new String[] { "A", "B", "C", "D", "E", "F" }) {
    p.add(new JLabel(s));
}
JLabel x = (JLabel) p.getComponent(4);
System.out.println(x.getText() + " " + p.getComponentCount());`,options:["Row 1, column 3. Prints E 5","Row 2, column 1. Prints D 6","Row 2, column 2. Prints E 6","Row 3, column 1. Prints E 6"]},{q:"This loop works out where to draw three bars that stand on the floor y = 150. What does it print?",code:`int[] marks = { 4, 7, 5 };
for (int i = 0; i < marks.length; i++) {
    int h = marks[i] * 10;
    System.out.print((20 + i * 50) + "," + (150 - h) + " ");
}`,options:["0,110 50,80 100,100","20,110 70,80 120,100","20,190 70,220 120,200","20,40 70,70 120,50"]},{q:"What does this print?",code:`JCheckBox box = new JCheckBox("Hosteller");
box.doClick();
box.doClick();
box.doClick();
System.out.println(box.isSelected() + " " + box.getText());`,options:["3 Hosteller","false Hosteller","true","true Hosteller"]},{q:"What does this print?",code:`JTextField a = new JTextField("12");
JTextField b = new JTextField("5");
System.out.println(a.getText() + b.getText());
System.out.println(Integer.parseInt(a.getText()) + Integer.parseInt(b.getText()));`,options:[`125
125`,`125
17`,`17
125`,`17
17`]},{q:"What does this print?",code:`class Lamp implements ActionListener {
    boolean on = false;
    JButton b = new JButton("Off");
    Lamp() { b.addActionListener(this); }
    public void actionPerformed(ActionEvent e) {
        on = !on;
        b.setText(on ? "On" : "Off");
        System.out.print(b.getText() + " ");
    }
}
// in main:
Lamp lamp = new Lamp();
lamp.b.doClick();
lamp.b.doClick();
lamp.b.doClick();`,options:["Off Off Off","Off On Off","On Off On","On On On"]},{q:"A game keeps a box as a Rectangle(x, y, width, height). What does this print?",code:`Rectangle box = new Rectangle(50, 40, 30, 30);
System.out.print(box.contains(60, 50) + " ");
box.x = box.x + 40;
System.out.print(box.contains(60, 50) + " ");
System.out.println(box.contains(100, 50));`,options:["false false true","true false false","true false true","true true true"]},{q:"The break after LEFT was forgotten. What does this print?",code:`int x = 100;
int key = KeyEvent.VK_LEFT;
switch (key) {
    case KeyEvent.VK_LEFT:  x -= 20;
    case KeyEvent.VK_RIGHT: x += 20; break;
    case KeyEvent.VK_UP:    x = 0;
}
System.out.println(x);`,options:["0","100","120","80"]},{q:"Program: Book until it is full",program:{kind:"write",id:"t5bSeats",gui:!0,title:"Book until it is full",task:e.jsx(e.Fragment,{children:e.jsxs(t,{children:["a panel shows the label ",e.jsx("code",{children:"Seats left: 3"})," and the button ",e.jsx("code",{children:"Book"}),". Each click books one seat. When no seat is left the label says ",e.jsx("code",{children:"Full"}),", and further clicks change nothing. The window ",e.jsx("code",{children:"Van"})," is 300 x 110."]})}),picture:e.jsxs(a,{title:"Van",h:46,children:["Seats left: 3 ",e.jsx(o,{children:"Book"})]}),starter:`import java.awt.event.*;
import javax.swing.*;

public class Main extends JPanel implements ActionListener {
    int left = 3;
    JLabel label = new JLabel("Seats left: 3");
    JButton book = new JButton("Book");

    public Main() {
        add(label);
        add(book);
        book.addActionListener(this);
    }

    public void actionPerformed(ActionEvent e) {
        // TODO: one seat less, but never below 0; then "Full" or "Seats left: ..."

    }

    public static void main(String[] args) {
        JFrame frame = new JFrame("Van");
        frame.add(new Main());
        frame.setSize(300, 110);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setVisible(true);
    }
}`,tests:[{label:"The checker looks at your window",look:`System.out.println("Start: " + FhT.find(f, javax.swing.JLabel.class, 1).getText());
for (int i = 1; i <= 5; i++) { FhT.button(f, "Book").doClick(); System.out.println("Click " + i + ": " + FhT.find(f, javax.swing.JLabel.class, 1).getText()); }`,expect:`Start: Seats left: 3
Click 1: Seats left: 2
Click 2: Seats left: 1
Click 3: Full
Click 4: Full
Click 5: Full`},{hidden:!0,change:[["left = 3","left = 5"]],look:'for (int i = 1; i <= 6; i++) { FhT.button(f, "Book").doClick(); System.out.println("Click " + i + ": " + FhT.find(f, javax.swing.JLabel.class, 1).getText()); }'}],hintCount:2,served:!0,chars:556}},{q:"Program: Celsius to Fahrenheit",program:{kind:"write",id:"t5bTemp",gui:!0,title:"Celsius to Fahrenheit",task:e.jsx(e.Fragment,{children:e.jsxs(t,{children:["the user types a temperature in Celsius in a text field and clicks ",e.jsx("code",{children:"Convert"}),". The label then shows it in Fahrenheit (C x 9 / 5 + 32), for example ",e.jsx("code",{children:"98.6 F"})," for 37. If the text is not a number, show ",e.jsx("code",{children:"Type a number"}),". The window ",e.jsx("code",{children:"Temperature"})," is 340 x 110, and the label starts with ",e.jsx("code",{children:"?"}),"."]})}),picture:e.jsxs(a,{title:"Temperature",h:46,children:[e.jsx("span",{style:{background:"#fff",border:"1px solid #7a8a99",width:60},children:"37"}),e.jsx(o,{children:"Convert"})," 98.6 F"]}),starter:`import java.awt.event.*;
import javax.swing.*;

public class Main extends JPanel implements ActionListener {
    JTextField field = new JTextField(6);
    JButton convert = new JButton("Convert");
    JLabel answer = new JLabel("?");

    public Main() {
        add(field);
        add(convert);
        add(answer);
        convert.addActionListener(this);
    }

    public void actionPerformed(ActionEvent e) {
        // TODO: try: read the number, work out Fahrenheit, show it. catch: "Type a number"

    }

    public static void main(String[] args) {
        JFrame frame = new JFrame("Temperature");
        frame.add(new Main());
        frame.setSize(340, 110);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setVisible(true);
    }
}`,tests:[{label:"The checker looks at your window",look:`javax.swing.JTextField t = FhT.find(f, javax.swing.JTextField.class, 1);
for (String s : new String[] { "37", "hot", "0" }) { t.setText(s); FhT.button(f, "Convert").doClick(); System.out.println(s + ": " + FhT.find(f, javax.swing.JLabel.class, 1).getText()); }`,expect:`37: 98.6 F
hot: Type a number
0: 32.0 F`},{hidden:!0,label:"Other values",look:`javax.swing.JTextField t = FhT.find(f, javax.swing.JTextField.class, 1);
for (String s : new String[] { "-40", "12.5", "" }) { t.setText(s); FhT.button(f, "Convert").doClick(); System.out.println("[" + s + "]: " + FhT.find(f, javax.swing.JLabel.class, 1).getText()); }`}],hintCount:2,served:!0,chars:661}},{q:"Program: Two teams, one listener",program:{kind:"write",id:"t5bScore",gui:!0,title:"Two teams, one listener",task:e.jsx(e.Fragment,{children:e.jsxs(t,{children:["two buttons, ",e.jsx("code",{children:"Red +1"})," and ",e.jsx("code",{children:"Blue +1"}),", share one listener. The label starts with ",e.jsx("code",{children:"Red 0 - 0 Blue"})," and shows the score after every click. The window ",e.jsx("code",{children:"Kabaddi"})," is 380 x 110."]})}),picture:e.jsxs(a,{title:"Kabaddi",h:46,children:[e.jsx(o,{children:"Red +1"})," Red 2 - 1 Blue ",e.jsx(o,{children:"Blue +1"})]}),starter:`import java.awt.event.*;
import javax.swing.*;

public class Main extends JPanel implements ActionListener {
    int red, blue;
    JButton redButton = new JButton("Red +1");
    JButton blueButton = new JButton("Blue +1");
    JLabel score = new JLabel("Red 0 - 0 Blue");

    public Main() {
        add(redButton);
        add(score);
        add(blueButton);
        // TODO: sign up with BOTH buttons

    }

    public void actionPerformed(ActionEvent e) {
        // TODO: which button was it? One point for that team, then show the score

    }

    public static void main(String[] args) {
        JFrame frame = new JFrame("Kabaddi");
        frame.add(new Main());
        frame.setSize(380, 110);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setVisible(true);
    }
}`,tests:[{label:"The checker looks at your window",look:`System.out.println("Start: " + FhT.find(f, javax.swing.JLabel.class, 1).getText());
for (String s : new String[] { "Red +1", "Red +1", "Blue +1", "Red +1" }) { FhT.button(f, s).doClick(); System.out.println(s + ": " + FhT.find(f, javax.swing.JLabel.class, 1).getText()); }`,expect:`Start: Red 0 - 0 Blue
Red +1: Red 1 - 0 Blue
Red +1: Red 2 - 0 Blue
Blue +1: Red 2 - 1 Blue
Red +1: Red 3 - 1 Blue`},{hidden:!0,look:'for (String s : new String[] { "Blue +1", "Blue +1", "Red +1", "Blue +1", "Red +1" }) { FhT.button(f, s).doClick(); System.out.println(s + ": " + FhT.find(f, javax.swing.JLabel.class, 1).getText()); }'}],hintCount:2,served:!0,chars:666}},{q:"Program: Fare from a list",program:{kind:"write",id:"t5bFare",gui:!0,title:"Fare from a list",task:e.jsx(e.Fragment,{children:e.jsxs(t,{children:["a combo box offers ",e.jsx("code",{children:"Adyar"}),", ",e.jsx("code",{children:"Guindy"})," and ",e.jsx("code",{children:"Tambaram"}),"; the fares are 10, 15 and 25 rupees, kept in an array in the same order. When the user picks a place, the label shows its fare, for example ",e.jsx("code",{children:"Fare: Rs 25"}),". At the start it shows ",e.jsx("code",{children:"Fare: Rs 10"}),". The window ",e.jsx("code",{children:"Bus Fare"})," is 320 x 110."]})}),picture:e.jsxs(a,{title:"Bus Fare",h:46,children:[e.jsx("span",{style:{background:"#fff",border:"1px solid #7a8a99",padding:"1px 6px"},children:"Tambaram ▾"})," Fare: Rs 25"]}),starter:`import java.awt.event.*;
import javax.swing.*;

public class Main extends JPanel implements ActionListener {
    String[] places = {"Adyar", "Guindy", "Tambaram"};
    int[] fares = {10, 15, 25};
    JComboBox<String> place = new JComboBox<>(places);
    JLabel fare = new JLabel("Fare: Rs 10");

    public Main() {
        add(place);
        add(fare);
        // TODO: sign up as the listener of the combo box

    }

    public void actionPerformed(ActionEvent e) {
        // TODO: find the number of the chosen item and show its fare

    }

    public static void main(String[] args) {
        JFrame frame = new JFrame("Bus Fare");
        frame.add(new Main());
        frame.setSize(320, 110);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setVisible(true);
    }
}`,tests:[{label:"The checker looks at your window",look:`javax.swing.JComboBox<?> c = FhT.find(f, javax.swing.JComboBox.class, 1);
System.out.println("Start: " + FhT.find(f, javax.swing.JLabel.class, 1).getText());
for (int i : new int[] { 2, 1, 0 }) { c.setSelectedIndex(i); System.out.println(c.getSelectedItem() + ": " + FhT.find(f, javax.swing.JLabel.class, 1).getText()); }`,expect:`Start: Fare: Rs 10
Tambaram: Fare: Rs 25
Guindy: Fare: Rs 15
Adyar: Fare: Rs 10`},{hidden:!0,change:[["{10, 15, 25}","{12, 18, 30}"]],look:`javax.swing.JComboBox<?> c = FhT.find(f, javax.swing.JComboBox.class, 1);
for (int i : new int[] { 1, 2, 0 }) { c.setSelectedIndex(i); System.out.println(c.getSelectedItem() + ": " + FhT.find(f, javax.swing.JLabel.class, 1).getText()); }`}],hintCount:2,served:!0,chars:602}},{q:"Program: A staircase from a loop",program:{kind:"write",id:"t5bStairs",gui:!0,title:"A staircase from a loop",task:e.jsx(e.Fragment,{children:e.jsxs(t,{children:["draw five blue steps with ONE fillRect inside a loop. Every step is 40 wide and stands on the floor y = 180. Step 1 starts at x = 20 and is 30 high, step 2 starts at x = 60 and is 60 high, step 3 starts at x = 100 and is 90 high, and so on. The window ",e.jsx("code",{children:"Stairs"})," is 270 x 240."]})}),picture:e.jsx(r,{title:"Stairs",width:250,height:185,children:[0,1,2,3,4].map(n=>e.jsx("div",{style:{position:"absolute",left:20+n*40,top:180-(n+1)*30,width:40,height:(n+1)*30,background:"blue"}},n))}),starter:`import java.awt.*;
import javax.swing.*;

public class Main extends JPanel {
    public void paintComponent(Graphics g) {
        super.paintComponent(g);
        // TODO: blue, then a loop that draws the five steps

    }

    public static void main(String[] args) {
        JFrame frame = new JFrame("Stairs");
        frame.add(new Main());
        frame.setSize(270, 240);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setVisible(true);
    }
}`,tests:[{label:"The checker looks at your window",look:`javax.swing.JPanel p = FhT.find(f, javax.swing.JPanel.class, 1);
for (int i = 0; i < 5; i++) { int x = 40 + i * 40, h = (i + 1) * 30; System.out.println("Step " + (i + 1) + ": in the step " + FhT.pixel(p, x, 185 - h) + ", at the floor " + FhT.pixel(p, x, 175) + ", blue above it: " + FhT.pixel(p, x, 175 - h).equals("blue")); }
System.out.println("Blue under the floor: " + FhT.pixel(p, 100, 185).equals("blue"));`,expect:`Step 1: in the step blue, at the floor blue, blue above it: false
Step 2: in the step blue, at the floor blue, blue above it: false
Step 3: in the step blue, at the floor blue, blue above it: false
Step 4: in the step blue, at the floor blue, blue above it: false
Step 5: in the step blue, at the floor blue, blue above it: false
Blue under the floor: false`}],hintCount:2,served:!0,chars:405}},{q:"Program: A 4 x 4 chess board",program:{kind:"write",id:"t5bBoard",gui:!0,title:"A 4 x 4 chess board",task:e.jsx(e.Fragment,{children:e.jsxs(t,{children:["draw a board of 4 rows and 4 columns. Every square is 40 x 40, and the board starts at (20, 20). The first square is black, and the colours change like on a chess board (black, white, black, white; the next row starts with white). Use a loop inside a loop. The window ",e.jsx("code",{children:"Board"})," is 220 x 240."]})}),picture:e.jsx(r,{title:"Board",width:200,height:200,children:Array.from({length:16},(n,i)=>{const s=Math.floor(i/4),l=i%4;return e.jsx("div",{style:{position:"absolute",left:20+l*40,top:20+s*40,width:40,height:40,background:(s+l)%2?"#fff":"#000"}},i)})}),starter:`import java.awt.*;
import javax.swing.*;

public class Main extends JPanel {
    public void paintComponent(Graphics g) {
        super.paintComponent(g);
        // TODO: a loop over the rows, and in it a loop over the columns

    }

    public static void main(String[] args) {
        JFrame frame = new JFrame("Board");
        frame.add(new Main());
        frame.setSize(220, 240);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setVisible(true);
    }
}`,tests:[{label:"The checker looks at your window",look:`javax.swing.JPanel p = FhT.find(f, javax.swing.JPanel.class, 1);
for (int r = 0; r < 4; r++) { for (int c = 0; c < 4; c++) System.out.print(FhT.pixel(p, 40 + c * 40, 40 + r * 40) + " "); System.out.println(); }`,expect:`black white black white
white black white black
black white black white
white black white black`}],hintCount:2,served:!0,chars:461}},{q:"Program: A keypad for a PIN",program:{kind:"write",id:"t5bPin",gui:!0,title:"A keypad for a PIN",task:e.jsx(e.Fragment,{children:e.jsxs(t,{children:["make a panel with a GridLayout of 2 rows and 3 columns and fill it with the buttons ",e.jsx("code",{children:"1"})," to ",e.jsx("code",{children:"6"})," in a loop. They share one listener. The label at the top (NORTH) starts with ",e.jsx("code",{children:"PIN: "}),", and every click adds the button's number to its end, so clicks on 4, 1 and 6 show ",e.jsx("code",{children:"PIN: 416"}),". The window ",e.jsx("code",{children:"Locker"})," is 260 x 180."]})}),picture:e.jsxs(a,{title:"Locker",h:110,grid3:!0,children:[e.jsx("span",{style:{gridColumn:"1 / 4"},children:"PIN: 416"}),["1","2","3","4","5","6"].map(n=>e.jsx(o,{children:n},n))]}),starter:`import java.awt.*;
import java.awt.event.*;
import javax.swing.*;

public class Main extends JPanel implements ActionListener {
    JLabel label = new JLabel("PIN: ");

    public Main() {
        setLayout(new BorderLayout());
        add(label, BorderLayout.NORTH);
        JPanel keys = new JPanel(new GridLayout(2, 3));
        // TODO: a loop: make the buttons 1 to 6, sign up with each, add each to keys

        add(keys, BorderLayout.CENTER);
    }

    public void actionPerformed(ActionEvent e) {
        // TODO: add the text of the clicked button to the end of the label

    }

    public static void main(String[] args) {
        JFrame frame = new JFrame("Locker");
        frame.add(new Main());
        frame.setSize(260, 180);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setVisible(true);
    }
}`,tests:[{label:"The checker looks at your window",look:`System.out.println("[" + FhT.find(f, javax.swing.JLabel.class, 1).getText() + "]");
javax.swing.JButton one = FhT.button(f, "1");
System.out.println(FhT.layout(one.getParent()) + ", " + one.getParent().getComponentCount() + " buttons");
for (String s : new String[] { "4", "1", "6", "6" }) { FhT.button(f, s).doClick(); System.out.println(FhT.find(f, javax.swing.JLabel.class, 1).getText()); }`,expect:`[PIN: ]
GridLayout 2 x 3, 6 buttons
PIN: 4
PIN: 41
PIN: 416
PIN: 4166`},{hidden:!0,look:'for (String s : new String[] { "2", "5", "3" }) { FhT.button(f, s).doClick(); System.out.println(FhT.find(f, javax.swing.JLabel.class, 1).getText()); }'}],hintCount:2,served:!0,chars:655}},{q:"Program: The box follows the mouse",program:{kind:"write",id:"t5bBox",gui:!0,title:"The box follows the mouse",task:e.jsx(e.Fragment,{children:e.jsxs(t,{children:["a green square, 40 x 40, starts with its top left corner at (20, 20). When the mouse is pressed anywhere on the panel, the square jumps there, with its CENTRE at the mouse. The window ",e.jsx("code",{children:"Follow Me"})," is 320 x 240."]})}),picture:e.jsx(r,{title:"Follow Me",width:280,height:130,children:e.jsx("div",{style:{position:"absolute",left:20,top:20,width:40,height:40,background:"#0f0"}})}),starter:`import java.awt.*;
import java.awt.event.*;
import javax.swing.*;

public class Main extends JPanel {
    int x = 20, y = 20;

    class Follow extends MouseAdapter {
        public void mousePressed(MouseEvent e) {
            // TODO: move the square so that its centre is at the mouse, and ask for a new picture

        }
    }

    public Main() {
        // TODO: sign up a new Follow as the mouse listener

    }

    public void paintComponent(Graphics g) {
        super.paintComponent(g);
        g.setColor(Color.GREEN);
        // TODO: draw the square at x, y

    }

    public static void main(String[] args) {
        JFrame frame = new JFrame("Follow Me");
        frame.add(new Main());
        frame.setSize(320, 240);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setVisible(true);
    }
}`,tests:[{label:"The checker looks at your window",look:`javax.swing.JPanel p = FhT.find(f, javax.swing.JPanel.class, 1);
System.out.println("Start: at 40, 40 " + FhT.pixel(p, 40, 40));
FhT.click(p, 150, 100);
System.out.println("Click at 150, 100: centre " + FhT.pixel(p, 150, 100) + ", corner " + FhT.pixel(p, 132, 82) + ", old place green: " + FhT.pixel(p, 40, 40).equals("green"));
FhT.click(p, 200, 60);
System.out.println("Click at 200, 60: centre " + FhT.pixel(p, 200, 60) + ", corner " + FhT.pixel(p, 218, 78) + ", outside green: " + FhT.pixel(p, 223, 60).equals("green"));`,expect:`Start: at 40, 40 green
Click at 150, 100: centre green, corner green, old place green: false
Click at 200, 60: centre green, corner green, outside green: false`},{hidden:!0,look:`javax.swing.JPanel p = FhT.find(f, javax.swing.JPanel.class, 1);
for (int[] at : new int[][] { { 60, 150 }, { 250, 120 } }) { FhT.click(p, at[0], at[1]); System.out.println("Click at " + at[0] + ", " + at[1] + ": centre " + FhT.pixel(p, at[0], at[1]) + ", corner " + FhT.pixel(p, at[0] - 18, at[1] + 18) + ", outside green: " + FhT.pixel(p, at[0] - 23, at[1]).equals("green")); }`}],hintCount:2,served:!0,chars:551}},{q:"Program: Volume with the arrow keys",program:{kind:"write",id:"t5bVolume",gui:!0,title:"Volume with the arrow keys",task:e.jsx(e.Fragment,{children:e.jsxs(t,{children:["a panel shows the volume as a red bar at (20, 40), 30 high and ",e.jsx("code",{children:"volume * 20"})," wide. The volume starts at 5. The UP key makes it 1 louder and the DOWN key 1 softer, but it never goes above 10 or below 0. Other keys do nothing. The window ",e.jsx("code",{children:"Volume"})," is 300 x 150."]})}),picture:e.jsx(r,{title:"Volume",width:270,height:95,children:e.jsx("div",{style:{position:"absolute",left:20,top:40,width:100,height:30,background:"red"}})}),starter:`import java.awt.*;
import java.awt.event.*;
import javax.swing.*;

public class Main extends JPanel {
    int volume = 5;

    class Keys extends KeyAdapter {
        public void keyPressed(KeyEvent e) {
            // TODO: UP: one louder, at most 10. DOWN: one softer, at least 0. Then a new picture

        }
    }

    public Main() {
        // TODO: make the panel able to get key presses, and add a new Keys as its key listener

    }

    public void paintComponent(Graphics g) {
        super.paintComponent(g);
        g.setColor(Color.RED);
        g.fillRect(20, 40, volume * 20, 30);
    }

    public static void main(String[] args) {
        JFrame frame = new JFrame("Volume");
        frame.add(new Main());
        frame.setSize(300, 150);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setVisible(true);
    }
}`,tests:[{label:"The checker looks at your window",look:`javax.swing.JPanel p = FhT.find(f, javax.swing.JPanel.class, 1);
int up = java.awt.event.KeyEvent.VK_UP, down = java.awt.event.KeyEvent.VK_DOWN;
int[][] plan = { { up, 0 }, { up, 1 }, { down, 3 }, { java.awt.event.KeyEvent.VK_A, 2 }, { up, 9 }, { down, 12 } };
String[] name = { "Start", "UP once", "DOWN 3 times", "A twice", "UP 9 times", "DOWN 12 times" };
for (int k = 0; k < plan.length; k++) {
for (int i = 0; i < plan[k][1]; i++) FhT.key(p, plan[k][0]);
int w = 0; while (w < 12 && FhT.pixel(p, 30 + w * 20, 55).equals("red")) w++;
System.out.println(name[k] + ": the bar is " + w * 20 + " wide");
}`,expect:`Start: the bar is 100 wide
UP once: the bar is 120 wide
DOWN 3 times: the bar is 60 wide
A twice: the bar is 60 wide
UP 9 times: the bar is 200 wide
DOWN 12 times: the bar is 0 wide`},{hidden:!0,look:`javax.swing.JPanel p = FhT.find(f, javax.swing.JPanel.class, 1);
int up = java.awt.event.KeyEvent.VK_UP, down = java.awt.event.KeyEvent.VK_DOWN;
int[][] plan = { { down, 7 }, { up, 4 }, { java.awt.event.KeyEvent.VK_LEFT, 2 }, { up, 8 }, { down, 1 } };
for (int[] step : plan) {
for (int i = 0; i < step[1]; i++) FhT.key(p, step[0]);
int w = 0; while (w < 12 && FhT.pixel(p, 30 + w * 20, 55).equals("red")) w++;
System.out.println((step[0] == up ? "UP" : step[0] == down ? "DOWN" : "LEFT") + " " + step[1] + " times: the bar is " + w * 20 + " wide");
}`}],hintCount:2,served:!0,chars:643}},{q:"Program: The snack bill",program:{kind:"write",id:"t5bCanteen",gui:!0,title:"The snack bill",task:e.jsx(e.Fragment,{children:e.jsxs(t,{children:["three check boxes, ",e.jsx("code",{children:"Vada 15"}),", ",e.jsx("code",{children:"Tea 10"})," and ",e.jsx("code",{children:"Cake 40"}),", share one listener. The label always shows the bill for the boxes that are ticked, starting with ",e.jsx("code",{children:"Bill: Rs 0"}),". A bill of Rs 50 or more gets Rs 5 off. Work the bill out from the beginning at every click. The window ",e.jsx("code",{children:"Snacks"})," is 400 x 110."]})}),picture:e.jsx(a,{title:"Snacks",h:46,children:"☑ Vada 15  ☐ Tea 10  ☑ Cake 40  Bill: Rs 50"}),starter:`import java.awt.event.*;
import javax.swing.*;

public class Main extends JPanel implements ActionListener {
    JCheckBox vada = new JCheckBox("Vada 15");
    JCheckBox tea = new JCheckBox("Tea 10");
    JCheckBox cake = new JCheckBox("Cake 40");
    JLabel label = new JLabel("Bill: Rs 0");

    public Main() {
        add(vada);
        add(tea);
        add(cake);
        add(label);
        // TODO: sign up with all three boxes

    }

    public void actionPerformed(ActionEvent e) {
        // TODO: start at 0, add the price of every ticked box, take 5 off from 50 up, show the bill

    }

    public static void main(String[] args) {
        JFrame frame = new JFrame("Snacks");
        frame.add(new Main());
        frame.setSize(400, 110);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setVisible(true);
    }
}`,tests:[{label:"The checker looks at your window",look:`System.out.println("Start: " + FhT.find(f, javax.swing.JLabel.class, 1).getText());
for (int i : new int[] { 1, 3, 2, 3, 1 }) { javax.swing.JCheckBox b = FhT.find(f, javax.swing.JCheckBox.class, i); b.doClick(); System.out.println(b.getText() + (b.isSelected() ? " on: " : " off: ") + FhT.find(f, javax.swing.JLabel.class, 1).getText()); }`,expect:`Start: Bill: Rs 0
Vada 15 on: Bill: Rs 15
Cake 40 on: Bill: Rs 50
Tea 10 on: Bill: Rs 60
Cake 40 off: Bill: Rs 25
Vada 15 off: Bill: Rs 10`},{hidden:!0,look:'for (int i : new int[] { 2, 1, 3, 1, 2 }) { javax.swing.JCheckBox b = FhT.find(f, javax.swing.JCheckBox.class, i); b.doClick(); System.out.println(b.getText() + (b.isSelected() ? " on: " : " off: ") + FhT.find(f, javax.swing.JLabel.class, 1).getText()); }'}],hintCount:2,served:!0,chars:758}}];function T(n){return e.jsx(p,{...n,unitId:"UnitT5A_2",crumb:"UNIT V › ASSIGNMENT 2",title:"Assignment 2: Logic and Coding",about:"Syllabus Unit V (Module 13): trace what clicks, colours and drawings do, then write ten programs that react: a booking button, a converter, a scoreboard, a fare list, drawings from loops, a keypad, the mouse, the keys and a snack bill.",minutes:120,quiz:d})}const v=d,F=Object.fromEntries(d.filter(n=>n.program).map(n=>[n.program.id,n.program]));export{F as EXERCISES,v as QUESTIONS,T as default};
