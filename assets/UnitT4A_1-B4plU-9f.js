import{j as e}from"./index-bKGtgwdj.js";import{A as r}from"./AssignmentShell-BKKUvytB.js";import"./Lesson-BnauvtxQ.js";import"./CodeExercise-Cgpj2cX0.js";import"./grade-CIlBGfYX.js";import"./programs-BSGSBUqq.js";import"./TestShell-CRXFZ9eh.js";const t=({children:n})=>e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," ",n]}),i=[{q:"Which line opens notes.txt so that new text is added after the old text?",options:['new FileReader("notes.txt", true)','new FileWriter("notes.txt")','new FileWriter("notes.txt", append)','new FileWriter("notes.txt", true)']},{q:"Which line opens a file and closes it by itself at the end?",options:['close (FileReader r = new FileReader("a.txt")) { ... }','try (FileReader r = new FileReader("a.txt")) { ... }','try FileReader r = new FileReader("a.txt") { ... }','try { FileReader r = new FileReader("a.txt"); ... }']},{q:'FileReader r = new FileReader("a.txt"); stands in a method, and Java refuses to compile. What is missing?',options:["A Scanner around the FileReader","The file a.txt in the folder","The word static in front of FileReader","throws IOException on the method, or a try with a catch"]},{q:"Which class header lets super.clone() work on Car objects?",options:["class Car extends Cloneable","class Car implements Clone","class Car implements Cloneable","class Car implements Serializable"]},{q:"Inside class Car, which line makes a copy and stores it in a Car variable?",options:["Car c = (Car) super.clone();","Car c = new clone(this);","Car c = super.clone();","Car c = this;"]},{q:"s is a Student object. Which line gets its Class object?",options:["Class<?> c = Student.getClass();","Class<?> c = new Class(s);","Class<?> c = s.class;","Class<?> c = s.getClass();"]},{q:"Which line finds the private field pin of a Card object?",options:['Field f = c.getClass().getDeclaredField("pin");',"Field f = c.getClass().getDeclaredField(pin);","Field f = c.pin;",'Field f = new Field("pin");']},{q:"The password must not be saved when a User object is serialized. How is the field written?",options:["final String password;","private String password;","transient String password;","volatile String password;"]},{q:"in is an ObjectInputStream. Which line reads a saved Book?",options:["Book b = (Book) in.readObject();","Book b = in.readBook();","Book b = in.readObject();","Book b = new Book(in);"]},{q:"Which line makes a list that accepts only whole numbers?",options:["ArrayList list = new ArrayList();","ArrayList(Integer) list = new ArrayList();","ArrayList<Integer> list = new ArrayList<>();","ArrayList<int> list = new ArrayList<>();"]},{q:"Program: Bus timings in a file",program:{kind:"write",id:"t4Bus",title:"Bus timings in a file",task:e.jsxs(e.Fragment,{children:[e.jsxs(t,{children:["write two bus timings to ",e.jsx("code",{children:"buses.txt"}),", then open the file again and print every line in it."]})," The two lines are ",e.jsx("code",{children:"8.15 Tambaram"})," and ",e.jsx("code",{children:"8.40 Porur"}),". Read them back with a BufferedReader and print each one after ",e.jsx("code",{children:"Bus: "}),"."]}),tests:[{inputs:[],expect:`Bus: 8.15 Tambaram
Bus: 8.40 Porur`},{hidden:!0,probe:`java.io.File file = new java.io.File("buses.txt"); file.delete(); run();
if (!file.exists()) System.out.println("There is no file buses.txt");
else try (java.util.Scanner in = new java.util.Scanner(file)) { while (in.hasNextLine()) System.out.println("In the file: " + in.nextLine()); }`}],hintCount:2,served:!0,chars:350}},{q:"Program: Add a line to the log",program:{kind:"write",id:"t4Water",title:"Add a line to the log",task:e.jsxs(e.Fragment,{children:[e.jsxs(t,{children:["start a new file ",e.jsx("code",{children:"water.txt"})," with the line ",e.jsx("code",{children:"Water log"}),". Then open it a second time, add one entry typed by the user at the end, and print the whole file."]})," Ask with ",e.jsx("code",{children:"Entry: "}),". The old line must still be there."]}),tests:[{inputs:["Monday 6 glasses"],expect:`Entry: Monday 6 glasses
Water log
Monday 6 glasses`},{inputs:["Sunday 9 glasses"],hidden:!0}],hintCount:2,served:!0,chars:511}},{q:"Program: The life of a file",program:{kind:"write",id:"t4Size",title:"The life of a file",task:e.jsxs(e.Fragment,{children:[e.jsxs(t,{children:["write a word typed by the user to ",e.jsx("code",{children:"word.txt"}),", print the size of the file, delete it, and show that it is gone."]})," Ask with ",e.jsx("code",{children:"Word: "}),". Write the word with write(), not println(), so that one letter is one byte. Print ",e.jsx("code",{children:"Size: ..."}),", then ",e.jsx("code",{children:"Deleted: ..."}),", then ",e.jsx("code",{children:"Still there: ..."}),"."]}),tests:[{inputs:["Java"],expect:`Word: Java
Size: 4
Deleted: true
Still there: false`},{inputs:["Chennai"],hidden:!0},{inputs:["A"],hidden:!0}],hintCount:2,served:!0,chars:394}},{q:"Program: Open it if you can",program:{kind:"write",id:"t4Open",title:"Open it if you can",task:e.jsxs(e.Fragment,{children:[e.jsxs(t,{children:["the program makes a file ",e.jsx("code",{children:"menu.txt"})," with the line ",e.jsx("code",{children:"Idli and sambar"}),". The user types the name of a file to open: print its first line, or a polite message if there is no such file."]})," Ask with ",e.jsx("code",{children:"Open: "}),". For a missing file print, for example, ",e.jsx("code",{children:"No file called food.txt"}),"."]}),tests:[{inputs:["menu.txt"],expect:`Open: menu.txt
Idli and sambar`},{inputs:["food.txt"],hidden:!0},{inputs:["lunch.txt"],hidden:!0}],hintCount:2,served:!0,chars:452}},{q:"Program: Copy a pen",program:{kind:"write",id:"t4Pen",title:"Copy a pen",task:e.jsxs(e.Fragment,{children:[e.jsxs(t,{children:["write a class ",e.jsx("code",{children:"Pen"})," that can be cloned. Main copies a blue pen and gives the copy another colour; the first pen must stay blue."]})," Pen has a String ",e.jsx("code",{children:"colour"}),", an int ",e.jsx("code",{children:"price"}),", a constructor for both, and a method ",e.jsx("code",{children:"copy()"})," that returns a clone."]}),starter:`import java.util.Scanner;

// Write the class Pen here.


public class Main {
    public static void main(String[] args) throws CloneNotSupportedException {
        Scanner sc = new Scanner(System.in);
        System.out.print("New colour: ");
        String colour = sc.nextLine();
        Pen first = new Pen("blue", 10);
        Pen second = first.copy();
        second.colour = colour;
        System.out.println("First: " + first.colour + " " + first.price);
        System.out.println("Second: " + second.colour + " " + second.price);
    }
}`,tests:[{inputs:["red"],expect:`New colour: red
First: blue 10
Second: red 10`},{inputs:["green"],hidden:!0}],hintCount:2,served:!0,chars:570}},{q:"Program: A name tag for any object",program:{kind:"write",id:"t4Tag",title:"A name tag for any object",task:e.jsxs(e.Fragment,{children:[e.jsxs(t,{children:["write the method ",e.jsx("code",{children:"tag(Object o)"})," in a class ",e.jsx("code",{children:"Tagger"}),": for any object it prints the name of its class, the name of the parent class, and how many fields the class declares."]})," Main sends it a Bus and a Book. Print, for example, ",e.jsx("code",{children:"Bus, child of Vehicle, fields: 2"}),". The classes Vehicle, Bus and Book are ready."]}),starter:`class Vehicle {
    int wheels = 4;
}

class Bus extends Vehicle {
    int seats = 40;
    String route = "21G";
}

class Book {
    String title = "Java";
}

// Write the class Tagger here.


public class Main {
    public static void main(String[] args) {
        Tagger.tag(new Bus());
        Tagger.tag(new Book());
    }
}`,tests:[{inputs:[],expect:`Bus, child of Vehicle, fields: 2
Book, child of Object, fields: 1`},{hidden:!0,probe:`class Lamp { int watts; int hours; String brand; } class Torch extends Lamp { int cells; } class Empty { }
Tagger.tag(new Lamp()); Tagger.tag(new Torch()); Tagger.tag(new Empty());`}],hintCount:2,served:!0,chars:426}},{q:"Program: Save a book, bring it back",program:{kind:"write",id:"t4Save",title:"Save a book, bring it back",task:e.jsxs(e.Fragment,{children:[e.jsxs(t,{children:["write a class ",e.jsx("code",{children:"Book"})," whose objects can be saved. Main saves one in ",e.jsx("code",{children:"book.dat"}),", reads it back as a new object and prints it."]})," Book has a String ",e.jsx("code",{children:"title"}),", an int ",e.jsx("code",{children:"pages"}),", a constructor for both, and a method ",e.jsx("code",{children:"show()"})," that prints, for example, ",e.jsx("code",{children:"Wings of Fire, 180 pages"}),"."]}),starter:`import java.io.*;
import java.util.Scanner;

// Write the class Book here.


public class Main {
    public static void main(String[] args) throws IOException, ClassNotFoundException {
        Scanner sc = new Scanner(System.in);
        System.out.print("Title: ");
        String title = sc.nextLine();
        System.out.print("Pages: ");
        int pages = sc.nextInt();
        try (ObjectOutputStream out = new ObjectOutputStream(new FileOutputStream("book.dat"))) {
            out.writeObject(new Book(title, pages));
        }
        try (ObjectInputStream in = new ObjectInputStream(new FileInputStream("book.dat"))) {
            Book b = (Book) in.readObject();
            b.show();
        }
    }
}`,tests:[{inputs:["Wings of Fire","180"],expect:`Title: Wings of Fire
Pages: 180
Wings of Fire, 180 pages`},{inputs:["Java Basics","95"],hidden:!0}],hintCount:2,served:!0,chars:676}},{q:"Program: The PIN that is never saved",program:{kind:"write",id:"t4Pin",title:"The PIN that is never saved",task:e.jsxs(e.Fragment,{children:[e.jsxs(t,{children:["write a class ",e.jsx("code",{children:"Card"})," that can be saved, but whose PIN is left out of the file. After reading it back, the owner is there and the PIN is 0."]})," Card has a String ",e.jsx("code",{children:"owner"}),", an int ",e.jsx("code",{children:"pin"}),", and a constructor for both."]}),starter:`import java.io.*;
import java.util.Scanner;

// Write the class Card here.


public class Main {
    public static void main(String[] args) throws IOException, ClassNotFoundException {
        Scanner sc = new Scanner(System.in);
        System.out.print("Owner: ");
        String owner = sc.nextLine();
        System.out.print("PIN: ");
        int pin = sc.nextInt();
        try (ObjectOutputStream out = new ObjectOutputStream(new FileOutputStream("card.dat"))) {
            out.writeObject(new Card(owner, pin));
        }
        try (ObjectInputStream in = new ObjectInputStream(new FileInputStream("card.dat"))) {
            Card c = (Card) in.readObject();
            System.out.println("Owner in the file: " + c.owner);
            System.out.println("PIN in the file: " + c.pin);
        }
    }
}`,tests:[{inputs:["Meena","4455"],expect:`Owner: Meena
PIN: 4455
Owner in the file: Meena
PIN in the file: 0`},{inputs:["Arun","7071"],hidden:!0}],hintCount:2,served:!0,chars:694}},{q:"Program: A rack for one kind of thing",program:{kind:"write",id:"t4Rack",title:"A rack for one kind of thing",task:e.jsxs(e.Fragment,{children:[e.jsxs(t,{children:["write a generic class ",e.jsx("code",{children:"Rack<T>"})," that keeps things of one type in a list. Main uses one rack for names and one for marks."]})," Rack has a method ",e.jsx("code",{children:"add(T item)"}),", a method ",e.jsx("code",{children:"first()"})," that returns the first item, and a method ",e.jsx("code",{children:"count()"})," that returns how many there are."]}),starter:`import java.util.ArrayList;
import java.util.Scanner;

// Write the class Rack here.


public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Rack<String> names = new Rack<>();
        System.out.print("Name 1: ");
        names.add(sc.nextLine());
        System.out.print("Name 2: ");
        names.add(sc.nextLine());
        Rack<Integer> marks = new Rack<>();
        marks.add(90);
        System.out.println(names.count() + " names, first " + names.first());
        int next = marks.first() + 5;
        System.out.println(marks.count() + " mark, plus 5 is " + next);
    }
}`,tests:[{inputs:["Asha","Ravi"],expect:`Name 1: Asha
Name 2: Ravi
2 names, first Asha
1 mark, plus 5 is 95`},{inputs:["Zara","Bala"],hidden:!0}],hintCount:2,served:!0,chars:595}},{q:"Program: How many times?",program:{kind:"write",id:"t4Count",title:"How many times?",task:e.jsxs(e.Fragment,{children:[e.jsxs(t,{children:["write one generic method ",e.jsx("code",{children:"count"})," in a class ",e.jsx("code",{children:"Tool"}),": it counts how many times an item is in an array of any type."]})," Main calls it for an array of colours and for an array of numbers. Compare two items with ",e.jsx("code",{children:"equals"}),", not with ",e.jsx("code",{children:"=="}),"."]}),starter:`import java.util.Scanner;

// Write the class Tool here.


public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Colour: ");
        String colour = sc.nextLine();
        String[] shirts = {"red", "blue", "red", "green", "red"};
        Integer[] marks = {40, 75, 40, 90};
        System.out.println(colour + " shirts: " + Tool.count(shirts, colour));
        System.out.println("Marks of 40: " + Tool.count(marks, 40));
    }
}`,tests:[{inputs:["red"],expect:`Colour: red
red shirts: 3
Marks of 40: 2`},{inputs:["blue"],hidden:!0},{inputs:["pink"],hidden:!0}],hintCount:2,served:!0,chars:462}}];function u(n){return e.jsx(r,{...n,unitId:"UnitT4A_1",crumb:"UNIT IV › ASSIGNMENT 1",title:"Assignment 1: Java Syntax",about:"Syllabus Unit IV: files, cloning, reflection, serialization and generics. Choose the right Java, then write ten short programs, one new tool in each.",minutes:60,quiz:i})}const p=i,m=Object.fromEntries(i.filter(n=>n.program).map(n=>[n.program.id,n.program]));export{m as EXERCISES,p as QUESTIONS,u as default};
