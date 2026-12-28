import{j as e}from"./index-bKGtgwdj.js";import{A as s}from"./AssignmentShell-BKKUvytB.js";import"./Lesson-BnauvtxQ.js";import"./CodeExercise-Cgpj2cX0.js";import"./grade-CIlBGfYX.js";import"./programs-BSGSBUqq.js";import"./TestShell-CRXFZ9eh.js";const n=({children:t})=>e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," ",t]}),i=[{q:"Cup has the method int capacity(). c is a Cup object. Which line stores the answer?",options:["c.capacity() = int n;","int n = c.capacity();","int n = c.capacity;","int n = capacity(c);"]},{q:"Which header is right for a method that takes two double values and answers true or false?",options:["bool same(double a, double b)","boolean same(double a, b)","boolean same(double a, double b)","same(double a, double b) boolean"]},{q:"Toy has a copy constructor, Toy(Toy other). t1 is a Toy. Which line makes t2 a separate copy?",options:["Toy t2 = Toy(t1);","Toy t2 = new Toy(t1);","Toy t2 = new t1();","Toy t2 = t1;"]},{q:"fee is a private double field. Which getter lets every other class read it?",options:["private double getFee() { return fee; }","public double getFee() { fee; }","public double getFee() { return fee; }","public void getFee() { return fee; }"]},{q:"Every classroom has the same limit of 60 seats, and it must never change. Which field is best in class Classroom?",options:["const int MAX = 60;","int MAX = 60;","static final int MAX = 60;","static int MAX = 60;"]},{q:"class Cake has a private constructor and the method static Cake plain(), which returns a new Cake. Which line in Main compiles?",options:["Cake c = Cake.plain();","Cake c = new Cake();","Cake c = new Cake.plain();","Cake c = plain();"]},{q:"The parent class has int speed() { return 40; }. Which method in the child class can stand under @Override?",options:["double speed() { return 90; }","int Speed() { return 90; }","int speed() { return 90; }","int speed(int gear) { return 90; }"]},{q:"Inside the child's print() you want to run the parent's print() first. Which line does it?",options:["parent.print();","print();","super().print();","super.print();"]},{q:"Which class compiles?",options:["abstract class Lamp { abstract void on() { } }","abstract class Lamp { abstract void on(); }","class Lamp { abstract void on(); }","final abstract class Lamp { abstract void on(); }"]},{q:"Which interface compiles?",options:["interface Swimmer { Swimmer() { } }","interface Swimmer { int depth; }","interface Swimmer { private int depth = 5; }","interface Swimmer { void swim(); }"]},{q:"Program: A water tank with two methods",program:{kind:"write",id:"a1Tank",title:"A water tank with two methods",task:e.jsxs(e.Fragment,{children:[e.jsx(n,{children:"write a class WaterTank that can work out its own base area and volume."})," Fields: ",e.jsx("code",{children:"length"}),", ",e.jsx("code",{children:"width"})," and ",e.jsx("code",{children:"height"})," (all int). Methods: ",e.jsx("code",{children:"int base()"})," gives length x width, and ",e.jsx("code",{children:"int volume()"})," gives base x height. main is ready: it reads the three numbers and prints both answers."]}),starter:`import java.util.Scanner;

// Write your code here, above class Main. main is ready: do not change it.


public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        WaterTank t = new WaterTank();
        System.out.print("Length: ");
        t.length = sc.nextInt();
        System.out.print("Width: ");
        t.width = sc.nextInt();
        System.out.print("Height: ");
        t.height = sc.nextInt();
        System.out.println("Base: " + t.base());
        System.out.println("Volume: " + t.volume());
    }
}`,tests:[{inputs:["4","3","2"],expect:`Length: 4
Width: 3
Height: 2
Base: 12
Volume: 24`},{inputs:["10","5","6"],hidden:!0},{inputs:["1","1","1"],hidden:!0}],hintCount:2,served:!0,chars:469}},{q:"Program: A class of static tools",program:{kind:"write",id:"a1Temp",title:"A class of static tools",task:e.jsxs(e.Fragment,{children:[e.jsx(n,{children:"write a class Temp with two static methods, so that nobody has to make a Temp object."})," ",e.jsx("code",{children:"static double toF(double c)"})," changes Celsius to Fahrenheit: c x 9 / 5 + 32. ",e.jsx("code",{children:"static boolean isHot(double c)"})," says whether c is 35 or more. main calls them as ",e.jsx("code",{children:"Temp.toF(c)"})," and ",e.jsx("code",{children:"Temp.isHot(c)"}),"."]}),starter:`import java.util.Scanner;

// Write your code here, above class Main. main is ready: do not change it.


public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Celsius: ");
        double c = sc.nextDouble();
        System.out.println("Fahrenheit: " + Temp.toF(c));
        System.out.println("Hot day: " + Temp.isHot(c));
    }
}`,tests:[{inputs:["25"],expect:`Celsius: 25
Fahrenheit: 77.0
Hot day: false`},{inputs:["35"],hidden:!0},{inputs:["0"],hidden:!0},{inputs:["-40"],hidden:!0}],hintCount:2,served:!0,chars:345}},{q:"Program: A constructor that fills the object",program:{kind:"write",id:"a1Movie",title:"A constructor that fills the object",task:e.jsxs(e.Fragment,{children:[e.jsx(n,{children:"write a class Movie whose constructor sets both fields."})," Fields: ",e.jsx("code",{children:"name"})," (String) and ",e.jsx("code",{children:"minutes"})," (int). Constructor: ",e.jsx("code",{children:"Movie(String name, int minutes)"}),"; use ",e.jsx("code",{children:"this"}),". Method ",e.jsx("code",{children:"void show()"})," prints, for example, ",e.jsx("code",{children:"Sky Lanterns runs 2 h 15 min"}),"."]}),starter:`import java.util.Scanner;

// Write your code here, above class Main. main is ready: do not change it.


public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Movie: ");
        String name = sc.nextLine();
        System.out.print("Minutes: ");
        int minutes = sc.nextInt();
        Movie m = new Movie(name, minutes);
        m.show();
    }
}`,tests:[{inputs:["Sky Lanterns","135"],expect:`Movie: Sky Lanterns
Minutes: 135
Sky Lanterns runs 2 h 15 min`},{inputs:["Blue Train","59"],hidden:!0},{inputs:["Long Road","180"],hidden:!0}],hintCount:2,served:!0,chars:429}},{q:"Program: Three ways to make a pen",program:{kind:"write",id:"a1Pen",title:"Three ways to make a pen",task:e.jsxs(e.Fragment,{children:[e.jsx(n,{children:"write a class Pen with all three kinds of constructor."})," Fields: ",e.jsx("code",{children:"colour"})," (String) and ",e.jsx("code",{children:"price"})," (int). ",e.jsx("code",{children:"Pen()"})," makes a blue pen of price 10. ",e.jsx("code",{children:"Pen(String colour, int price)"})," uses the caller's values. ",e.jsx("code",{children:"Pen(Pen other)"})," copies another pen. Method ",e.jsx("code",{children:"void show()"})," prints, for example, ",e.jsx("code",{children:"red pen, Rs 25"}),"."]}),starter:`import java.util.Scanner;

// Write your code here, above class Main. main is ready: do not change it.


public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Colour: ");
        String colour = sc.nextLine();
        System.out.print("Price: ");
        int price = sc.nextInt();
        Pen a = new Pen();
        Pen b = new Pen(colour, price);
        Pen c = new Pen(b);
        b.price = 0;
        a.show();
        b.show();
        c.show();
    }
}`,tests:[{inputs:["red","25"],expect:`Colour: red
Price: 25
blue pen, Rs 10
red pen, Rs 0
red pen, Rs 25`},{inputs:["green","5"],hidden:!0},{inputs:["black","120"],hidden:!0}],hintCount:2,served:!0,chars:548}},{q:"Program: A setter that guards the field",program:{kind:"write",id:"a1Thermo",title:"A setter that guards the field",task:e.jsxs(e.Fragment,{children:[e.jsx(n,{children:"write a class Cooler that never accepts a silly temperature."})," It has the field ",e.jsx("code",{children:"private int temp"}),", starting at 24. ",e.jsx("code",{children:"public boolean setTemp(int t)"})," accepts only 16 to 30 (both included): it stores t and returns true, or changes nothing and returns false. ",e.jsx("code",{children:"public int getTemp()"})," returns the present value."]}),starter:`import java.util.Scanner;

// Write your code here, above class Main. main is ready: do not change it.


public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Cooler c = new Cooler();
        System.out.print("New temperature: ");
        int t = sc.nextInt();
        boolean done = c.setTemp(t);
        System.out.println("Accepted: " + done);
        System.out.println("Cooler is at " + c.getTemp());
    }
}`,tests:[{inputs:["20"],expect:`New temperature: 20
Accepted: true
Cooler is at 20`},{inputs:["12"],hidden:!0},{inputs:["31"],hidden:!0},{inputs:["16"],hidden:!0},{inputs:["30"],hidden:!0}],hintCount:2,served:!0,chars:424}},{q:"Program: Tokens that number themselves",program:{kind:"write",id:"a1Token",title:"Tokens that number themselves",task:e.jsxs(e.Fragment,{children:[e.jsx(n,{children:"write a class Token in which every new token gets the next number by itself."})," ",e.jsx("code",{children:"static int issued"})," counts all the tokens made so far. ",e.jsx("code",{children:"int number"})," is this token's own number, set in the constructor ",e.jsx("code",{children:"Token(String name)"}),". ",e.jsx("code",{children:"void show()"})," prints, for example, ",e.jsx("code",{children:"Token 1: Asha"}),"."]}),starter:`import java.util.Scanner;

// Write your code here, above class Main. main is ready: do not change it.


public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("How many people: ");
        int n = sc.nextInt();
        sc.nextLine();
        for (int i = 1; i <= n; i++) {
            System.out.print("Name: ");
            Token t = new Token(sc.nextLine());
            t.show();
        }
        System.out.println("Issued: " + Token.issued);
    }
}`,tests:[{inputs:["3","Asha","Ravi","Meena"],expect:`How many people: 3
Name: Asha
Token 1: Asha
Name: Ravi
Token 2: Ravi
Name: Meena
Token 3: Meena
Issued: 3`},{inputs:["1","Kumar"],hidden:!0},{inputs:["2","Devi","Arun"],hidden:!0}],hintCount:2,served:!0,chars:471}},{q:"Program: A fan is an appliance",program:{kind:"write",id:"a1Fan",title:"A fan is an appliance",task:e.jsxs(e.Fragment,{children:[e.jsx(n,{children:"write the class Appliance and its child class Fan."})," ",e.jsx("code",{children:"Appliance"})," has the field ",e.jsx("code",{children:"String brand"})," and ",e.jsx("code",{children:"void switchOn()"}),", which prints ",e.jsx("code",{children:"Bajaj is on"})," (with its own brand). ",e.jsx("code",{children:"Fan extends Appliance"})," adds ",e.jsx("code",{children:"int speed"})," and ",e.jsx("code",{children:"void faster()"}),", which raises speed by 1 but never above 5. Do not write brand or switchOn() again in Fan."]}),starter:`import java.util.Scanner;

// Write your code here, above class Main. main is ready: do not change it.


public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Fan f = new Fan();
        System.out.print("Brand: ");
        f.brand = sc.nextLine();
        System.out.print("Presses: ");
        int presses = sc.nextInt();
        f.switchOn();
        for (int i = 1; i <= presses; i++) {
            f.faster();
        }
        System.out.println("Speed: " + f.speed);
    }
}`,tests:[{inputs:["Bajaj","2"],expect:`Brand: Bajaj
Presses: 2
Bajaj is on
Speed: 2`},{inputs:["Usha","5"],hidden:!0},{inputs:["Orient","7"],hidden:!0},{inputs:["Havells","0"],hidden:!0}],hintCount:2,served:!0,chars:459}},{q:"Program: The manager's payslip",program:{kind:"write",id:"a1Manager",title:"The manager's payslip",task:e.jsxs(e.Fragment,{children:[e.jsx(n,{children:"write Employee and its child Manager, using super in both ways."})," ",e.jsx("code",{children:"Employee(String name, int pay)"})," sets its two fields, and ",e.jsx("code",{children:"void show()"})," prints ",e.jsx("code",{children:"Ravi earns 40000"}),". ",e.jsx("code",{children:"Manager(String name, int pay, int team)"})," hands name and pay to the parent with ",e.jsx("code",{children:"super(...)"}),". Its own ",e.jsx("code",{children:"show()"})," runs the parent's show() first and then prints ",e.jsx("code",{children:"and leads 6 people"}),"."]}),starter:`import java.util.Scanner;

// Write your code here, above class Main. main is ready: do not change it.


public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Name: ");
        String name = sc.nextLine();
        System.out.print("Pay: ");
        int pay = sc.nextInt();
        System.out.print("Team size: ");
        int team = sc.nextInt();
        Manager m = new Manager(name, pay, team);
        m.show();
    }
}`,tests:[{inputs:["Ravi","40000","6"],expect:`Name: Ravi
Pay: 40000
Team size: 6
Ravi earns 40000
and leads 6 people`},{inputs:["Meena","75000","12"],hidden:!0},{inputs:["Arun","30000","3"],hidden:!0}],hintCount:2,served:!0,chars:622}},{q:"Program: An abstract bus ticket",program:{kind:"write",id:"a1Ticket",title:"An abstract bus ticket",task:e.jsxs(e.Fragment,{children:[e.jsx(n,{children:"write an abstract class Ticket and two complete child classes."})," ",e.jsx("code",{children:"Ticket"})," has ",e.jsx("code",{children:"int fare"}),", a constructor ",e.jsx("code",{children:"Ticket(int fare)"}),", the abstract method ",e.jsx("code",{children:"int price()"})," and a normal method ",e.jsx("code",{children:"void print()"}),", which prints ",e.jsx("code",{children:"Pay Rs ..."})," with price(). ",e.jsx("code",{children:"AdultTicket"})," costs the full fare. ",e.jsx("code",{children:"ChildTicket"})," costs half the fare (whole rupees: 45 / 2 is 22)."]}),starter:`import java.util.Scanner;

// Write your code here, above class Main. main is ready: do not change it.


public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Fare: ");
        int fare = sc.nextInt();
        Ticket a = new AdultTicket(fare);
        Ticket b = new ChildTicket(fare);
        a.print();
        b.print();
    }
}`,tests:[{inputs:["40"],expect:`Fare: 40
Pay Rs 40
Pay Rs 20`},{inputs:["45"],hidden:!0},{inputs:["100"],hidden:!0}],hintCount:2,served:!0,chars:541}},{q:"Program: One contract, two alarms",program:{kind:"write",id:"a1Alarm",title:"One contract, two alarms",task:e.jsxs(e.Fragment,{children:[e.jsx(n,{children:"write an interface and two classes that keep its promise."})," ",e.jsx("code",{children:"interface Alarm"})," has one method, ",e.jsx("code",{children:"void ring(int times)"}),". ",e.jsx("code",{children:"Bell implements Alarm"})," prints ",e.jsx("code",{children:"Ting "})," that many times, and ",e.jsx("code",{children:"Buzzer implements Alarm"})," prints ",e.jsx("code",{children:"Bzz "})," that many times. Both end the line. main uses each of them through an ",e.jsx("code",{children:"Alarm"})," variable."]}),starter:`import java.util.Scanner;

// Write your code here, above class Main. main is ready: do not change it.


public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Times: ");
        int times = sc.nextInt();
        Alarm a = new Bell();
        a.ring(times);
        a = new Buzzer();
        a.ring(times);
    }
}`,tests:[{inputs:["3"],expect:`Times: 3
Ting Ting Ting
Bzz Bzz Bzz`},{inputs:["1"],hidden:!0},{inputs:["5"],hidden:!0}],hintCount:2,served:!0,chars:501}}];function p(t){return e.jsx(s,{...t,unitId:"UnitT2A_1",crumb:"UNIT II › ASSIGNMENT 1",title:"Assignment 1: Java Syntax",about:"Syllabus Unit II (Modules 8 and 9): methods, constructors, private fields, static members, extends and super, abstract classes and interfaces. Choose the right Java, then write ten classes. In every program main is ready for you: you write the classes above it.",minutes:60,quiz:i})}const u=i,m=Object.fromEntries(i.filter(t=>t.program).map(t=>[t.program.id,t.program]));export{m as EXERCISES,u as QUESTIONS,p as default};
