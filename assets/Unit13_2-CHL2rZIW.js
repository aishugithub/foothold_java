import{j as e,r as l}from"./index-bKGtgwdj.js";import{L as w,P as c,K as d,N as j}from"./Lesson-BnauvtxQ.js";import{F as x,T as f}from"./CodeExercise-Cgpj2cX0.js";import{T as L,p as m,S as v,a as b,r as k,s as T}from"./lessonBits-BvfSCJfE.js";import"./programs-BSGSBUqq.js";import"./grade-CIlBGfYX.js";const t={Serif:"Georgia, 'Times New Roman', serif",SansSerif:"Arial, Helvetica, sans-serif",Monospaced:"'Courier New', monospace"};function C(){const[n,p]=l.useState("Serif"),[s,u]=l.useState(!0),[i,r]=l.useState(!1),[o,y]=l.useState(30),S=s&&i?"Font.BOLD | Font.ITALIC":s?"Font.BOLD":i?"Font.ITALIC":"Font.PLAIN";return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap",alignItems:"center"},children:[Object.keys(t).map(a=>e.jsx("button",{onClick:()=>p(a),style:{...m(n===a),fontFamily:t[a]},children:a},a)),e.jsx("button",{onClick:()=>u(!s),style:{...m(s,f.purple),fontWeight:700},children:"Bold"}),e.jsx("button",{onClick:()=>r(!i),style:{...m(i,f.purple),fontStyle:"italic"},children:"Italic"}),e.jsx(v,{label:"Size",value:o,min:10,max:60,onChange:y})]}),e.jsx("div",{style:b,children:`Font f = new Font("${n}", ${S}, ${o});
title.setFont(f);`}),e.jsx(x,{title:"Font lab",width:420,height:100,style:{display:"flex",alignItems:"center",justifyContent:"center"},children:e.jsx("span",{style:{fontFamily:t[n],fontWeight:s?700:400,fontStyle:i?"italic":"normal",fontSize:o,whiteSpace:"nowrap"},children:"College Day"})})]})}function I(){const[n,p]=l.useState(!0),[s,u]=l.useState(!0),i=(n?1:0)+(s?2:0),r=(o,y,S,a,F)=>e.jsxs("button",{onClick:()=>y(!o),style:{...m(o,f.purple),display:"block",marginBottom:6},children:[o?"☑":"☐"," ",S," = ",a,", in binary ",F]});return e.jsxs("div",{style:k,children:[e.jsxs("div",{children:[r(n,p,"Font.BOLD",1,"01"),r(s,u,"Font.ITALIC",2,"10")]}),e.jsx("div",{style:{...b,minWidth:220},children:`  ${n?"01":"00"}
| ${s?"10":"00"}
  ${i.toString(2).padStart(2,"0")}   = ${i}  (${["PLAIN","BOLD","ITALIC","BOLD and ITALIC"][i]})`}),e.jsxs("div",{style:{...T,flex:"1 1 200px"},children:["Each style has a bit of its own, so ",e.jsx("code",{children:"|"})," can join them and nothing gets lost. This is the bitwise OR of Lesson 5.4, doing a real job."]})]})}const g=`import java.awt.Font;
import javax.swing.*;

public class Main {
    public static void main(String[] args) {
        JFrame frame = new JFrame("Poster");
        JLabel title = new JLabel("College Day", JLabel.CENTER);
        Font big = new Font("Serif", Font.BOLD, 36);
        title.setFont(big);
        frame.add(title);
        frame.setSize(360, 160);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setVisible(true);
    }
}`,O=`javax.swing.JLabel l = FhT.find(f, javax.swing.JLabel.class, 1);
System.out.println(l.getText() + ": " + FhT.font(l.getFont()));`,J={poster:{id:"poster",kind:"type",gui:!0,title:"A poster title",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," how do you make ",e.jsx("code",{children:"College Day"})," look like a poster and not like a footnote? Show it in the middle of the window in Serif, bold, size 36."]}),show:g,typeLines:[5,7,8,9],solution:g,picture:e.jsx(x,{title:"Poster",width:280,height:95,style:{display:"flex",alignItems:"center",justifyContent:"center"},children:e.jsx("span",{style:{fontFamily:t.Serif,fontWeight:700,fontSize:30},children:"College Day"})}),tests:[{label:"Your label",look:O,expect:"College Day: Serif bold 36"}],requires:[{re:/JLabel\.CENTER/,msg:'Centre the text: new JLabel("College Day", JLabel.CENTER).'}],hints:["Line 5 is the main method line.",'Font big = new Font("Serif", Font.BOLD, 36);  name, style, size, in that order.',"title.setFont(big);"]},fixTiny:{id:"fixTiny",kind:"fix",gui:!0,title:"Bug: the notice nobody can read",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," the notice should be in SansSerif, bold, size 28. It compiles and runs, but all you see is a speck. Why did Java not complain?"]}),starter:`import java.awt.Font;
import javax.swing.*;

public class Main {
    public static void main(String[] args) {
        JFrame frame = new JFrame("Notice");
        JLabel notice = new JLabel("Exam on Monday", JLabel.CENTER);
        notice.setFont(new Font("SansSerif", 28, Font.BOLD));
        frame.add(notice);
        frame.setSize(360, 140);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setVisible(true);
    }
}`,tests:[{label:"Your label",look:`javax.swing.JLabel l = FhT.find(f, javax.swing.JLabel.class, 1);
System.out.println(l.getText() + ": " + FhT.font(l.getFont()));`,expect:"Exam on Monday: SansSerif bold 28"}],hintCount:2,served:!0},traceStyle:{id:"traceStyle",kind:"predict",gui:!0,title:"Predict: adding styles",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," ",e.jsx("code",{children:"style"})," starts plain and collects bold, then italic. What does each line print?"]}),code:`import java.awt.Font;

public class Main {
    public static void main(String[] args) {
        int style = Font.PLAIN;
        System.out.println(style);
        style = style | Font.BOLD;
        style = style | Font.ITALIC;
        System.out.println(style);
        Font f = new Font("Dialog", style, 18);
        System.out.println(f.isBold());
        System.out.println(f.isPlain());
        System.out.println(f.getSize() + 2);
    }
}`,hintCount:2,served:!0},sign:{id:"sign",kind:"complete",gui:!0,title:"A shop sign with two fonts",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," can two labels in one window wear different fonts? Give the shop's name SansSerif, bold ",e.jsx("strong",{children:"and"})," italic, size 30. Give its opening time Monospaced, plain, size 18."]}),starter:`import java.awt.Font;
import javax.swing.*;

public class Main {
    public static void main(String[] args) {
        JFrame frame = new JFrame("Shop Sign");
        JPanel panel = new JPanel();
        JLabel name = new JLabel("Murugan Stores");
        JLabel time = new JLabel("Open 9 to 9");
        // name: SansSerif, bold and italic together, size 30

        // time: Monospaced, plain, size 18

        panel.add(name);
        panel.add(time);
        frame.add(panel);
        frame.setSize(300, 150);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setVisible(true);
    }
}`,picture:e.jsxs(x,{title:"Shop Sign",width:270,height:95,style:{textAlign:"center",paddingTop:4},children:[e.jsx("div",{style:{fontFamily:t.SansSerif,fontWeight:700,fontStyle:"italic",fontSize:27},children:"Murugan Stores"}),e.jsx("div",{style:{fontFamily:t.Monospaced,fontSize:16},children:"Open 9 to 9"})]}),tests:[{label:"Your two labels",look:`for (int i = 1; i <= 2; i++) {
javax.swing.JLabel l = FhT.find(f, javax.swing.JLabel.class, i);
System.out.println(l.getText() + ": " + FhT.font(l.getFont()));
}`,expect:`Murugan Stores: SansSerif bold italic 30
Open 9 to 9: Monospaced plain 18`}],hintCount:2,served:!0}},h=J,E=[{label:"Three Choices",kicker:"NAME · STYLE · SIZE",title:"One Font object answers three questions",blocks:[e.jsxs(c,{children:["Which letters? How thick? How big? A wedding card and a bus ticket answer these very differently. In Java, one object of the class ",e.jsx("code",{children:"java.awt.Font"})," holds all three answers. Try some:"]}),e.jsx(C,{}),e.jsxs(c,{children:["Making the font changes nothing on the screen. The label has to put it on: ",e.jsx("code",{children:"title.setFont(f)"}),". Every component has ",e.jsx("code",{children:"setFont"}),": buttons, text fields, even whole panels."]}),e.jsx(d,{children:"new Font(name, style, size), then setFont. Name, style, size: say it like a rhyme, because Java will not notice if you swap the last two."})]},{label:"Safe Names",kicker:"WILL IT BE THERE?",title:"Font names that work on every computer",blocks:[e.jsxs(c,{children:["If you ask for ",e.jsx("code",{children:'"Bookman Old Style"'})," and the user's computer doesn't have it, Java quietly uses another font. These five ",e.jsx("strong",{children:"logical fonts"})," always work; Java picks a good match on each machine:"]}),e.jsx(L,{head:["Name","Looks like","Good for"],rows:[["Serif",e.jsx("span",{style:{fontFamily:t.Serif},children:"Small feet on the letters"}),"Titles, books, certificates"],["SansSerif",e.jsx("span",{style:{fontFamily:t.SansSerif},children:"Clean, no feet"}),"Buttons, notices, screens"],["Monospaced",e.jsx("span",{style:{fontFamily:t.Monospaced},children:"Every letter equally wide"}),"Code, bills, columns of numbers"],["Dialog",e.jsx("span",{style:{fontFamily:t.SansSerif},children:"Like SansSerif"}),"Swing's own default"],["DialogInput",e.jsx("span",{style:{fontFamily:t.Monospaced},children:"Like Monospaced"}),"Text the user types"]]}),e.jsxs(j,{color:f.blue,icon:"🔎",children:["To see every font on a computer: ",e.jsx("code",{children:"GraphicsEnvironment.getLocalGraphicsEnvironment().getAvailableFontFamilyNames()"})," gives them as a String array. Look up ",e.jsx("code",{children:"Font"})," in the Java API documentation too: its page lists every constant and method."]}),e.jsx(d,{children:"Use a logical name (Serif, SansSerif, Monospaced) unless you are sure the font is on the user's machine."})]},{label:"Bold AND Italic",kicker:"JOINING STYLES",title:"Two styles, one int",blocks:[e.jsxs(c,{children:["The style is a plain ",e.jsx("code",{children:"int"}),", and ",e.jsx("code",{children:"Font"})," has a constant for each. How do you ask for both at once? Join them with ",e.jsx("code",{children:"|"}),". Switch them on and off:"]}),e.jsx(I,{}),e.jsx(d,{children:"Start with Font.PLAIN and OR in each style the user ticks. Lab Experiment 10 does exactly this with two check boxes."})]},{label:"Code It",kicker:"HANDS ON",title:"Letters with character",blocks:[h.poster,h.fixTiny,h.traceStyle,h.sign,e.jsx(d,{children:"The window can speak loudly now. Next, give it colour."})]}],D=[{q:"Which line makes a bold SansSerif font of size 20?",options:['new Font(20, "SansSerif", Font.BOLD)','new Font("SansSerif", 20, Font.BOLD)','new Font("SansSerif", Font.BOLD, 20)','new Font(Font.BOLD, "SansSerif", 20)'],served:!0},{q:"What is Font.BOLD | Font.ITALIC?",options:["3: bold and italic together","0: they cancel out","A compile error","Only italic: the last one wins"],served:!0},{q:"You made a Font f, but the label still looks the same. What is missing?",options:["f.apply();","label.setFont(f);","frame.pack();","new JFrame(f);"],served:!0},{q:"Which name is safe on every computer?",options:["Bookman Old Style","Calibri","Kruti Dev","Monospaced"],served:!0}];function q(n){return e.jsx(w,{...n,unitId:"Unit13_2",crumb:"MODULE 13 › LESSON 13.2",title:"Dress the Words: Fonts",sections:E,quiz:D,next:{title:"Lesson 13.3 — Mix Your Own: Colours",text:"Three numbers from 0 to 255 make every colour on your screen. And one little method explains why your background doesn't show."}})}export{J as EXERCISES,q as default};
