import{j as e}from"./index-bKGtgwdj.js";import{A as r}from"./AssignmentShell-BKKUvytB.js";import"./Lesson-BnauvtxQ.js";import"./CodeExercise-Cgpj2cX0.js";import"./grade-CIlBGfYX.js";import"./programs-BSGSBUqq.js";import"./TestShell-CRXFZ9eh.js";const n=({children:t})=>e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," ",t]}),i=[{q:"class Calc already has int add(int a, int b). Which second method can stand beside it in the same class?",options:["double add(int a, int b) { return a + b; }","int add(int a, int b, int c) { return a + b + c; }","int add(int x, int y) { return x + y; }","void add(int p, int q) { }"]},{q:"Tea has the constructor Tea(String kind, int sugar). Which second constructor calls it correctly?",options:["Tea(String kind) { System.out.println(kind); this(kind, 1); }","Tea(String kind) { Tea(kind, 1); }","Tea(String kind) { this(kind, 1); }","Tea(String kind) { this.Tea(kind, 1); }"]},{q:"class Bird has public void fly(). Which method in class Eagle extends Bird compiles as an override?",options:["private void fly() { }","public int fly() { return 1; }","public void fly() { }","void fly() { }"]},{q:"Which piece of code compiles?",options:["catch (Exception e) { int x = 5; }","try { int x = 5 / 0; }","try { int x = 5 / 0; } catch { }",'try { int x = 5 / 0; } finally { System.out.println("end"); }']},{q:"A try block is followed by two catch blocks. Which pair is in a correct order?",options:["catch (ArithmeticException e) { } catch (Exception e) { }","catch (Exception e) { } catch (ArithmeticException e) { }","catch (Exception e) { } catch (RuntimeException e) { }","catch (RuntimeException e) { } catch (NumberFormatException e) { }"]},{q:"Which line really throws an exception?",options:['new Exception("No seats");','throw Exception("No seats");','throw new Exception("No seats");','throws new Exception("No seats");']},{q:"class SoldOut extends Exception { }. The method sell() throws a SoldOut and does not catch it. Which header compiles?",options:["void sell()","void sell() throw SoldOut","void sell() throws SoldOut","void throws SoldOut sell()"]},{q:"class Alarm extends Thread and overrides run(). Which line starts it on a new thread?",options:["Alarm.start();","new Alarm().begin();","new Alarm().run();","new Alarm().start();"]},{q:"class Job implements Runnable. Which line makes a thread for it that is named Worker?",options:['Runnable t = new Thread("Worker", new Job());','Thread t = Thread(new Job(), "Worker");','Thread t = new Job("Worker");','Thread t = new Thread(new Job(), "Worker");']},{q:"lock is a ReentrantLock and count is a shared field. Which is the safe way to use the lock?",options:["lock.lock(); count++;","lock.lock(); try { count++; } finally { lock.unlock(); }","synchronized { lock.lock(); count++; }","try { count++; } finally { lock.unlock(); }"]},{q:"Program: One name, two volumes",program:{kind:"write",id:"t3aVolume",title:"One name, two volumes",task:e.jsxs(e.Fragment,{children:[e.jsxs(n,{children:["write a class ",e.jsx("code",{children:"Tank"})," with two static methods that share the name ",e.jsx("code",{children:"volume"}),": one takes the side of a cube, the other takes length, width and height. Both return an int."]})," ",e.jsx("code",{children:"main"})," is given: it asks for the four numbers and prints both volumes."]}),starter:`import java.util.Scanner;

// Write your part here.


public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Side: ");
        int side = sc.nextInt();
        System.out.print("Length: ");
        int l = sc.nextInt();
        System.out.print("Width: ");
        int w = sc.nextInt();
        System.out.print("Height: ");
        int h = sc.nextInt();
        System.out.println("Cube: " + Tank.volume(side));
        System.out.println("Box: " + Tank.volume(l, w, h));
    }
}`,tests:[{inputs:["3","2","4","5"],expect:`Side: 3
Length: 2
Width: 4
Height: 5
Cube: 27
Box: 40`},{inputs:["1","10","10","2"],hidden:!0},{inputs:["6","7","1","3"],hidden:!0}],hintCount:2,served:!0,chars:488}},{q:"Program: A phone with a usual size",program:{kind:"write",id:"t3aPhone",title:"A phone with a usual size",task:e.jsxs(e.Fragment,{children:[e.jsxs(n,{children:["write a class ",e.jsx("code",{children:"Phone"})," with the fields ",e.jsx("code",{children:"name"})," (String) and ",e.jsx("code",{children:"gb"})," (int) and two constructors: ",e.jsx("code",{children:"Phone(String name, int gb)"})," sets both fields, and ",e.jsx("code",{children:"Phone(String name)"})," is for the usual size, 64 GB. The short one must call the full one with ",e.jsx("code",{children:"this(...)"}),"."]})," ",e.jsx("code",{children:"main"})," is given: it makes one phone with each constructor."]}),starter:`import java.util.Scanner;

// Write your part here.


public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Name: ");
        String name = sc.next();
        System.out.print("Storage: ");
        int gb = sc.nextInt();
        Phone a = new Phone(name);
        Phone b = new Phone(name, gb);
        System.out.println(a.name + " " + a.gb + " GB");
        System.out.println(b.name + " " + b.gb + " GB");
    }
}`,tests:[{inputs:["Nova","256"],expect:`Name: Nova
Storage: 256
Nova 64 GB
Nova 256 GB`},{inputs:["Zed","128"],hidden:!0},{inputs:["Asha","32"],hidden:!0}],hintCount:2,served:!0,chars:444}},{q:"Program: Bus fare, auto fare",program:{kind:"write",id:"t3aFare",title:"Bus fare, auto fare",task:e.jsxs(e.Fragment,{children:[e.jsxs(n,{children:[e.jsx("code",{children:"Ride"})," has a method ",e.jsx("code",{children:"int fare(int km)"})," that returns 0. Write ",e.jsx("code",{children:"Ride"})," and two child classes that override it: a ",e.jsx("code",{children:"Bus"})," costs 2 rupees a km, and an ",e.jsx("code",{children:"Auto"})," costs 30 rupees plus 15 a km. Put ",e.jsx("code",{children:"@Override"})," above both overrides."]})," ",e.jsx("code",{children:"main"})," is given: it keeps both in ",e.jsx("code",{children:"Ride"})," variables."]}),starter:`import java.util.Scanner;

// Write your part here.


public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Km: ");
        int km = sc.nextInt();
        Ride a = new Bus();
        Ride b = new Auto();
        System.out.println("Bus: " + a.fare(km));
        System.out.println("Auto: " + b.fare(km));
    }
}`,tests:[{inputs:["10"],expect:`Km: 10
Bus: 20
Auto: 180`},{inputs:["1"],hidden:!0},{inputs:["25"],hidden:!0}],hintCount:2,served:!0,chars:414}},{q:"Program: An urgent message",program:{kind:"write",id:"t3aUrgent",title:"An urgent message",task:e.jsxs(e.Fragment,{children:[e.jsxs(n,{children:["write a class ",e.jsx("code",{children:"Message"})," with a field ",e.jsx("code",{children:"text"}),", a constructor ",e.jsx("code",{children:"Message(String text)"})," and a method ",e.jsx("code",{children:"String show()"})," that returns the text. Then write ",e.jsx("code",{children:"Urgent extends Message"}),": its constructor passes the text up, and its ",e.jsx("code",{children:"show()"})," returns ",e.jsx("code",{children:"URGENT "})," followed by the parent's version and ",e.jsx("code",{children:"!"}),"."]})," ",e.jsx("code",{children:"main"})," is given."]}),starter:`import java.util.Scanner;

// Write your part here.


public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Word: ");
        String word = sc.next();
        Message a = new Message(word);
        Message b = new Urgent(word);
        System.out.println(a.show());
        System.out.println(b.show());
    }
}`,tests:[{inputs:["Exam"],expect:`Word: Exam
Exam
URGENT Exam!`},{inputs:["Fire"],hidden:!0},{inputs:["Meeting"],hidden:!0}],hintCount:2,served:!0,chars:465}},{q:"Program: Sharing sweets",program:{kind:"write",id:"t3aSweets",title:"Sharing sweets",task:e.jsx(e.Fragment,{children:e.jsxs(n,{children:["read the number of sweets and of children (",e.jsx("code",{children:"Sweets: "})," and ",e.jsx("code",{children:"Children: "}),") and print ",e.jsx("code",{children:"Each gets ..."}),". With 0 children the division fails: catch the ",e.jsx("code",{children:"ArithmeticException"})," and print ",e.jsx("code",{children:"No children to share with"}),". In a ",e.jsx("code",{children:"finally"})," block print ",e.jsx("code",{children:"Box closed"}),", whatever happens."]})}),tests:[{inputs:["20","4"],expect:`Sweets: 20
Children: 4
Each gets 5
Box closed`},{inputs:["7","0"],hidden:!0},{inputs:["9","2"],hidden:!0},{inputs:["0","0"],hidden:!0}],hintCount:2,served:!0,chars:394}},{q:"Program: Which locker?",program:{kind:"write",id:"t3aLocker",title:"Which locker?",task:e.jsx(e.Fragment,{children:e.jsxs(n,{children:["the array ",e.jsx("code",{children:'{"Asha", "Ravi", "Meena"}'})," says who owns lockers 0, 1 and 2. Read what the user types as text (",e.jsx("code",{children:"Locker: "}),"), turn it into an int with ",e.jsx("code",{children:"Integer.parseInt"})," and print the owner. For text that is not a number print ",e.jsx("code",{children:"Type a number"}),", and for a locker that does not exist print ",e.jsx("code",{children:"No such locker"}),". Use one try with two catch blocks."]})}),tests:[{inputs:["1"],expect:`Locker: 1
Ravi`},{inputs:["two"],hidden:!0},{inputs:["3"],hidden:!0},{inputs:["-1"],hidden:!0},{inputs:["2"],hidden:!0}],hintCount:2,served:!0,chars:400}},{q:"Program: Your own exception: a bad PIN",program:{kind:"write",id:"t3aPin",title:"Your own exception: a bad PIN",task:e.jsxs(e.Fragment,{children:[e.jsxs(n,{children:["write your own checked exception ",e.jsx("code",{children:"PinException"})," (its constructor passes the message up), and a class ",e.jsx("code",{children:"Card"})," with ",e.jsx("code",{children:"static void check(int pin) throws PinException"}),". A PIN must have four digits, 1000 to 9999: for any other number throw a ",e.jsx("code",{children:"PinException"})," with the message ",e.jsx("code",{children:"PIN must have 4 digits"}),"."]})," ",e.jsx("code",{children:"main"})," is given."]}),starter:`import java.util.Scanner;

// Write your part here.


public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("PIN: ");
        int pin = sc.nextInt();
        try {
            Card.check(pin);
            System.out.println("PIN accepted");
        } catch (PinException e) {
            System.out.println(e.getMessage());
        }
    }
}`,tests:[{inputs:["4321"],expect:`PIN: 4321
PIN accepted`},{inputs:["99"],hidden:!0},{inputs:["1000"],hidden:!0},{inputs:["9999"],hidden:!0},{inputs:["10000"],hidden:!0}],hintCount:2,served:!0,chars:458}},{q:"Program: A book that describes itself",program:{kind:"write",id:"t3aBook",title:"A book that describes itself",task:e.jsxs(e.Fragment,{children:[e.jsxs(n,{children:["write a class ",e.jsx("code",{children:"Book"})," with the fields ",e.jsx("code",{children:"title"})," and ",e.jsx("code",{children:"pages"}),", a constructor ",e.jsx("code",{children:"Book(String title, int pages)"}),", and a ",e.jsx("code",{children:"toString()"})," that returns, for example, ",e.jsx("code",{children:"Maths (240 pages)"}),"."]})," ",e.jsx("code",{children:"main"})," is given: it prints the object itself, so Java calls your ",e.jsx("code",{children:"toString()"}),"."]}),starter:`import java.util.Scanner;

// Write your part here.


public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Title: ");
        String title = sc.next();
        System.out.print("Pages: ");
        int pages = sc.nextInt();
        Book b = new Book(title, pages);
        System.out.println(b);
    }
}`,tests:[{inputs:["Maths","240"],expect:`Title: Maths
Pages: 240
Maths (240 pages)`},{inputs:["Atlas","64"],hidden:!0},{inputs:["Java","512"],hidden:!0}],hintCount:2,served:!0,chars:414}},{q:"Program: A thread that prints a table",program:{kind:"write",id:"t3aTable",title:"A thread that prints a table",task:e.jsxs(e.Fragment,{children:[e.jsxs(n,{children:["write a class ",e.jsx("code",{children:"TableThread"})," that extends ",e.jsx("code",{children:"Thread"}),". Its constructor takes a number ",e.jsx("code",{children:"n"}),", and its ",e.jsx("code",{children:"run()"})," prints the first three lines of n's multiplication table, for example ",e.jsx("code",{children:"7 x 1 = 7"}),"."]})," ",e.jsx("code",{children:"main"})," is given: it starts the thread, waits for it with ",e.jsx("code",{children:"join()"})," and prints ",e.jsx("code",{children:"Table done"}),"."]}),starter:`import java.util.Scanner;

// Write your part here.


public class Main {
    public static void main(String[] args) throws InterruptedException {
        Scanner sc = new Scanner(System.in);
        System.out.print("Table of: ");
        int n = sc.nextInt();
        TableThread t = new TableThread(n);
        t.start();
        t.join();
        System.out.println("Table done");
    }
}`,tests:[{inputs:["7"],expect:`Table of: 7
7 x 1 = 7
7 x 2 = 14
7 x 3 = 21
Table done`},{inputs:["12"],hidden:!0},{inputs:["1"],hidden:!0}],hintCount:2,served:!0,chars:414}},{q:"Program: A Runnable that adds",program:{kind:"write",id:"t3aEven",title:"A Runnable that adds",task:e.jsxs(e.Fragment,{children:[e.jsxs(n,{children:["write a class ",e.jsx("code",{children:"EvenJob"})," that implements ",e.jsx("code",{children:"Runnable"}),". Its constructor takes ",e.jsx("code",{children:"n"}),"; its ",e.jsx("code",{children:"run()"})," adds all even numbers from 2 up to n into the field ",e.jsx("code",{children:"total"}),"."]})," ",e.jsx("code",{children:"main"})," is given: it hands the job to a ",e.jsx("code",{children:"Thread"}),", waits, and only then reads ",e.jsx("code",{children:"total"}),"."]}),starter:`import java.util.Scanner;

// Write your part here.


public class Main {
    public static void main(String[] args) throws InterruptedException {
        Scanner sc = new Scanner(System.in);
        System.out.print("Up to: ");
        int n = sc.nextInt();
        EvenJob job = new EvenJob(n);
        Thread t = new Thread(job);
        t.start();
        t.join();
        System.out.println("Sum of evens: " + job.total);
    }
}`,tests:[{inputs:["10"],expect:`Up to: 10
Sum of evens: 30`},{inputs:["1"],hidden:!0},{inputs:["7"],hidden:!0},{inputs:["100"],hidden:!0}],hintCount:2,served:!0,chars:420}}];function u(t){return e.jsx(r,{...t,unitId:"UnitT3A_1",crumb:"UNIT III › ASSIGNMENT 1",title:"Assignment 1: Java Syntax",about:"Syllabus Unit III: overloading, overriding, this and super, exceptions, threads and locks. Choose the right Java, then write ten short programs.",minutes:60,quiz:i})}const p=i,m=Object.fromEntries(i.filter(t=>t.program).map(t=>[t.program.id,t.program]));export{m as EXERCISES,p as QUESTIONS,u as default};
