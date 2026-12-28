import{j as e,r as k}from"./index-bKGtgwdj.js";import{L as y,P as c,K as d,N as b}from"./Lesson-BnauvtxQ.js";import{F as f,h as x,T as i,t as A,C as w}from"./CodeExercise-Cgpj2cX0.js";import{T as C,r as S,a as T,h as J,p,s as v}from"./lessonBits-BvfSCJfE.js";import"./programs-BSGSBUqq.js";import"./grade-CIlBGfYX.js";const u=[["The listener signs up","button.addActionListener(this);","Before any click, the button gets the address of an object that wants to know. Like giving the watchman your phone number.","reg"],["The user clicks","(the mouse goes down and up on the button)","The button is the source. It doesn't know what your program wants. It only knows that it was clicked.","src"],["An event object is made","ActionEvent e","Java packs the facts into an object: which button, its text, when.","evt"],["The source calls its listeners","listener.actionPerformed(e);","Every object that signed up gets the call, with the event in its hand.","lis"],["Your code runs",'label.setText("Clicks: " + count);',"The handler does its work. When it ends, the window goes back to waiting.","run"]];function F(){const[t,s]=k.useState(0),n=u[t][3],o=(a,r,l,j)=>e.jsxs("div",{style:{flex:"1 1 150px",border:`2px solid ${a?r:i.border}`,borderRadius:12,padding:10,background:a?A(r,"14"):i.card,minHeight:84},children:[e.jsx("div",{style:{fontWeight:700,color:r,fontSize:13.5},children:l}),e.jsx("div",{style:{marginTop:6},children:j})]});return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:{...S,alignItems:"stretch"},children:[o(n==="src"||n==="reg",i.blue,"Source: the button",e.jsx(x,{style:{display:"inline-block",...n==="src"?{background:"#9fc3e8"}:{}},children:"Click me"})),o(n==="evt"||n==="lis",i.orange,"Event: ActionEvent",e.jsx("code",{style:{fontFamily:w,fontSize:12.5},children:t>=2?"source = button, command = Click me":"(none yet)"})),o(n==="lis"||n==="run"||n==="reg",i.green,"Listener: your object",e.jsx("code",{style:{fontFamily:w,fontSize:12.5},children:t>=4?"count = 1, label changed":t===3?"actionPerformed(e) called":t>=1?"signed up, waiting":"signing up"}))]}),e.jsx("div",{style:T,children:u.map(([a,r],l)=>e.jsxs("div",{style:l===t?J:{opacity:l<t?1:.4},children:[l+1,". ",a,": ",r]},a))}),e.jsxs("div",{style:{display:"flex",gap:6},children:[e.jsx("button",{onClick:()=>s(Math.max(0,t-1)),style:p(!1),children:"◀ Back"}),e.jsx("button",{onClick:()=>s((t+1)%5),style:p(!0),children:t===4?"Again":"Next ▶"})]}),e.jsx("div",{style:v,children:u[t][2]})]})}const m={self:["The panel itself",`public class Main extends JPanel implements ActionListener {
    ...
    button.addActionListener(this);
    ...
    public void actionPerformed(ActionEvent e) {
        count++;
    }
}`,"Good when one object looks after everything. If several buttons share the listener, ask e.getSource() which one it was. Lab Experiments 9 and 10 use this."],anon:["An anonymous class",`button.addActionListener(new ActionListener() {
    public void actionPerformed(ActionEvent e) {
        count++;
    }
});`,"A class without a name, written right where it is needed (Lesson 11.6). Each button gets its own handler, so no question of who was clicked."],lambda:["A lambda","button.addActionListener(e -> count++);","The short form of the anonymous class, since Java 8. You'll meet it in newer code. ActionListener has only one method, so Java knows which one you mean."]};function L(){const[t,s]=k.useState("self");return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsx("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:Object.entries(m).map(([n,o])=>e.jsx("button",{onClick:()=>s(n),style:p(t===n,i.purple),children:o[0]},n))}),e.jsx("div",{style:T,children:m[t][1]}),e.jsx("div",{style:v,children:m[t][2]})]})}const g=`import java.awt.event.*;
import javax.swing.*;

public class Main extends JPanel implements ActionListener {
    int count = 0;
    JLabel label = new JLabel("Clicks: 0");
    JButton button = new JButton("Click me");

    public Main() {
        add(button);
        add(label);
        button.addActionListener(this);
    }

    public void actionPerformed(ActionEvent e) {
        count++;
        label.setText("Clicks: " + count);
    }

    public static void main(String[] args) {
        JFrame frame = new JFrame("Counter");
        frame.add(new Main());
        frame.setSize(280, 110);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setVisible(true);
    }
}`,E=(t,s,n)=>`javax.swing.JLabel l = FhT.find(f, javax.swing.JLabel.class, 1);
System.out.println("Before: " + l.getText());
for (int i = 1; i <= ${n}; i++) { FhT.button(f, "${t}").doClick(); System.out.println("Click " + i + ": " + l.getText()); }`,B={counter:{id:"counter",kind:"type",gui:!0,title:"A button that counts",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," how does a click reach your code? Make a window that counts how often its button was clicked, and shows the number at once."]}),show:g,typeLines:[4,12,15,16,17,18],solution:g,picture:e.jsx(f,{title:"Counter",width:230,height:54,children:e.jsxs("div",{style:{display:"flex",justifyContent:"center",alignItems:"center",gap:7,paddingTop:5,fontSize:12.5,fontWeight:700},children:[e.jsx(x,{children:"Click me"}),"Clicks: 3"]})}),tests:[{label:"The checker clicks three times",look:E("Click me","",3),expect:`Before: Clicks: 0
Click 1: Clicks: 1
Click 2: Clicks: 2
Click 3: Clicks: 3`}],hints:["public class Main extends JPanel implements ActionListener {","button.addActionListener(this);",'public void actionPerformed(ActionEvent e) {   then   count++;   and   label.setText("Clicks: " + count);']},fixDeaf:{id:"fixDeaf",kind:"fix",gui:!0,title:"Bug: nobody is listening",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," ",e.jsx("code",{children:"actionPerformed"})," is written, and correctly. But click Book as often as you like: 5 tickets stay 5. What did the button never hear?"]}),starter:`import java.awt.event.*;
import javax.swing.*;

public class Main extends JPanel implements ActionListener {
    int left = 5;
    JLabel label = new JLabel("Tickets left: 5");
    JButton book = new JButton("Book");

    public Main() {
        add(label);
        add(book);
    }

    public void actionPerformed(ActionEvent e) {
        left--;
        label.setText("Tickets left: " + left);
    }

    public static void main(String[] args) {
        JFrame frame = new JFrame("Ticket Counter");
        frame.add(new Main());
        frame.setSize(300, 110);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setVisible(true);
    }
}`,tests:[{label:"The checker clicks twice",look:`javax.swing.JLabel l = FhT.find(f, javax.swing.JLabel.class, 1);
System.out.println("Before: " + l.getText());
for (int i = 1; i <= 2; i++) { FhT.button(f, "Book").doClick(); System.out.println("Click " + i + ": " + l.getText()); }`,expect:`Before: Tickets left: 5
Click 1: Tickets left: 4
Click 2: Tickets left: 3`},{hidden:!0,change:[["left = 5","left = 9"]],look:`javax.swing.JLabel l = FhT.find(f, javax.swing.JLabel.class, 1);
for (int i = 1; i <= 3; i++) { FhT.button(f, "Book").doClick(); System.out.println("Click " + i + ": " + l.getText()); }`}],hintCount:2,served:!0},traceSource:{id:"traceSource",kind:"predict",gui:!0,title:"Predict: one listener, two buttons",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," both buttons call the same method. ",e.jsx("code",{children:"doClick()"})," clicks a button from the program. What does each click print?"]}),code:`import java.awt.event.*;
import javax.swing.*;

public class Main implements ActionListener {
    JButton plus = new JButton("Plus");
    JButton twice = new JButton("Twice");
    int n = 3;

    Main() {
        plus.addActionListener(this);
        twice.addActionListener(this);
    }

    public void actionPerformed(ActionEvent e) {
        if (e.getSource() == plus) {
            n = n + 1;
        } else {
            n = n * 2;
        }
        System.out.println(e.getActionCommand() + " " + n);
    }

    public static void main(String[] args) {
        Main m = new Main();
        m.plus.doClick();
        m.twice.doClick();
        m.plus.doClick();
    }
}`,hintCount:2,served:!0},adder:{id:"adder",kind:"make",gui:!0,title:"Add two numbers, politely",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," the user types two whole numbers and clicks Add. What should the label say? ",e.jsx("code",{children:"Answer: 12"})," for 5 and 7. And for ",e.jsx("code",{children:"five"}),", no crash: ",e.jsx("code",{children:"Numbers only, please"}),". (What a text field gives you is always a String.)"]}),starter:`import java.awt.event.*;
import javax.swing.*;

public class Main extends JPanel implements ActionListener {
    JTextField first = new JTextField(6);
    JTextField second = new JTextField(6);
    JButton add = new JButton("Add");
    JLabel answer = new JLabel("Answer: ?");

    public Main() {
        add(first);
        add(second);
        add(add);
        add(answer);
        // 1. sign up: this panel listens to the button

    }

    public void actionPerformed(ActionEvent e) {
        // 2. read the two fields with getText().trim() and turn them into ints
        // 3. show "Answer: " and their sum in the label
        // 4. if one of them is not a number, show "Numbers only, please"

    }

    public static void main(String[] args) {
        JFrame frame = new JFrame("Adder");
        frame.add(new Main());
        frame.setSize(420, 110);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setVisible(true);
    }
}`,picture:e.jsx(f,{title:"Adder",width:340,height:46,children:e.jsxs("div",{style:{display:"flex",justifyContent:"center",alignItems:"center",gap:6,paddingTop:5,fontSize:12.5,fontWeight:700},children:[["5","7"].map(t=>e.jsx("span",{style:{background:"#fff",border:"1px solid #7a8a99",width:58,fontWeight:400,padding:"1px 4px"},children:t},t)),e.jsx(x,{children:"Add"}),"Answer: 12"]})}),tests:[{label:"The checker types and clicks Add",look:`javax.swing.JTextField a = FhT.find(f, javax.swing.JTextField.class, 1), b = FhT.find(f, javax.swing.JTextField.class, 2);
javax.swing.JLabel l = FhT.find(f, javax.swing.JLabel.class, 1);
a.setText("5"); b.setText("7"); FhT.button(f, "Add").doClick(); System.out.println("5 and 7: " + l.getText());
a.setText("five"); b.setText("7"); FhT.button(f, "Add").doClick(); System.out.println("five and 7: " + l.getText());`,expect:`5 and 7: Answer: 12
five and 7: Numbers only, please`},{hidden:!0,label:"Other numbers",look:`javax.swing.JTextField a = FhT.find(f, javax.swing.JTextField.class, 1), b = FhT.find(f, javax.swing.JTextField.class, 2);
javax.swing.JLabel l = FhT.find(f, javax.swing.JLabel.class, 1);
a.setText("100"); b.setText("-40"); FhT.button(f, "Add").doClick(); System.out.println("100 and -40: " + l.getText());
a.setText(""); b.setText("3"); FhT.button(f, "Add").doClick(); System.out.println(" and 3: " + l.getText());
a.setText(" 8 "); b.setText("2"); FhT.button(f, "Add").doClick(); System.out.println(" 8  and 2: " + l.getText());`}],hintCount:3,served:!0}},h=B,I=[{label:"Don't Call Us",kicker:"WAITING IS THE JOB",title:"The program no longer decides what comes next",blocks:[e.jsxs(c,{children:["With a Scanner, your program stood still at ",e.jsx("code",{children:"nextInt()"})," until you typed. A window can't do that: the user may click any button, in any order, or none. So the window waits for ",e.jsx("strong",{children:"events"})," (a click, a key, a mouse move), and calls your code when one comes."]}),e.jsxs(c,{children:["Swing does this with the ",e.jsx("strong",{children:"event delegation model"}),". The part that was clicked does not handle the click itself. It delegates it: it passes it on to an object that asked for it. Step through one click:"]}),e.jsx(F,{}),e.jsx(d,{children:"Three roles: the source (button), the event (what happened) and the listener (your object). No sign-up, no call."})]},{label:"Write a Listener",kicker:"AN INTERFACE WITH ONE METHOD",title:"ActionListener: a promise to have actionPerformed",blocks:[e.jsxs(c,{children:[e.jsx("code",{children:"ActionListener"})," is an interface (Lesson 9.5) in ",e.jsx("code",{children:"java.awt.event"}),". A class that implements it promises one method: ",e.jsx("code",{children:"public void actionPerformed(ActionEvent e)"}),". That promise is all the button needs. There are three ways to write it:"]}),e.jsx(L,{}),e.jsxs(b,{color:i.orange,icon:"🚧",children:["A handler should be quick. While it runs, the window can't react to anything else: a slow loop in ",e.jsx("code",{children:"actionPerformed"})," freezes every button."]}),e.jsx(d,{children:"Implement the interface, write the method, sign up with addActionListener. Forget the third step and nothing happens, without any error."})]},{label:"More Sources",kicker:"NOT ONLY BUTTONS",title:"Fields, boxes and lists talk too",blocks:[e.jsx(c,{children:"The same listener works for other parts. What changes is how you ask for the user's choice:"}),e.jsx(C,{head:["Component","The event comes when","Ask for the choice"],rows:[["JButton","it is clicked","e.getSource() == button"],["JTextField","the user presses Enter in it","field.getText(): always a String"],["JCheckBox","the tick changes","box.isSelected(): true or false"],["JComboBox","another item is chosen","box.getSelectedIndex() or (String) box.getSelectedItem()"]]}),e.jsxs(b,{color:i.blue,icon:"🔢",children:["A text field gives text, even when it shows 25. Turn it into a number with ",e.jsx("code",{children:"Integer.parseInt"})," or ",e.jsx("code",{children:"Double.parseDouble"})," (Toolkit TK.1), and catch the ",e.jsx("code",{children:"NumberFormatException"}),", because users type anything."]}),e.jsx(d,{children:"getText for fields, isSelected for boxes, getSelectedIndex for lists."})]},{label:"Code It",kicker:"HANDS ON",title:"Make the window answer",blocks:[e.jsx(c,{children:"After ▶ Run, click in your window. If a listener prints something, it appears in the OUTPUT box."}),h.counter,h.fixDeaf,h.traceSource,h.adder,e.jsx(d,{children:"Buttons know when they are clicked. Next: the mouse anywhere on a drawing, and the keys."})]}],N=[{q:"In the event delegation model, what is the source?",options:["The method that runs","The ActionEvent object","The component where the event happened","The JVM"],served:!0},{q:"actionPerformed is written, but a click does nothing. The most likely reason?",options:["addActionListener was never called","The frame is too small","ActionEvent was not imported","count is private"],served:!0},{q:"Two buttons share one listener. How does it know which was clicked?",options:["It can't","e.getSource()","e.getButtonNumber()","By the order of add"],served:!0},{q:"A JTextField shows 25. What does getText() return?",options:["The int 25","The double 25.0","The char '2'",'The String "25"'],served:!0}];function z(t){return e.jsx(y,{...t,unitId:"Unit13_6",crumb:"MODULE 13 › LESSON 13.6",title:"Click! Event Handling",sections:I,quiz:N,next:{title:"Lesson 13.7 — Mouse and Keys",text:"Click anywhere to leave a dot, press an arrow to move a box, and never forget repaint()."}})}export{B as EXERCISES,z as default};
