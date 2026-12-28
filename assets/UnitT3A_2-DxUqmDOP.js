import{j as n}from"./index-bKGtgwdj.js";import{A as r}from"./AssignmentShell-BKKUvytB.js";import"./Lesson-BnauvtxQ.js";import"./CodeExercise-Cgpj2cX0.js";import"./grade-CIlBGfYX.js";import"./programs-BSGSBUqq.js";import"./TestShell-CRXFZ9eh.js";const e=({children:t})=>n.jsxs(n.Fragment,{children:[n.jsx("strong",{children:"The question:"})," ",t]}),i=[{q:"What does this print?",code:`class Printer {
    static void show(int n) { System.out.print("int "); }
    static void show(double d) { System.out.print("double "); }
    static void show(String s) { System.out.print("text "); }
}
// in main:
Printer.show(4);
Printer.show(4 / 8.0);
Printer.show("4" + 4);`,options:["double double text","int double int","int double text","int int text"]},{q:"What does this print?",code:`class Cake {
    int candles;
    Cake() { this(3); System.out.print("plain "); }
    Cake(int c) { candles = c; System.out.print("candles" + c + " "); }
}
// in main:
new Cake();
new Cake(8);`,options:["candles3 candles8","candles3 plain candles8","plain candles3 candles8","plain candles8"]},{q:"What does this print?",code:`class Shop {
    int price() { return 50; }
    void bill() { System.out.print(price() * 2 + " "); }
}
class SaleShop extends Shop {
    int price() { return 40; }
}
// in main:
Shop s = new Shop();
s.bill();
s = new SaleShop();
s.bill();`,options:["100 100","100 80","80 100","80 80"]},{q:"What does this print?",code:`try {
    System.out.print("A ");
    int[] a = new int[2];
    a[2] = 7;
    System.out.print("B ");
} catch (ArithmeticException e) {
    System.out.print("C ");
} catch (RuntimeException e) {
    System.out.print("D ");
} finally {
    System.out.print("E ");
}
System.out.print("F");`,options:["A B E F","A C E F","A D E","A D E F"]},{q:"What does this print?",code:`class Lab {
    static int test(String s) {
        try {
            return Integer.parseInt(s);
        } catch (NumberFormatException e) {
            return -1;
        } finally {
            System.out.print("done ");
        }
    }
}
// in main:
int x = Lab.test("12") + Lab.test("1x");
System.out.println(x);`,options:["11 done done","done 11","done done 11","done done 12"]},{q:"What does this print?",code:`class Oven {
    static void heat(int t) throws Exception {
        System.out.print("heat" + t + " ");
        if (t > 200) throw new Exception("too hot");
        System.out.print("ok ");
    }
}
// in main:
try {
    Oven.heat(180);
    Oven.heat(250);
    Oven.heat(100);
} catch (Exception e) {
    System.out.print(e.getMessage());
}`,options:["heat180 ok heat250 ok heat100 ok","heat180 ok heat250 too hot","heat180 ok heat250 too hot heat100 ok","heat180 ok too hot"]},{q:"What does this print?",code:`class Coin {
    int value;
    Coin(int value) { this.value = value; }
    public boolean equals(Object o) {
        if (!(o instanceof Coin)) return false;
        return value == ((Coin) o).value;
    }
}
// in main:
Coin a = new Coin(5);
Coin b = new Coin(5);
System.out.println((a == b) + " " + a.equals(b) + " " + a.equals("5"));`,options:["false false false","false true false","false true true","true true true"]},{q:"What does this print?",code:`class Note extends Thread {
    public void run() { System.out.print("note "); }
}
// in main (it declares throws InterruptedException):
Note n = new Note();
n.run();
System.out.print("main ");
n.start();
n.join();
System.out.println(n.getState());`,options:["main note TERMINATED","note main TERMINATED","note main note RUNNABLE","note main note TERMINATED"]},{q:"What does this print?",code:`class Jar {
    private int sweets = 0;
    synchronized void put(int n) { sweets += n; }
    int count() { return sweets; }
}
class Child extends Thread {
    Jar jar;
    Child(Jar jar) { this.jar = jar; }
    public void run() {
        for (int i = 1; i <= 4; i++) jar.put(i);
    }
}
// in main (it declares throws InterruptedException):
Jar jar = new Jar();
Child a = new Child(jar), b = new Child(jar);
a.start(); b.start();
a.join(); b.join();
System.out.println(jar.count());`,options:["10","20","8","A different number every time"]},{q:"What does this print?",code:`class House {
    int lamps = 2;
    class Room {
        int lamps = 5;
        int all() { return lamps + House.this.lamps; }
    }
    static class Plan {
        int rooms = 3;
    }
}
// in main:
House h = new House();
House.Room r = h.new Room();
h.lamps = 4;
House.Plan p = new House.Plan();
System.out.println(r.all() + " " + p.rooms);`,options:["10 3","7 3","9 0","9 3"]},{q:"Program: Two ways to pay",program:{kind:"write",id:"t3bBill",title:"Two ways to pay",task:n.jsxs(n.Fragment,{children:[n.jsxs(e,{children:["write a class ",n.jsx("code",{children:"Bill"})," with two static methods named ",n.jsx("code",{children:"pay"}),": ",n.jsx("code",{children:"pay(int amount)"})," returns the amount as it is, and ",n.jsx("code",{children:"pay(int amount, int percent)"})," returns the amount after a discount of that many percent. But a discount is never more than 200 rupees. The second method must call the first for its final answer."]})," ",n.jsx("code",{children:"main"})," is given."]}),starter:`import java.util.Scanner;

// Write your part here.


public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Amount: ");
        int amount = sc.nextInt();
        System.out.print("Percent: ");
        int percent = sc.nextInt();
        System.out.println("Without offer: " + Bill.pay(amount));
        System.out.println("With offer: " + Bill.pay(amount, percent));
    }
}`,tests:[{inputs:["1000","10"],expect:`Amount: 1000
Percent: 10
Without offer: 1000
With offer: 900`},{inputs:["5000","10"],hidden:!0},{inputs:["2000","10"],hidden:!0},{inputs:["750","0"],hidden:!0}],hintCount:2,served:!0,chars:476}},{q:"Program: Pay day for everyone",program:{kind:"write",id:"t3bPay",title:"Pay day for everyone",task:n.jsxs(n.Fragment,{children:[n.jsxs(e,{children:["a company pays three kinds of worker for the same number of days. Write ",n.jsx("code",{children:"Worker"})," with a method ",n.jsx("code",{children:"int pay(int days)"})," that returns 500 a day. ",n.jsx("code",{children:"Manager"})," gets 1200 a day. ",n.jsx("code",{children:"Trainee"})," gets half of what a Worker gets: use the parent's version for it."]})," ",n.jsx("code",{children:"main"})," is given: it adds up the pay of a mixed array with one loop."]}),starter:`import java.util.Scanner;

// Write your part here.


public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Days: ");
        int days = sc.nextInt();
        Worker[] team = {new Worker(), new Manager(), new Trainee()};
        int total = 0;
        for (Worker w : team) {
            int p = w.pay(days);
            System.out.println("Pay: " + p);
            total += p;
        }
        System.out.println("Total: " + total);
    }
}`,tests:[{inputs:["2"],expect:`Days: 2
Pay: 1000
Pay: 2400
Pay: 500
Total: 3900`},{inputs:["1"],hidden:!0},{inputs:["26"],hidden:!0},{inputs:["0"],hidden:!0}],hintCount:2,served:!0,chars:520}},{q:"Program: Ask until it is a number",program:{kind:"write",id:"t3bAsk",title:"Ask until it is a number",task:n.jsx(n.Fragment,{children:n.jsxs(e,{children:["keep asking ",n.jsx("code",{children:"Age: "})," until the user types a whole number. For anything else print ",n.jsx("code",{children:"Digits only"})," and ask again. Then print ",n.jsx("code",{children:"Next year: ..."})," and ",n.jsx("code",{children:"Wrong tries: ..."}),". Read text with ",n.jsx("code",{children:"next()"})," and use ",n.jsx("code",{children:"Integer.parseInt"})," in a try."]})}),tests:[{inputs:["ten","19"],expect:`Age: ten
Digits only
Age: 19
Next year: 20
Wrong tries: 1`},{inputs:["20"],hidden:!0},{inputs:["x","1o","7"],hidden:!0},{inputs:["12.5","30"],hidden:!0}],hintCount:2,served:!0,chars:397}},{q:"Program: The lift is full",program:{kind:"write",id:"t3bLift",title:"The lift is full",task:n.jsxs(n.Fragment,{children:[n.jsxs(e,{children:["a lift carries at most 300 kg. Write a checked exception ",n.jsx("code",{children:"LiftFullException"})," and a class ",n.jsx("code",{children:"Lift"})," with a private field ",n.jsx("code",{children:"load"})," (starts at 0), a method ",n.jsx("code",{children:"void enter(int kg) throws LiftFullException"})," and ",n.jsx("code",{children:"int getLoad()"}),". If the person would make the load more than 300, throw ",n.jsx("code",{children:"Too heavy by ... kg"})," and leave the load unchanged; otherwise add the weight."]})," ",n.jsx("code",{children:"main"})," is given: four people try, and one refusal must not stop the others."]}),starter:`import java.util.Scanner;

// Write your part here.


public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Lift lift = new Lift();
        for (int i = 1; i <= 4; i++) {
            System.out.print("Kg: ");
            int kg = sc.nextInt();
            try {
                lift.enter(kg);
                System.out.println("Welcome");
            } catch (LiftFullException e) {
                System.out.println(e.getMessage());
            }
        }
        System.out.println("Load: " + lift.getLoad() + " kg");
    }
}`,tests:[{inputs:["90","120","100","80"],expect:`Kg: 90
Welcome
Kg: 120
Welcome
Kg: 100
Too heavy by 10 kg
Kg: 80
Welcome
Load: 290 kg`},{inputs:["100","100","100","1"],hidden:!0},{inputs:["301","50","60","70"],hidden:!0},{inputs:["70","60","50","40"],hidden:!0}],hintCount:2,served:!0,chars:613}},{q:"Program: Problems travel up",program:{kind:"write",id:"t3bRoll",title:"Problems travel up",task:n.jsxs(n.Fragment,{children:[n.jsxs(e,{children:["write a class ",n.jsx("code",{children:"Office"})," with two static methods. ",n.jsx("code",{children:"int read(String s)"})," turns text into an int with ",n.jsx("code",{children:"parseInt"})," and throws an ",n.jsx("code",{children:"IllegalArgumentException"})," with the message ",n.jsx("code",{children:"Roll out of range"})," when it is not 1 to 60. ",n.jsx("code",{children:"String seat(String s)"})," calls ",n.jsx("code",{children:"read"})," and returns the row and place, with 10 places in a row: roll 23 is ",n.jsx("code",{children:"Row 3, place 3"}),", and roll 20 is ",n.jsx("code",{children:"Row 2, place 10"}),". Neither method catches anything."]})," ",n.jsx("code",{children:"main"})," is given: it catches both problems. Look at the order of its catch blocks: a ",n.jsx("code",{children:"NumberFormatException"})," is a child of ",n.jsx("code",{children:"IllegalArgumentException"}),"."]}),starter:`import java.util.Scanner;

// Write your part here.


public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Roll: ");
        String roll = sc.next();
        try {
            System.out.println(Office.seat(roll));
        } catch (NumberFormatException e) {
            System.out.println("Not a number");
        } catch (IllegalArgumentException e) {
            System.out.println(e.getMessage());
        }
    }
}`,tests:[{inputs:["23"],expect:`Roll: 23
Row 3, place 3`},{inputs:["20"],hidden:!0},{inputs:["61"],hidden:!0},{inputs:["abc"],hidden:!0},{inputs:["1"],hidden:!0},{inputs:["60"],hidden:!0},{inputs:["0"],hidden:!0}],hintCount:2,served:!0,chars:577}},{q:"Program: How many cards match?",program:{kind:"write",id:"t3bCard",title:"How many cards match?",task:n.jsxs(n.Fragment,{children:[n.jsxs(e,{children:["write a class ",n.jsx("code",{children:"Card"})," with the fields ",n.jsx("code",{children:"suit"})," (String) and ",n.jsx("code",{children:"number"})," (int), a constructor, and a real override of ",n.jsx("code",{children:"equals(Object o)"}),": two cards are equal when both fields are the same. Compare the Strings with ",n.jsx("code",{children:"equals"}),", and return false for anything that is not a Card. Also override ",n.jsx("code",{children:"hashCode()"}),": equal cards must give the same number."]})," ",n.jsx("code",{children:"main"})," is given: it counts how many of five cards equal the one you type."]}),starter:`import java.util.Scanner;

// Write your part here.


public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Suit: ");
        String suit = sc.next();
        System.out.print("Number: ");
        int number = sc.nextInt();
        Card mine = new Card(suit, number);
        Card[] table = {new Card("Heart", 7), new Card("Spade", 7), new Card("Heart", 7), new Card("Heart", 2), new Card("Spade", 1)};
        int same = 0;
        for (Card c : table) {
            if (mine.equals(c)) same++;
        }
        System.out.println("Matches: " + same);
        System.out.println("Same hash: " + (mine.hashCode() == new Card(suit, number).hashCode()));
    }
}`,tests:[{inputs:["Heart","7"],expect:`Suit: Heart
Number: 7
Matches: 2
Same hash: true`},{inputs:["Spade","7"],hidden:!0},{inputs:["Heart","2"],hidden:!0},{inputs:["Club","1"],hidden:!0}],hintCount:2,served:!0,chars:802}},{q:"Program: Two threads share the adding",program:{kind:"write",id:"t3bHalf",title:"Two threads share the adding",task:n.jsxs(n.Fragment,{children:[n.jsxs(e,{children:["add the squares 1 x 1 + 2 x 2 + ... + n x n with two threads, each doing half. Write a class ",n.jsx("code",{children:"Part"})," that implements ",n.jsx("code",{children:"Runnable"}),": its constructor takes ",n.jsx("code",{children:"from"})," and ",n.jsx("code",{children:"to"}),", and its ",n.jsx("code",{children:"run()"})," adds the squares from ",n.jsx("code",{children:"from"})," to ",n.jsx("code",{children:"to"})," into the field ",n.jsx("code",{children:"sum"}),"."]})," ",n.jsx("code",{children:"main"})," is given: it makes two parts, starts two threads, waits for both and adds the two sums."]}),starter:`import java.util.Scanner;

// Write your part here.


public class Main {
    public static void main(String[] args) throws InterruptedException {
        Scanner sc = new Scanner(System.in);
        System.out.print("n: ");
        int n = sc.nextInt();
        Part a = new Part(1, n / 2);
        Part b = new Part(n / 2 + 1, n);
        Thread t1 = new Thread(a);
        Thread t2 = new Thread(b);
        t1.start();
        t2.start();
        t1.join();
        t2.join();
        System.out.println("First half: " + a.sum);
        System.out.println("Second half: " + b.sum);
        System.out.println("Total: " + (a.sum + b.sum));
    }
}`,tests:[{inputs:["4"],expect:`n: 4
First half: 5
Second half: 25
Total: 30`},{inputs:["5"],hidden:!0},{inputs:["1"],hidden:!0},{inputs:["100"],hidden:!0}],hintCount:2,served:!0,chars:588}},{q:"Program: One donation box, two helpers",program:{kind:"write",id:"t3bDonate",title:"One donation box, two helpers",task:n.jsxs(n.Fragment,{children:[n.jsxs(e,{children:["two helpers put coins into one box at the same time. Write a class ",n.jsx("code",{children:"Box"})," with a private ",n.jsx("code",{children:"total"}),", a ",n.jsx("strong",{children:"synchronized"})," method ",n.jsx("code",{children:"void add(int coin)"})," and ",n.jsx("code",{children:"int getTotal()"}),". Then write ",n.jsx("code",{children:"Helper extends Thread"}),": its constructor takes the box, a coin and how many times, and ",n.jsx("code",{children:"run()"})," adds the coin that many times."]})," ",n.jsx("code",{children:"main"})," is given: both helpers use the same box, and no coin may be lost."]}),starter:`import java.util.Scanner;

// Write your part here.


public class Main {
    public static void main(String[] args) throws InterruptedException {
        Scanner sc = new Scanner(System.in);
        System.out.print("Coins each: ");
        int times = sc.nextInt();
        Box box = new Box();
        Helper a = new Helper(box, 5, times);
        Helper b = new Helper(box, 2, times);
        a.start();
        b.start();
        a.join();
        b.join();
        System.out.println("In the box: " + box.getTotal());
    }
}`,tests:[{inputs:["100"],expect:`Coins each: 100
In the box: 700`},{inputs:["1"],hidden:!0},{inputs:["500"],hidden:!0}],hintCount:2,served:!0,chars:642}},{q:"Program: Three taps, one tank",program:{kind:"write",id:"t3bTank",title:"Three taps, one tank",task:n.jsxs(n.Fragment,{children:[n.jsxs(e,{children:["three taps take water from one tank at the same time. Write a class ",n.jsx("code",{children:"Tank"})," with the private fields ",n.jsx("code",{children:"litres"})," and ",n.jsx("code",{children:"lock"})," (a ",n.jsx("code",{children:"ReentrantLock"}),"), a constructor ",n.jsx("code",{children:"Tank(int litres)"}),", a method ",n.jsx("code",{children:"boolean take(int n)"})," and ",n.jsx("code",{children:"int left()"}),". ",n.jsx("code",{children:"take"})," returns false when fewer than n litres are left; otherwise it takes them and returns true. Check and take must happen under the lock, with ",n.jsx("code",{children:"unlock()"})," in a ",n.jsx("code",{children:"finally"}),"."]})," ",n.jsx("code",{children:"Tap"})," and ",n.jsx("code",{children:"main"})," are given. The tank must never go below 0."]}),starter:`import java.util.Scanner;
import java.util.concurrent.locks.ReentrantLock;

// Write your part here.


class Tap extends Thread {
    Tank tank;
    int got = 0;
    Tap(Tank tank) {
        this.tank = tank;
    }
    @Override
    public void run() {
        for (int i = 1; i <= 10; i++) {
            if (tank.take(3)) got += 3;
        }
    }
}

public class Main {
    public static void main(String[] args) throws InterruptedException {
        Scanner sc = new Scanner(System.in);
        System.out.print("Litres: ");
        int litres = sc.nextInt();
        Tank tank = new Tank(litres);
        Tap[] taps = {new Tap(tank), new Tap(tank), new Tap(tank)};
        for (Tap t : taps) t.start();
        for (Tap t : taps) t.join();
        int total = 0;
        for (Tap t : taps) total += t.got;
        System.out.println("Taken: " + total);
        System.out.println("Left: " + tank.left());
    }
}`,tests:[{inputs:["100"],expect:`Litres: 100
Taken: 90
Left: 10`},{inputs:["20"],hidden:!0},{inputs:["7"],hidden:!0},{inputs:["0"],hidden:!0}],hintCount:2,served:!0,chars:848}},{q:"Program: Counters inside the canteen",program:{kind:"write",id:"t3bCanteen",title:"Counters inside the canteen",task:n.jsxs(n.Fragment,{children:[n.jsxs(e,{children:["write a class ",n.jsx("code",{children:"Canteen"})," with the private field ",n.jsx("code",{children:"plates"})," and a constructor ",n.jsx("code",{children:"Canteen(int plates)"}),". Inside it write two classes. ",n.jsx("code",{children:"Counter"})," is an ",n.jsx("strong",{children:"inner class"})," that implements ",n.jsx("code",{children:"Runnable"}),": its ",n.jsx("code",{children:"run()"})," serves 5 plates, one at a time, and lowers the canteen's private ",n.jsx("code",{children:"plates"})," in a block ",n.jsx("code",{children:"synchronized (Canteen.this)"}),"; it stops at 0. ",n.jsx("code",{children:"Board"})," is a ",n.jsx("strong",{children:"static nested class"})," with a method ",n.jsx("code",{children:"void show(int n)"})," that prints ",n.jsx("code",{children:"Plates left: ..."}),". ",n.jsx("code",{children:"Canteen"})," also needs ",n.jsx("code",{children:"int getPlates()"}),"."]})," ",n.jsx("code",{children:"main"})," is given."]}),starter:`import java.util.Scanner;

// Write your part here.


public class Main {
    public static void main(String[] args) throws InterruptedException {
        Scanner sc = new Scanner(System.in);
        System.out.print("Plates: ");
        int plates = sc.nextInt();
        Canteen c = new Canteen(plates);
        Thread a = new Thread(c.new Counter());
        Thread b = new Thread(c.new Counter());
        a.start();
        b.start();
        a.join();
        b.join();
        Canteen.Board board = new Canteen.Board();
        board.show(c.getPlates());
    }
}`,tests:[{inputs:["20"],expect:`Plates: 20
Plates left: 10`},{inputs:["10"],hidden:!0},{inputs:["7"],hidden:!0},{inputs:["0"],hidden:!0}],hintCount:2,served:!0,chars:682}}];function u(t){return n.jsx(r,{...t,unitId:"UnitT3A_2",crumb:"UNIT III › ASSIGNMENT 2",title:"Assignment 2: Logic and Coding",about:"Syllabus Unit III: trace which method runs, where an exception goes and what threads leave behind, then write ten programs that think: overloads, pay day, your own exceptions, shared adding, locks and inner classes.",minutes:120,quiz:i})}const p=i,m=Object.fromEntries(i.filter(t=>t.program).map(t=>[t.program.id,t.program]));export{m as EXERCISES,p as QUESTIONS,u as default};
