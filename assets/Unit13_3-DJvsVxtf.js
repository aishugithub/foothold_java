import{j as e,r as f}from"./index-bKGtgwdj.js";import{L as C,P as g,N as p,K as d}from"./Lesson-BnauvtxQ.js";import{F as u,T as n,C as k}from"./CodeExercise-Cgpj2cX0.js";import{r as y,S as c,a as w,p as x,s as v}from"./lessonBits-BvfSCJfE.js";import"./programs-BSGSBUqq.js";import"./grade-CIlBGfYX.js";const b=[["RED",255,0,0],["GREEN",0,255,0],["BLUE",0,0,255],["YELLOW",255,255,0],["CYAN",0,255,255],["MAGENTA",255,0,255],["ORANGE",255,200,0],["PINK",255,175,175],["WHITE",255,255,255],["LIGHT_GRAY",192,192,192],["GRAY",128,128,128],["DARK_GRAY",64,64,64],["BLACK",0,0,0]];function T(){const[t,o]=f.useState([255,153,51]),l=a=>r=>o(t.map((i,j)=>j===a?r:i)),h=b.find(([,a,r,i])=>a===t[0]&&r===t[1]&&i===t[2]);return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:y,children:[e.jsxs("div",{style:{display:"grid",gap:4},children:[e.jsx(c,{label:"Red",value:t[0],min:0,max:255,onChange:l(0),col:"#C62828"}),e.jsx(c,{label:"Green",value:t[1],min:0,max:255,onChange:l(1),col:"#2E7D32"}),e.jsx(c,{label:"Blue",value:t[2],min:0,max:255,onChange:l(2),col:"#1565C0"})]}),e.jsx("div",{style:{width:150,height:92,borderRadius:12,border:`1px solid ${n.borderStrong}`,background:`rgb(${t})`}})]}),e.jsx("div",{style:w,children:`Color mine = new Color(${t.join(", ")});${h?`    // the same as Color.${h[0]}`:""}`}),e.jsx("div",{style:{display:"flex",gap:5,flexWrap:"wrap"},children:b.map(([a,...r])=>e.jsxs("button",{onClick:()=>o(r),style:{display:"flex",alignItems:"center",gap:6,padding:"4px 9px",borderRadius:8,border:`1px solid ${n.border}`,background:n.card,cursor:"pointer",fontFamily:k,fontSize:12,color:n.slate},children:[e.jsx("span",{style:{width:14,height:14,background:`rgb(${r})`,border:"1px solid #888",display:"inline-block"}}),a]},a))})]})}function E(){const[t,o]=f.useState(!1);return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:{display:"flex",gap:6},children:[e.jsx("button",{onClick:()=>o(!1),style:x(!t,n.red),children:"Without setOpaque"}),e.jsx("button",{onClick:()=>o(!0),style:x(t,n.green),children:"With setOpaque(true)"})]}),e.jsxs("div",{style:y,children:[e.jsx("div",{style:{...w,flex:"1 1 290px"},children:`JLabel fee = new JLabel("Fees due", JLabel.CENTER);
fee.setForeground(Color.RED);
fee.setBackground(Color.YELLOW);${t?`
fee.setOpaque(true);`:""}`}),e.jsx(u,{title:"Fees",width:220,height:70,style:{background:t?"#ff0":"#eee",display:"flex",alignItems:"center",justifyContent:"center",color:"#f00",fontWeight:700},children:"Fees due"})]}),e.jsx("div",{style:v,children:t?"Opaque means: not see-through. Now the label paints its own background.":"A label is see-through, like a sticker on glass. It has a background colour, but it doesn't paint it."})]})}const m=`import java.awt.Color;
import javax.swing.*;

public class Main {
    public static void main(String[] args) {
        JFrame frame = new JFrame("Badge");
        JLabel badge = new JLabel("Volunteer", JLabel.CENTER);
        Color navy = new Color(0, 0, 128);
        badge.setForeground(Color.WHITE);
        badge.setBackground(navy);
        badge.setOpaque(true);
        frame.add(badge);
        frame.setSize(260, 140);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setVisible(true);
        System.out.println("Blue in navy: " + navy.getBlue());
    }
}`,F=`javax.swing.JLabel l = FhT.find(f, javax.swing.JLabel.class, 1);
System.out.println(l.getText() + ": text " + FhT.colour(l.getForeground()) + ", background you see " + FhT.pixel(l, 3, 3));`,L={badge:{id:"badge",kind:"type",gui:!0,title:"A navy badge",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," Java has no ",e.jsx("code",{children:"Color.NAVY"}),". Can you mix one? Navy is red 0, green 0, blue 128. Use it behind white text on a volunteer's badge, and print how much blue is in it."]}),show:m,typeLines:[8,9,10,11,16],solution:m,picture:e.jsx(u,{title:"Badge",width:210,height:85,style:{background:"#000080",color:"#fff",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:700,fontSize:13},children:"Volunteer"}),tests:[{label:"Your label",look:F,expect:`Blue in navy: 128
Volunteer: text white, background you see 0,0,128`}],hints:["Color navy = new Color(0, 0, 128);","badge.setForeground(Color.WHITE);  then  badge.setBackground(navy);",'badge.setOpaque(true);  and line 16:  System.out.println("Blue in navy: " + navy.getBlue());']},fixFees:{id:"fixFees",kind:"fix",gui:!0,title:"Bug: the yellow that won't show",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," the notice should be red on yellow. The text is red, but the background stays grey. What does a label need before it paints its background?"]}),starter:`import java.awt.Color;
import javax.swing.*;

public class Main {
    public static void main(String[] args) {
        JFrame frame = new JFrame("Fees");
        JLabel fee = new JLabel("Last date: Friday", JLabel.CENTER);
        fee.setForeground(Color.RED);
        fee.setBackground(Color.YELLOW);
        frame.add(fee);
        frame.setSize(280, 130);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setVisible(true);
    }
}`,tests:[{label:"Your label",look:`javax.swing.JLabel l = FhT.find(f, javax.swing.JLabel.class, 1);
System.out.println(l.getText() + ": text " + FhT.colour(l.getForeground()) + ", background you see " + FhT.pixel(l, 3, 3));`,expect:"Last date: Friday: text red, background you see yellow"}],hintCount:2,served:!0},traceColour:{id:"traceColour",kind:"predict",gui:!0,title:"Predict: colours are objects",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," a ",e.jsx("code",{children:"Color"})," is an object, and like a String it never changes. Remember ",e.jsx("code",{children:"=="})," and ",e.jsx("code",{children:"equals"}),", and watch what happens to the result of ",e.jsx("code",{children:"darker()"}),". What is printed?"]}),code:`import java.awt.Color;

public class Main {
    public static void main(String[] args) {
        Color c = new Color(255, 0, 0);
        System.out.println(c == Color.RED);
        System.out.println(c.equals(Color.RED));
        Color d = new Color(200, 100, 50);
        d.darker();
        System.out.println(d.getRed());
        Color grey = new Color(90, 90, 90);
        System.out.println(grey.getRed() + grey.getBlue());
    }
}`,hintCount:2,served:!0},signal:{id:"signal",kind:"complete",gui:!0,title:"A traffic signal",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," how do you make three coloured lamps without writing the same lines three times? Finish the method ",e.jsx("code",{children:"lamp"}),", then add STOP (red), WAIT (yellow) and GO (green) to a dark grey panel."]}),starter:`import java.awt.Color;
import javax.swing.*;

public class Main {
    static JLabel lamp(String text, Color c) {
        JLabel l = new JLabel(text);
        // make the label opaque, and give it the background c

        return l;
    }

    public static void main(String[] args) {
        JFrame frame = new JFrame("Signal");
        JPanel panel = new JPanel();
        // panel: background DARK_GRAY
        // add three lamps: "  STOP  " red, "  WAIT  " yellow, "  GO  " green

        frame.add(panel);
        frame.setSize(300, 100);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setVisible(true);
    }
}`,picture:e.jsx(u,{title:"Signal",width:250,height:48,style:{background:"#404040",display:"flex",justifyContent:"center",gap:6,paddingTop:6,fontSize:12.5,fontWeight:700},children:[["STOP","#f00"],["WAIT","#ff0"],["GO","#0f0"]].map(([t,o])=>e.jsx("span",{style:{background:o,padding:"1px 9px",height:17},children:t},t))}),tests:[{label:"Your three lamps",look:`for (int i = 1; i <= 3; i++) {
javax.swing.JLabel l = FhT.find(f, javax.swing.JLabel.class, i);
System.out.println(l.getText().trim() + ": " + FhT.pixel(l, 1, 1));
}
System.out.println("Behind them: " + FhT.colour(FhT.find(f, javax.swing.JPanel.class, 1).getBackground()));`,expect:`STOP: red
WAIT: yellow
GO: green
Behind them: dark gray`},{hidden:!0,look:`//no main
javax.swing.JLabel l = Main.lamp("  SLOW  ", java.awt.Color.BLUE);
System.out.println(l.getText().trim() + ": " + FhT.colour(l.getBackground()) + ", painted: " + l.isOpaque());`}],hintCount:3,served:!0}},s=L,S=[{label:"Red, Green, Blue",kicker:"THREE LAMPS IN EVERY DOT",title:"Every colour is three numbers",blocks:[e.jsx(g,{children:"Look at a TV screen through a drop of water: every dot is really a red, a green and a blue lamp. How strongly each one shines, from 0 (off) to 255 (full), decides the colour you see. Mix some, or start from one of Java's ready-made colours:"}),e.jsx(T,{}),e.jsxs(p,{color:n.orange,icon:"🚧",children:["A number outside 0 to 255, as in ",e.jsx("code",{children:"new Color(300, 0, 0)"}),", throws an ",e.jsx("code",{children:"IllegalArgumentException"})," when the program runs. Java spells it ",e.jsx("code",{children:"Color"}),", without a u."]}),e.jsx(d,{children:"new Color(red, green, blue), each from 0 to 255. All 0 is black, all 255 is white, all equal is a grey."})]},{label:"Paint the Parts",kicker:"FRONT AND BACK",title:"setForeground, setBackground, and the see-through label",blocks:[e.jsxs(g,{children:["Every component has two colours. The ",e.jsx("strong",{children:"foreground"})," is for its text. The ",e.jsx("strong",{children:"background"})," is for what lies behind it. Then comes a surprise that catches everybody once:"]}),e.jsx(E,{}),e.jsxs(p,{color:n.red,icon:"⚠️",children:["For the frame itself, colour what is inside it: ",e.jsx("code",{children:"frame.getContentPane().setBackground(Color.CYAN);"}),". ",e.jsx("code",{children:"frame.setBackground(...)"})," alone shows nothing, because the content pane lies on top."]}),e.jsx(d,{children:"Panels and buttons paint their background. A JLabel does so only after setOpaque(true)."})]},{label:"Code It",kicker:"HANDS ON",title:"Add some colour",blocks:[s.badge,s.fixFees,s.traceColour,s.signal,e.jsx(d,{children:"Labels and panels are rectangles. For circles, roofs and flags you draw yourself: that's next."})]}],O=[{q:"Which colour is new Color(255, 255, 0)?",options:["White","Yellow","Green","Orange"],served:!0},{q:"label.setBackground(Color.PINK) has no effect that you can see. Why?",options:["Pink is not a Java colour","setBackground works only on frames","A JLabel is not opaque by default","The text is in the way"],served:!0},{q:"What happens at new Color(0, 0, 256)?",options:["IllegalArgumentException when it runs","A compile error","The brightest blue","It becomes 0"],served:!0},{q:"Which method changes the colour of a button's text?",options:["setColor","setBackground","setTextColor","setForeground"],served:!0}];function W(t){return e.jsx(C,{...t,unitId:"Unit13_3",crumb:"MODULE 13 › LESSON 13.3",title:"Mix Your Own: Colours",sections:S,quiz:O,next:{title:"Lesson 13.4 — Draw It Yourself: Shapes",text:"A blank panel, a pen called Graphics, and a y that grows downwards. Draw a house, then the flag."}})}export{L as EXERCISES,W as default};
