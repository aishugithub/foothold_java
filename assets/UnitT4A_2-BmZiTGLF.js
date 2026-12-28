import{j as e}from"./index-bKGtgwdj.js";import{A as r}from"./AssignmentShell-BKKUvytB.js";import"./Lesson-BnauvtxQ.js";import"./CodeExercise-Cgpj2cX0.js";import"./grade-CIlBGfYX.js";import"./programs-BSGSBUqq.js";import"./TestShell-CRXFZ9eh.js";const t=({children:n})=>e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," ",n]}),i=[{q:"What does this print? (The code stands in main, which throws IOException. The file starts empty.)",code:`try (FileWriter w = new FileWriter("a.txt")) { w.write("one "); }
try (FileWriter w = new FileWriter("a.txt")) { w.write("two "); }
try (FileWriter w = new FileWriter("a.txt", true)) { w.write("three"); }
try (BufferedReader in = new BufferedReader(new FileReader("a.txt"))) {
    System.out.println(in.readLine());
}`,options:["one three","one two three","three","two three"]},{q:"t.txt holds three lines: A, B and C. What does this print?",code:`try (PrintWriter out = new PrintWriter(new FileWriter("t.txt"))) {
    out.println("A"); out.println("B"); out.println("C");
}
try (BufferedReader in = new BufferedReader(new FileReader("t.txt"))) {
    while (in.readLine() != null) {
        System.out.print(in.readLine() + " ");
    }
}`,options:["A B C","A C","B","B null"]},{q:"What does this print?",code:`String line = "Asha,91,Chennai";
String[] part = line.split(",");
int next = Integer.parseInt(part[1]) + 1;
System.out.println(part.length + " " + part[2] + " " + next);`,options:["2 Chennai 92","3 91 92","3 Chennai 911","3 Chennai 92"]},{q:"What does this print?",code:`class Bag implements Cloneable {
    int books = 2;
    int[] pens = {5};
    Bag copy() throws CloneNotSupportedException { return (Bag) super.clone(); }
}
// in main:
Bag a = new Bag();
Bag b = a.copy();
b.books = 9;
b.pens[0] = 7;
System.out.println(a.books + " " + a.pens[0]);`,options:["2 5","2 7","9 5","9 7"]},{q:"What does this print?",code:`class Home { String city; Home(String c) { city = c; } }
class Man implements Cloneable {
    Home home = new Home("Salem");
    Man deep() throws CloneNotSupportedException {
        Man m = (Man) super.clone();
        m.home = new Home(home.city);
        return m;
    }
}
// in main:
Man a = new Man();
Man b = a.deep();
a.home.city = "Erode";
System.out.println(a.home.city + " " + b.home.city);`,options:["Erode Erode","Erode Salem","Salem Erode","Salem Salem"]},{q:"What does this print?",code:`class Toy { }
class Car extends Toy { public void go() { } public void stop() { } }
// in main:
Toy t = new Car();
Class<?> c = t.getClass();
System.out.println(c.getSimpleName() + " " + c.getSuperclass().getSimpleName() + " " + c.getDeclaredMethods().length);`,options:["Car Object 2","Car Toy 2","Toy Car 2","Toy Object 0"]},{q:"What does this print?",code:`class Safe { private int code = 100; int code() { return code; } }
// in main:
Safe s = new Safe();
java.lang.reflect.Field f = s.getClass().getDeclaredField("code");
f.setAccessible(true);
f.setInt(s, f.getInt(s) + 23);
System.out.println(s.code());`,options:["100","123","23","It stops with IllegalAccessException"]},{q:"What does this print?",code:`class Pass implements Serializable {
    String name = "Ravi";
    transient int days = 30;
    transient String type = "gold";
}
// in main:
try (ObjectOutputStream out = new ObjectOutputStream(new FileOutputStream("p.dat"))) { out.writeObject(new Pass()); }
try (ObjectInputStream in = new ObjectInputStream(new FileInputStream("p.dat"))) {
    Pass p = (Pass) in.readObject();
    System.out.println(p.name + " " + p.days + " " + p.type);
}`,options:["Ravi 0 null","Ravi 30 gold","Ravi 30 null","null 0 null"]},{q:"What does this print?",code:`class Pair<A, B> {
    A one; B two;
    Pair(A one, B two) { this.one = one; this.two = two; }
    Pair<B, A> turn() { return new Pair<>(two, one); }
}
// in main:
Pair<String, Integer> p = new Pair<>("Row", 7);
System.out.println(p.turn().one + 1);`,options:["7","71","8","Row1"]},{q:"What does this print?",code:`class Tool {
    static <T extends Comparable<T>> T pick(T a, T b) {
        return a.compareTo(b) < 0 ? a : b;
    }
}
// in main:
System.out.println(Tool.pick(12, 7) + " " + Tool.pick("mango", "apple"));`,options:["12 apple","12 mango","7 apple","7 mango"]},{q:"Program: Who has passed?",program:{kind:"write",id:"t4Pass",title:"Who has passed?",task:e.jsxs(e.Fragment,{children:[e.jsxs(t,{children:["read three results typed as ",e.jsx("code",{children:"name,mark"}),", keep them in ",e.jsx("code",{children:"result.txt"}),", then read the file and print the names of those with 40 or more, and how many passed."]})," Ask with ",e.jsx("code",{children:"Result: "})," three times. Print ",e.jsx("code",{children:"Pass: ..."})," for each one who passed and ",e.jsx("code",{children:"Passed: ..."})," at the end."]}),tests:[{inputs:["Asha,91","Ravi,35","Meena,40"],expect:`Result: Asha,91
Result: Ravi,35
Result: Meena,40
Pass: Asha
Pass: Meena
Passed: 2`},{inputs:["Bala,12","Devi,39","Kumar,20"],hidden:!0},{inputs:["Anu,100","Joe,41","Sam,0"],hidden:!0}],hintCount:2,served:!0,chars:571}},{q:"Program: Search the phone book",program:{kind:"write",id:"t4Phone",title:"Search the phone book",task:e.jsxs(e.Fragment,{children:[e.jsxs(t,{children:["the file ",e.jsx("code",{children:"phone.txt"})," holds three lines: ",e.jsx("code",{children:"Asha 101"}),", ",e.jsx("code",{children:"Ravi 205"})," and ",e.jsx("code",{children:"Meena 330"}),". The user types a name: find the number in the file, or say that it is not there."]})," Write the three lines to the file first. Ask with ",e.jsx("code",{children:"Name: "}),". Print, for example, ",e.jsx("code",{children:"Ravi: 205"}),", or ",e.jsx("code",{children:"Kumar is not in the book"}),"."]}),tests:[{inputs:["Ravi"],expect:`Name: Ravi
Ravi: 205`},{inputs:["Asha"],hidden:!0},{inputs:["Meena"],hidden:!0},{inputs:["Kumar"],hidden:!0}],hintCount:2,served:!0,chars:632}},{q:"Program: A copy in capitals",program:{kind:"write",id:"t4Upper",title:"A copy in capitals",task:e.jsxs(e.Fragment,{children:[e.jsxs(t,{children:["write two lines typed by the user to ",e.jsx("code",{children:"draft.txt"}),". Then read ",e.jsx("code",{children:"draft.txt"})," and write every line in capital letters to ",e.jsx("code",{children:"final.txt"}),". Print ",e.jsx("code",{children:"final.txt"})," at the end."]})," Ask with ",e.jsx("code",{children:"Line 1: "})," and ",e.jsx("code",{children:"Line 2: "}),". Put ",e.jsx("code",{children:"1. "})," and ",e.jsx("code",{children:"2. "})," in front of the lines in final.txt."]}),tests:[{inputs:["exam on monday","bring your id"],expect:`Line 1: exam on monday
Line 2: bring your id
1. EXAM ON MONDAY
2. BRING YOUR ID`},{inputs:["Hello","World 7"],hidden:!0}],hintCount:2,served:!0,chars:676}},{q:"Program: Copy byte by byte",program:{kind:"write",id:"t4Bytes",title:"Copy byte by byte",task:e.jsxs(e.Fragment,{children:[e.jsxs(t,{children:["write a text typed by the user to ",e.jsx("code",{children:"one.txt"}),", then copy the file to ",e.jsx("code",{children:"two.txt"})," byte by byte, as you would copy a photo. Count the bytes and the letters a."]})," Ask with ",e.jsx("code",{children:"Text: "}),". The letter a is stored as the number 97, which you can write as ",e.jsx("code",{children:"'a'"}),". Print ",e.jsx("code",{children:"Bytes: ..."}),", ",e.jsx("code",{children:"Letters a: ..."})," and ",e.jsx("code",{children:"Size of the copy: ..."}),"."]}),tests:[{inputs:["banana"],expect:`Text: banana
Bytes: 6
Letters a: 3
Size of the copy: 6`},{inputs:["Java class"],hidden:!0},{inputs:["sky"],hidden:!0}],hintCount:2,served:!0,chars:591}},{q:"Program: Two phones, one battery?",program:{kind:"write",id:"t4Battery",title:"Two phones, one battery?",task:e.jsxs(e.Fragment,{children:[e.jsxs(t,{children:["write ",e.jsx("code",{children:"Phone"})," with a method ",e.jsx("code",{children:"shallow()"})," and a method ",e.jsx("code",{children:"deep()"}),". Main copies a phone both ways and then changes the charge of the first phone: only the deep copy keeps the old charge."]})," The class Battery is ready. Phone has a Battery ",e.jsx("code",{children:"battery"})," and a constructor for it. Both methods return a Phone."]}),starter:`import java.util.Scanner;

class Battery implements Cloneable {
    int charge;

    Battery(int charge) {
        this.charge = charge;
    }

    Battery copy() throws CloneNotSupportedException {
        return (Battery) super.clone();
    }
}

// Write the class Phone here.


public class Main {
    public static void main(String[] args) throws CloneNotSupportedException {
        Scanner sc = new Scanner(System.in);
        System.out.print("New charge: ");
        int charge = sc.nextInt();
        Phone first = new Phone(new Battery(80));
        Phone s = first.shallow();
        Phone d = first.deep();
        first.battery.charge = charge;
        System.out.println("First: " + first.battery.charge);
        System.out.println("Shallow: " + s.battery.charge);
        System.out.println("Deep: " + d.battery.charge);
    }
}`,tests:[{inputs:["20"],expect:`New charge: 20
First: 20
Shallow: 20
Deep: 80`},{inputs:["5"],hidden:!0}],hintCount:2,served:!0,chars:874}},{q:"Program: Add up the hidden numbers",program:{kind:"write",id:"t4Secret",title:"Add up the hidden numbers",task:e.jsxs(e.Fragment,{children:[e.jsxs(t,{children:["write the method ",e.jsx("code",{children:"total(Object o)"})," in a class ",e.jsx("code",{children:"Adder"}),": it adds up all the int fields of any object, private ones too, without knowing the class."]})," The classes Bill and Player are ready. A field that is not an int must be left out. Main prints the two totals."]}),starter:`import java.lang.reflect.Field;

class Bill {
    private int rice = 60;
    private String shop = "Anbu Stores";
    private int milk = 28;
}

class Player {
    private String name = "Devi";
    private int runs = 45;
    private int catches = 2;
    private int wickets = 3;
}

// Write the class Adder here.


public class Main {
    public static void main(String[] args) throws Exception {
        System.out.println("Bill: " + Adder.total(new Bill()));
        System.out.println("Player: " + Adder.total(new Player()));
    }
}`,tests:[{inputs:[],expect:`Bill: 88
Player: 50`},{hidden:!0,probe:`class Shelf { private int books = 5; private String room = "B2"; int pens = 6; private double width = 1.5; private int maps = 20; } class Nothing { String x = "7"; }
System.out.println(Adder.total(new Shelf())); System.out.println(Adder.total(new Nothing()));`}],hintCount:2,served:!0,chars:565}},{q:"Program: Type the name of the method",program:{kind:"write",id:"t4Calc",title:"Type the name of the method",task:e.jsxs(e.Fragment,{children:[e.jsxs(t,{children:["the class ",e.jsx("code",{children:"Calc"})," has the methods ",e.jsx("code",{children:"add"}),", ",e.jsx("code",{children:"subtract"})," and ",e.jsx("code",{children:"multiply"}),", each for two whole numbers. The user types a method's name and two numbers: call that method by its name, with no if and no switch."]})," Print ",e.jsx("code",{children:"Answer: ..."}),", or, for a name that is not in Calc, ",e.jsx("code",{children:"Calc cannot ..."})," with the name."]}),starter:`import java.lang.reflect.Method;
import java.util.Scanner;

class Calc {
    public int add(int a, int b) {
        return a + b;
    }

    public int subtract(int a, int b) {
        return a - b;
    }

    public int multiply(int a, int b) {
        return a * b;
    }
}

public class Main {
    public static void main(String[] args) throws Exception {
        Scanner sc = new Scanner(System.in);
        System.out.print("Method: ");
        String name = sc.nextLine();
        System.out.print("a: ");
        int a = sc.nextInt();
        System.out.print("b: ");
        int b = sc.nextInt();
        // find the method by its name, call it, and print the answer

    }
}`,tests:[{inputs:["add","12","30"],expect:`Method: add
a: 12
b: 30
Answer: 42`},{inputs:["multiply","6","7"],hidden:!0},{inputs:["subtract","5","9"],hidden:!0},{inputs:["divide","8","2"],hidden:!0}],hintCount:2,served:!0,chars:619}},{q:"Program: The shop that remembers its bills",program:{kind:"write",id:"t4Bills",title:"The shop that remembers its bills",task:e.jsxs(e.Fragment,{children:[e.jsxs(t,{children:["save a list of bills in ",e.jsx("code",{children:"bills.dat"})," with one call, forget the list, load it again, and print the number of bills, their total and the largest."]})," Write a class ",e.jsx("code",{children:"Bill"})," with a String ",e.jsx("code",{children:"item"})," and an int ",e.jsx("code",{children:"price"}),". The list has ",e.jsx("code",{children:"Rice"})," 60, ",e.jsx("code",{children:"Oil"})," 140 and a third bill typed by the user: ask with ",e.jsx("code",{children:"Item: "})," and ",e.jsx("code",{children:"Price: "}),". Print ",e.jsx("code",{children:"Bills: ..."}),", ",e.jsx("code",{children:"Total: ..."})," and ",e.jsx("code",{children:"Largest: ..."})," (the item)."]}),tests:[{inputs:["Sugar","45"],expect:`Item: Sugar
Price: 45
Bills: 3
Total: 245
Largest: Oil`},{inputs:["Ghee","300"],hidden:!0},{inputs:["Salt","0"],hidden:!0}],hintCount:2,served:!0,chars:1002}},{q:"Program: A pile of anything",program:{kind:"write",id:"t4Pile",title:"A pile of anything",task:e.jsxs(e.Fragment,{children:[e.jsxs(t,{children:["write a generic class ",e.jsx("code",{children:"Pile<T>"}),": what is put on last comes off first, like plates. Main uses it to print three words backwards and to take a number off another pile."]})," Pile has a method ",e.jsx("code",{children:"put(T item)"}),", a method ",e.jsx("code",{children:"take()"})," that removes the top item and returns it, and a method ",e.jsx("code",{children:"isEmpty()"}),". Keep the items in an ArrayList."]}),starter:`import java.util.ArrayList;
import java.util.Scanner;

// Write the class Pile here.


public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Pile<String> words = new Pile<>();
        for (int i = 1; i <= 3; i++) {
            System.out.print("Word: ");
            words.put(sc.nextLine());
        }
        while (!words.isEmpty()) {
            System.out.print(words.take() + " ");
        }
        System.out.println();
        Pile<Integer> plates = new Pile<>();
        plates.put(10);
        plates.put(25);
        int top = plates.take() * 2;
        System.out.println("Double of the top: " + top);
    }
}`,tests:[{inputs:["one","two","three"],expect:`Word: one
Word: two
Word: three
three two one
Double of the top: 50`},{inputs:["Asha","Ravi","Meena"],hidden:!0}],hintCount:2,served:!0,chars:610}},{q:"Program: Above the average, for any numbers",program:{kind:"write",id:"t4Above",title:"Above the average, for any numbers",task:e.jsxs(e.Fragment,{children:[e.jsxs(t,{children:["write two generic methods in a class ",e.jsx("code",{children:"Stats"}),", for arrays of any kind of number: ",e.jsx("code",{children:"average"})," gives the average, and ",e.jsx("code",{children:"above"})," counts the numbers larger than the average."]})," Both work only for numbers: use the bounded type ",e.jsx("code",{children:"<T extends Number>"}),". Main sends them whole-number marks and decimal heights."]}),starter:`import java.util.Scanner;

// Write the class Stats here.


public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Last mark: ");
        int last = sc.nextInt();
        Integer[] marks = {60, 70, 80, last};
        Double[] heights = {1.5, 1.5, 1.8};
        System.out.println("Average mark: " + Stats.average(marks));
        System.out.println("Above it: " + Stats.above(marks));
        System.out.println("Heights above average: " + Stats.above(heights));
    }
}`,tests:[{inputs:["90"],expect:`Last mark: 90
Average mark: 75.0
Above it: 2
Heights above average: 1`},{inputs:["10"],hidden:!0}],hintCount:2,served:!0,chars:648}}];function p(n){return e.jsx(r,{...n,unitId:"UnitT4A_2",crumb:"UNIT IV › ASSIGNMENT 2",title:"Assignment 2: Logic and Coding",about:"Syllabus Unit IV: trace programs with files, copies, reflection, saved objects and generics, then write ten programs that think. In a traced program, the lines under // in main: are inside main.",minutes:120,quiz:i})}const m=i,u=Object.fromEntries(i.filter(n=>n.program).map(n=>[n.program.id,n.program]));export{u as EXERCISES,m as QUESTIONS,p as default};
