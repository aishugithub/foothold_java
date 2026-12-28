import{j as e,r as h}from"./index-bKGtgwdj.js";import{L as f,P as r,K as o,N as j,b as k}from"./Lesson-BnauvtxQ.js";import{T as t,C as S,M as O,t as g}from"./CodeExercise-Cgpj2cX0.js";import"./programs-BSGSBUqq.js";import"./grade-CIlBGfYX.js";const u=(n,s=t.navy)=>({padding:"7px 13px",borderRadius:999,cursor:"pointer",fontFamily:"inherit",fontSize:13.5,border:`1.5px solid ${n?s:t.border}`,background:n?s:t.card,color:n?"#fff":t.slate}),b={fontFamily:S,fontVariantLigatures:"none",fontSize:13,background:t.codeBg,border:`1px solid ${t.border}`,borderRadius:10,padding:"8px 12px",margin:"8px 0",lineHeight:1.6,overflowX:"auto",whiteSpace:"pre"},T={fontFamily:O,fontSize:11,color:t.bronze,letterSpacing:1.2},p=n=>({flex:"1 1 190px",border:`2px solid ${n}`,borderRadius:12,padding:10,background:g(n,"08"),minHeight:96}),m={fontFamily:S,fontSize:13,whiteSpace:"pre-wrap",marginTop:6};function I(){const[n,s]=h.useState(!1);return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:[e.jsx("button",{onClick:()=>s(!1),style:u(!n,t.orange),children:"as text, field by field"}),e.jsx("button",{onClick:()=>s(!0),style:u(n,t.green),children:"the whole object"})]}),e.jsx("div",{style:b,children:n?`out.writeObject(s);                      // save

Student s = (Student) in.readObject();   // read back`:`out.println(s.roll + "," + s.name + "," + s.cgpa);    // save

String[] part = in.readLine().split(",");             // read back
Student s = new Student(Integer.parseInt(part[0]),
                        part[1],
                        Double.parseDouble(part[2]));`}),e.jsx("div",{style:{fontSize:14,color:n?t.green:t.red},children:n?"One call each way. It works the same for 3 fields or 30, and for the objects inside the object.":"A line of code for every field, twice. Add a field and you must change both sides. And what if a name has a comma in it?"})]})}const c=[{type:"String",name:"name",val:'"Asha"',zero:"null"},{type:"int",name:"level",val:"7",zero:"0"},{type:"String",name:"password",val:'"tiger"',zero:"null"}];function z(){const[n,s]=h.useState({password:!0}),[i,l]=h.useState(0),x=c.filter(a=>!n[a.name]),w=["The object is in memory.","writeObject(p): the class name and every field that is not transient go into the file as bytes.","The program ends. The object is gone; the file stays.","readObject(): a new object with the saved values. A transient field was never saved, so it comes back as 0, false or null."];return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsx("div",{style:T,children:"TAP A FIELD TO MAKE IT TRANSIENT OR NOT"}),e.jsxs("div",{style:{...b,whiteSpace:"normal"},children:[e.jsxs("div",{children:["class Player implements Serializable ","{"]}),c.map(a=>e.jsxs("div",{onClick:()=>{s({...n,[a.name]:!n[a.name]}),l(0)},style:{cursor:"pointer",paddingLeft:28,background:n[a.name]?g(t.amber,"33"):void 0},children:[n[a.name]&&e.jsx("strong",{style:{color:t.kw},children:"transient "}),a.type," ",a.name," = ",a.val,";"]},a.name)),e.jsx("div",{children:"}"})]}),e.jsxs("div",{style:{display:"flex",gap:10,flexWrap:"wrap"},children:[e.jsxs("div",{style:{...p(t.blue),opacity:i>=2?.4:1},children:[e.jsx("div",{style:{fontWeight:700,color:t.blue},children:"Object p"}),e.jsx("div",{style:m,children:i>=2?"(gone)":c.map(a=>`${a.name} = ${a.val}`).join(`
`)})]}),e.jsxs("div",{style:p(t.green),children:[e.jsx("div",{style:{fontWeight:700,color:t.green},children:"game.dat"}),e.jsx("div",{style:m,children:i>=1?["Player",...x.map(a=>`${a.name} = ${a.val}`)].join(`
`):"(no file yet)"})]}),e.jsxs("div",{style:p(t.purple),children:[e.jsx("div",{style:{fontWeight:700,color:t.purple},children:"Object q, read back"}),e.jsx("div",{style:m,children:i>=3?c.map(a=>`${a.name} = ${n[a.name]?a.zero:a.val}`).join(`
`):"(not yet)"})]})]}),e.jsx("div",{style:{display:"flex",gap:6,marginTop:8},children:e.jsx("button",{onClick:()=>l((i+1)%4),style:k(t.navy,"#fff"),children:["writeObject(p) ▶","End the program ▶","readObject() ▶","Again ↺"][i]})}),e.jsx("div",{style:{fontSize:14,color:t.slate,marginTop:6},children:w[i]})]})}const y=[{k:"Another object inside?",d:"It is saved too, and everything inside it. So its class must be Serializable as well, or writeObject throws NotSerializableException and names the class."},{k:"static fields?",d:"Not saved. A static field belongs to the class, not to any object."},{k:"Does the constructor run?",d:"No. readObject() builds the object straight from the bytes, without calling Student's constructor."},{k:"What if I change the class?",d:"Every Serializable class has a version number, serialVersionUID. If the number in the file and in the class differ, Java throws InvalidClassException. Write it yourself (1L) and it stays the same until you decide to change it."},{k:"Many objects?",d:"Put them in an ArrayList and save the list: one writeObject, one readObject. ArrayList and String are Serializable already."}];function E(){const[n,s]=h.useState(0);return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsx("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:y.map((i,l)=>e.jsx("button",{onClick:()=>s(l),style:u(n===l,t.blue),children:i.k},i.k))}),e.jsx("div",{style:{...b,whiteSpace:"normal",fontFamily:"inherit",fontSize:14.5,minHeight:60,color:t.slate},children:y[n].d})]})}const v=`import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.ObjectInputStream;
import java.io.ObjectOutputStream;
import java.io.Serializable;

class Player implements Serializable {
    private static final long serialVersionUID = 1L;
    String name;
    int level;
    transient String password;

    Player(String name, int level, String password) {
        this.name = name;
        this.level = level;
        this.password = password;
    }

    void show() {
        System.out.println(name + ", level " + level + ", password " + password);
    }
}

public class Main {
    public static void main(String[] args) throws IOException, ClassNotFoundException {
        Player p = new Player("Asha", 7, "tiger");
        p.show();

        try (ObjectOutputStream out = new ObjectOutputStream(new FileOutputStream("game.dat"))) {
            out.writeObject(p);
        }
        System.out.println("Game saved");

        try (ObjectInputStream in = new ObjectInputStream(new FileInputStream("game.dat"))) {
            Player q = (Player) in.readObject();
            q.show();
        }
    }
}`,A={saveGame:{id:"saveGame",kind:"type",title:"Save the game",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," save a player's whole object in ",e.jsx("code",{children:"game.dat"})," and read it back as a new object. The name and level must survive; the password must not be in the file, so it comes back as null."]}),show:v,typeLines:[8,12,25,31,36],solution:v,tests:[{expect:`Asha, level 7, password tiger
Game saved
Asha, level 7, password null`}],requires:[{re:/implements\s+Serializable\b/,msg:"Player implements Serializable."},{re:/transient\s+String\s+password/,msg:"Mark the password transient."}],hints:["class Player implements Serializable {  and  transient String password;","Line 25 is the class line: public class Main {","out.writeObject(p);  and  Player q = (Player) in.readObject();"]},traceTicket:{id:"traceTicket",kind:"predict",title:"Predict: a ticket comes back",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," a ticket is made, saved and read back. One field is static, one is transient. What does the program print, line by line?"]}),code:`import java.io.*;

class Ticket implements Serializable {
    static int sold = 0;
    int seat;
    transient int price;

    Ticket(int seat, int price) {
        this.seat = seat;
        this.price = price;
        sold++;
        System.out.println("Ticket made");
    }
}

public class Main {
    public static void main(String[] args) throws Exception {
        Ticket t = new Ticket(12, 150);
        try (ObjectOutputStream out = new ObjectOutputStream(new FileOutputStream("ticket.dat"))) {
            out.writeObject(t);
        }
        try (ObjectInputStream in = new ObjectInputStream(new FileInputStream("ticket.dat"))) {
            Ticket u = (Ticket) in.readObject();
            System.out.println(u.seat + " " + u.price);
            System.out.println(t == u);
            System.out.println(Ticket.sold);
        }
    }
}`,hintCount:2,served:!0},fixPet:{id:"fixPet",kind:"fix",title:"Bug: the collar can't be saved",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," save a pet together with its collar, and print ",e.jsx("code",{children:"Mani wears a red collar"})," from the object read back. The program stops with NotSerializableException. Which class did Java complain about?"]}),starter:`import java.io.*;

class Collar {
    String colour;

    Collar(String colour) {
        this.colour = colour;
    }
}

class Pet implements Serializable {
    String name;
    Collar collar;

    Pet(String name, Collar collar) {
        this.name = name;
        this.collar = collar;
    }
}

public class Main {
    public static void main(String[] args) throws Exception {
        Pet p = new Pet("Mani", new Collar("red"));
        try (ObjectOutputStream out = new ObjectOutputStream(new FileOutputStream("pet.dat"))) {
            out.writeObject(p);
        }
        try (ObjectInputStream in = new ObjectInputStream(new FileInputStream("pet.dat"))) {
            Pet q = (Pet) in.readObject();
            System.out.println(q.name + " wears a " + q.collar.colour + " collar");
        }
    }
}`,tests:[{expect:"Mani wears a red collar"},{hidden:!0,change:[['"Mani"','"Tommy"'],['"red"','"blue"']]}],hintCount:2,served:!0},roster:{id:"roster",kind:"make",title:"Save the whole class",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," save a list of three students in ",e.jsx("code",{children:"class.dat"}),", forget it, then load it again and print every student. Write ",e.jsx("code",{children:"save()"})," and ",e.jsx("code",{children:"load()"}),"; main is ready."]}),starter:`import java.io.*;
import java.util.ArrayList;

class Student implements Serializable {
    String name;
    int mark;

    Student(String name, int mark) {
        this.name = name;
        this.mark = mark;
    }
}

public class Main {
    static void save(ArrayList<Student> list) throws IOException {
        // write the whole list to class.dat
    }

    @SuppressWarnings("unchecked")
    static ArrayList<Student> load() throws IOException, ClassNotFoundException {
        // read the list back from class.dat and return it
        return new ArrayList<>();
    }

    public static void main(String[] args) throws Exception {
        ArrayList<Student> list = new ArrayList<>();
        list.add(new Student("Asha", 91));
        list.add(new Student("Ravi", 78));
        list.add(new Student("Meena", 86));
        save(list);
        list = null;

        list = load();
        for (Student s : list) {
            System.out.println(s.name + " " + s.mark);
        }
    }
}`,tests:[{expect:`Asha 91
Ravi 78
Meena 86`},{hidden:!0,probe:`java.util.ArrayList<Student> list = new java.util.ArrayList<>();
list.add(new Student("Zoya", 55)); list.add(new Student("Om", 67)); Main.save(list); list.clear();
for (Student s : Main.load()) System.out.println(s.name + " " + s.mark);`}],hintCount:3,served:!0}},d=A,L=[{label:"The Need",kicker:"OBJECT → FILE",title:"Save an object, not its pieces",blocks:[e.jsx(r,{children:"With the text files of Lesson 12.2 you can save a student: write each field, split each line, convert, rebuild. Compare that with what Java offers:"}),e.jsx(I,{}),e.jsxs(r,{children:["Turning an object into a row of bytes is called ",e.jsx("strong",{children:"serialization"}),". Building the object again from those bytes is ",e.jsx("strong",{children:"deserialization"}),"."]}),e.jsx(o,{children:"writeObject freezes a whole object into bytes; readObject brings it back."})]},{label:"Freeze It",kicker:"SERIALIZABLE · TRANSIENT",title:"What is saved, and what is left out",blocks:[e.jsxs(r,{children:["First, the class must agree: ",e.jsx("code",{children:"implements Serializable"}),". Like Cloneable, it has no methods; it is only a permission. Then mark with ",e.jsx("code",{children:"transient"})," any field that must not go into the file. Tap the fields, then follow the object:"]}),e.jsx(z,{}),e.jsx(j,{color:t.red,icon:"🔐",children:"A serialized file is not secret. Open game.dat in Notepad and you can read the name in it. That is why a password is transient."}),e.jsx(o,{children:"implements Serializable = may be saved. transient = leave this field out; it comes back as 0, false or null."})]},{label:"The Rules",kicker:"FIVE QUESTIONS",title:"What about ...?",blocks:[e.jsx(r,{children:"Five questions everyone asks once. Examiners ask them too:"}),e.jsx(E,{}),e.jsxs(r,{children:["The streams are wrapped one round the other, as with PrintWriter: ",e.jsx("code",{children:"FileOutputStream"})," carries bytes to the file, and ",e.jsx("code",{children:"ObjectOutputStream"})," turns an object into bytes."]}),e.jsx(j,{color:t.orange,icon:"⚠️",children:"Read objects only from files you trust. Reading bytes that a stranger prepared can make a program run code it never meant to."}),e.jsx(o,{children:"readObject() returns Object, so cast it. It may throw ClassNotFoundException: the reading program must have the class too."})]},{label:"Code It",kicker:"HANDS ON",title:"Save the game, save the class",blocks:[e.jsxs(r,{children:["Two of these programs write ",e.jsx("code",{children:"import java.io.*;"}),". The star means every class of that package, which saves five import lines."]}),d.saveGame,d.traceTicket,d.fixPet,d.roster,e.jsx(o,{children:"Lab Experiment 6 is the first program cut in two: WriteStudent saves the object, and ReadStudent, another program, reads it."})]}],F=[{q:"What is serialization?",options:["Putting objects in order","Giving each object a serial number","Turning an object into bytes that can be saved or sent","Running threads one after another"],served:!0},{q:"A field is transient int marks = 90; What is marks after the object is read back?",options:["0","90","-1","The program does not compile"],served:!0},{q:"writeObject throws NotSerializableException: Address. What is the cure?",options:["Delete the file first","Catch the exception and go on","Call readObject first","Make Address implement Serializable"],served:!0},{q:"Which number does Java compare to see whether the file fits the class?",options:["hashCode","serialVersionUID","The file's length","The object's address"],served:!0}];function q(n){return e.jsx(f,{...n,unitId:"Unit12_5",crumb:"MODULE 12 › LESSON 12.5",title:"Freeze an Object: Serialization",sections:L,quiz:F,next:{title:"Lesson 12.6 — Generics",text:"What do the < > in ArrayList<String> really do? Write a class of your own that works for any type, safely."}})}export{A as EXERCISES,q as default};
