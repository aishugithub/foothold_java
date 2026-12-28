import{j as n}from"./index-bKGtgwdj.js";import{A as s}from"./AssignmentShell-BKKUvytB.js";import"./Lesson-BnauvtxQ.js";import"./CodeExercise-Cgpj2cX0.js";import"./grade-CIlBGfYX.js";import"./programs-BSGSBUqq.js";import"./TestShell-CRXFZ9eh.js";const e=({children:t})=>n.jsxs(n.Fragment,{children:[n.jsx("strong",{children:"The question:"})," ",t]}),i=[{q:"What does this print?",code:`class Num {
    static int add(int a, int b) {
        a = a + b;
        return a;
    }
}
// in main:
int a = 3, b = 4;
int c = Num.add(a, b);
System.out.println(a + " " + c);`,options:["3 3","3 7","7 3","7 7"]},{q:"What does this print?",code:`class Step {
    int n = 2;
    int next() {
        n = n * 2;
        return n;
    }
}
// in main:
Step s = new Step();
int x = s.next() + s.next();
System.out.println(x);`,options:["12","16","6","8"]},{q:"What does this print?",code:`class Bag {
    int items;
    Bag(int items) {
        items = items + 1;
    }
}
// in main:
Bag b = new Bag(6);
System.out.println(b.items);`,options:["0","1","6","7"]},{q:"What does this print?",code:`class Pot {
    int plants;
    Pot(int p) { plants = p; }
}
// in main:
Pot a = new Pot(1);
Pot b = new Pot(5);
a = b;
b.plants = 8;
System.out.println(a.plants + " " + b.plants);`,options:["1 8","5 8","8 5","8 8"]},{q:"What does this print?",code:`class Game {
    static int best = 0;
    int score;
    void play(int s) {
        score = score + s;
        if (score > best) best = score;
    }
}
// in main:
Game a = new Game();
Game b = new Game();
a.play(30);
b.play(20);
b.play(25);
System.out.println(a.score + " " + b.score + " " + Game.best);`,options:["30 25 30","30 45 30","30 45 45","75 75 75"]},{q:"What does this print?",code:`class Safe {
    private int coins = 10;
    int take(int n) {
        if (n > coins) n = coins;
        coins = coins - n;
        return n;
    }
}
// in main:
Safe s = new Safe();
System.out.print(s.take(7) + " ");
System.out.print(s.take(7) + " ");
System.out.println(s.take(7));`,options:["7 0 0","7 3 0","7 3 7","7 7 7"]},{q:"What does this print?",code:`class Plant {
    Plant() { System.out.print("seed "); }
    void grow() { System.out.print("leaf "); }
}
class Rose extends Plant {
    Rose() { System.out.print("bud "); }
    void grow() {
        super.grow();
        System.out.print("flower ");
    }
}
// in main:
Rose r = new Rose();
r.grow();`,options:["bud leaf flower","bud seed leaf flower","seed bud flower","seed bud leaf flower"]},{q:"What does this print?",code:`class Tea {
    int cost() { return 10; }
    int bill(int cups) { return cups * cost(); }
}
class GingerTea extends Tea {
    int cost() { return 15; }
}
// in main:
Tea t = new GingerTea();
System.out.println(t.bill(4));`,options:["150","40","60","Compile error"]},{q:"What does this print?",code:`abstract class Level {
    int points = 0;
    abstract int bonus();
    void clear() { points = points + 10 + bonus(); }
}
class Easy extends Level {
    int bonus() { return 0; }
}
class Hard extends Level {
    int bonus() { return points + 5; }
}
// in main:
Level a = new Easy();
Level b = new Hard();
a.clear(); a.clear();
b.clear(); b.clear();
System.out.println(a.points + " " + b.points);`,options:["0 15","20 30","20 40","20 45"]},{q:"What does this print?",code:`interface Rule { boolean ok(int n); }
class Even implements Rule {
    public boolean ok(int n) { return n % 2 == 0; }
}
class Big implements Rule {
    public boolean ok(int n) { return n > 50; }
}
// in main:
Rule[] rules = { new Even(), new Big() };
int[] nums = { 60, 51, 8, 72 };
int count = 0;
for (int n : nums) {
    boolean all = true;
    for (Rule r : rules) {
        if (!r.ok(n)) all = false;
    }
    if (all) count++;
}
System.out.println(count);`,options:["1","2","3","4"]},{q:"Program: Total, best and result of three marks",program:{kind:"write",id:"a2Exam",title:"Total, best and result of three marks",task:n.jsxs(n.Fragment,{children:[n.jsx(e,{children:"write a class Exam that works out everything about three marks."})," The constructor ",n.jsx("code",{children:"Exam(int a, int b, int c)"})," keeps the marks in fields. ",n.jsx("code",{children:"int total()"})," adds them, ",n.jsx("code",{children:"int best()"})," returns the highest, and ",n.jsx("code",{children:"String result()"})," returns ",n.jsx("code",{children:"Pass"})," only if every mark is 40 or more, otherwise ",n.jsx("code",{children:"Fail"}),"."]}),starter:`import java.util.Scanner;

// Write your code here, above class Main. main is ready: do not change it.


public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Mark 1: ");
        int x = sc.nextInt();
        System.out.print("Mark 2: ");
        int y = sc.nextInt();
        System.out.print("Mark 3: ");
        int z = sc.nextInt();
        Exam e = new Exam(x, y, z);
        System.out.println("Total: " + e.total());
        System.out.println("Best: " + e.best());
        System.out.println("Result: " + e.result());
    }
}`,tests:[{inputs:["55","72","61"],expect:`Mark 1: 55
Mark 2: 72
Mark 3: 61
Total: 188
Best: 72
Result: Pass`},{inputs:["90","39","95"],hidden:!0},{inputs:["40","40","40"],hidden:!0},{inputs:["35","50","88"],hidden:!0}],hintCount:2,served:!0,chars:606}},{q:"Program: The cash machine",program:{kind:"write",id:"a2Atm",title:"The cash machine",task:n.jsxs(n.Fragment,{children:[n.jsx(e,{children:"write a class Atm that pays out only when the PIN is right and there is enough money."})," It has ",n.jsx("code",{children:"private int balance = 1000"})," and ",n.jsx("code",{children:"private int pin = 2468"}),". The method ",n.jsx("code",{children:"String withdraw(int p, int amount)"})," returns ",n.jsx("code",{children:"Wrong PIN"}),", or ",n.jsx("code",{children:"Not enough money"}),", or it takes the money out and returns ",n.jsx("code",{children:"Take your cash"}),". Check the PIN first. ",n.jsx("code",{children:"int getBalance()"})," returns the balance."]}),starter:`import java.util.Scanner;

// Write your code here, above class Main. main is ready: do not change it.


public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Atm m = new Atm();
        System.out.print("PIN: ");
        int p = sc.nextInt();
        System.out.print("Amount: ");
        int amount = sc.nextInt();
        System.out.println(m.withdraw(p, amount));
        System.out.println("Balance: " + m.getBalance());
    }
}`,tests:[{inputs:["2468","300"],expect:`PIN: 2468
Amount: 300
Take your cash
Balance: 700`},{inputs:["1111","300"],hidden:!0},{inputs:["2468","1500"],hidden:!0},{inputs:["2468","1000"],hidden:!0},{inputs:["1111","5000"],hidden:!0}],hintCount:2,served:!0,chars:531}},{q:"Program: All the primes up to n",program:{kind:"write",id:"a2Primes",title:"All the primes up to n",task:n.jsxs(n.Fragment,{children:[n.jsx(e,{children:"print every prime number from 2 to n on one line, using a method that tests one number."})," Write a class Num with ",n.jsx("code",{children:"static boolean isPrime(int n)"}),". main is ready: it calls ",n.jsx("code",{children:"Num.isPrime(i)"})," for every i and prints the ones that pass, each with a space after it, and then their count."]}),starter:`import java.util.Scanner;

// Write your code here, above class Main. main is ready: do not change it.


public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Up to: ");
        int n = sc.nextInt();
        int count = 0;
        for (int i = 2; i <= n; i++) {
            if (Num.isPrime(i)) {
                System.out.print(i + " ");
                count++;
            }
        }
        System.out.println();
        System.out.println("Count: " + count);
    }
}`,tests:[{inputs:["20"],expect:`Up to: 20
2 3 5 7 11 13 17 19
Count: 8`},{inputs:["2"],hidden:!0},{inputs:["1"],hidden:!0},{inputs:["50"],hidden:!0}],hintCount:2,served:!0,chars:407}},{q:"Program: The scoreboard that remembers",program:{kind:"write",id:"a2Runs",title:"The scoreboard that remembers",task:n.jsxs(n.Fragment,{children:[n.jsx(e,{children:"write a class Scoreboard that remembers what it was told, ball after ball."})," Fields: ",n.jsx("code",{children:"runs"}),", ",n.jsx("code",{children:"balls"})," and ",n.jsx("code",{children:"sixes"}),", all starting at 0. ",n.jsx("code",{children:"void ball(int r)"})," adds r to runs, counts the ball, and counts a six when r is 6. ",n.jsx("code",{children:"double rate()"})," returns the runs per ball with the decimal part, and 0 when no ball has been bowled."]}),starter:`import java.util.Scanner;

// Write your code here, above class Main. main is ready: do not change it.


public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Scoreboard s = new Scoreboard();
        System.out.print("Balls: ");
        int n = sc.nextInt();
        for (int i = 1; i <= n; i++) {
            System.out.print("Runs: ");
            s.ball(sc.nextInt());
        }
        System.out.println("Total: " + s.runs + " in " + s.balls);
        System.out.println("Sixes: " + s.sixes);
        System.out.println("Rate: " + s.rate());
    }
}`,tests:[{inputs:["4","1","6","0","4"],expect:`Balls: 4
Runs: 1
Runs: 6
Runs: 0
Runs: 4
Total: 11 in 4
Sixes: 1
Rate: 2.75`},{inputs:["0"],hidden:!0},{inputs:["2","6","6"],hidden:!0},{inputs:["3","1","1","0"],hidden:!0}],hintCount:2,served:!0,chars:534}},{q:"Program: Book a cab, not a constructor",program:{kind:"write",id:"a2Cab",title:"Book a cab, not a constructor",task:n.jsxs(n.Fragment,{children:[n.jsx(e,{children:"write a class Cab whose objects can be made only by its factory methods."})," Private fields: ",n.jsx("code",{children:"type"})," (String), ",n.jsx("code",{children:"start"})," and ",n.jsx("code",{children:"perKm"})," (int). The constructor is ",n.jsx("code",{children:"private"}),". ",n.jsx("code",{children:"static Cab mini()"})," makes a Mini that starts at Rs 50 and costs 12 per km; ",n.jsx("code",{children:"static Cab suv()"})," makes an SUV that starts at Rs 100 and costs 20 per km. ",n.jsx("code",{children:"void bill(int km)"})," prints, for example, ",n.jsx("code",{children:"Mini for 5 km: Rs 110"}),"."]}),starter:`import java.util.Scanner;

// Write your code here, above class Main. main is ready: do not change it.


public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Kilometres: ");
        int km = sc.nextInt();
        Cab a = Cab.mini();
        Cab b = Cab.suv();
        a.bill(km);
        b.bill(km);
    }
}`,tests:[{inputs:["5"],expect:`Kilometres: 5
Mini for 5 km: Rs 110
SUV for 5 km: Rs 200`},{inputs:["0"],hidden:!0},{inputs:["18"],hidden:!0}],hintCount:2,served:!0,chars:527}},{q:"Program: Double the copy, not the original",program:{kind:"write",id:"a2Recipe",title:"Double the copy, not the original",task:n.jsxs(n.Fragment,{children:[n.jsx(e,{children:"a cook wants a recipe for twice as many people, but the original must stay as it is."})," Write a class Recipe with ",n.jsx("code",{children:"String dish"}),", ",n.jsx("code",{children:"int people"})," and ",n.jsx("code",{children:"int rice"})," (grams), a constructor for all three, a copy constructor ",n.jsx("code",{children:"Recipe(Recipe r)"}),", a method ",n.jsx("code",{children:"void doubleIt()"})," that doubles people and rice, and ",n.jsx("code",{children:"void show()"})," that prints ",n.jsx("code",{children:"Pulao for 2: 300 g rice"}),"."]}),starter:`import java.util.Scanner;

// Write your code here, above class Main. main is ready: do not change it.


public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Dish: ");
        String dish = sc.nextLine();
        System.out.print("People: ");
        int people = sc.nextInt();
        System.out.print("Rice: ");
        int rice = sc.nextInt();
        Recipe small = new Recipe(dish, people, rice);
        Recipe big = new Recipe(small);
        big.doubleIt();
        small.show();
        big.show();
    }
}`,tests:[{inputs:["Pulao","2","300"],expect:`Dish: Pulao
People: 2
Rice: 300
Pulao for 2: 300 g rice
Pulao for 4: 600 g rice`},{inputs:["Kheer","5","250"],hidden:!0},{inputs:["Lemon Rice","1","90"],hidden:!0}],hintCount:2,served:!0,chars:676}},{q:"Program: Three generations of parcels",program:{kind:"write",id:"a2Parcel",title:"Three generations of parcels",task:n.jsxs(n.Fragment,{children:[n.jsx(e,{children:"write three classes in a chain, where each adds its own charge to its parent's."})," ",n.jsx("code",{children:"Parcel(int kg)"})," has ",n.jsx("code",{children:"int cost()"}),": 20 rupees per kg. ",n.jsx("code",{children:"FastParcel extends Parcel"}),": the parent's cost plus 50. ",n.jsx("code",{children:"GlassParcel extends FastParcel"}),": the parent's cost plus 30. Use ",n.jsx("code",{children:"super.cost()"}),", so that 20 and 50 are each written only once."]}),starter:`import java.util.Scanner;

// Write your code here, above class Main. main is ready: do not change it.


public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Weight: ");
        int kg = sc.nextInt();
        Parcel a = new Parcel(kg);
        Parcel b = new FastParcel(kg);
        Parcel c = new GlassParcel(kg);
        System.out.println("Normal: " + a.cost());
        System.out.println("Fast: " + b.cost());
        System.out.println("Glass: " + c.cost());
    }
}`,tests:[{inputs:["4"],expect:`Weight: 4
Normal: 80
Fast: 130
Glass: 160`},{inputs:["1"],hidden:!0},{inputs:["10"],hidden:!0}],hintCount:2,served:!0,chars:603}},{q:"Program: One pay day, many kinds of worker",program:{kind:"write",id:"a2Wages",title:"One pay day, many kinds of worker",task:n.jsxs(n.Fragment,{children:[n.jsx(e,{children:"pay out one day's wages to different workers with a single loop."})," ",n.jsx("code",{children:"Worker(String name, int hours)"})," has ",n.jsx("code",{children:"int wage()"}),": 100 per hour. ",n.jsx("code",{children:"Driver extends Worker"})," gets 200 more for the vehicle. ",n.jsx("code",{children:"Cook extends Worker"})," gets double pay for every hour above 8. main is ready: it keeps them in a ",n.jsx("code",{children:"Worker[]"})," and adds up the wages."]}),starter:`import java.util.Scanner;

// Write your code here, above class Main. main is ready: do not change it.


public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Helper hours: ");
        int h = sc.nextInt();
        System.out.print("Driver hours: ");
        int d = sc.nextInt();
        System.out.print("Cook hours: ");
        int c = sc.nextInt();
        Worker[] team = { new Worker("Ravi", h), new Driver("Mani", d), new Cook("Devi", c) };
        int total = 0;
        for (Worker w : team) {
            System.out.println(w.name + ": " + w.wage());
            total = total + w.wage();
        }
        System.out.println("Total: " + total);
    }
}`,tests:[{inputs:["8","8","10"],expect:`Helper hours: 8
Driver hours: 8
Cook hours: 10
Ravi: 800
Mani: 1000
Devi: 1200
Total: 3000`},{inputs:["5","5","8"],hidden:!0},{inputs:["9","0","9"],hidden:!0},{inputs:["1","2","3"],hidden:!0}],hintCount:2,served:!0,chars:822}},{q:"Program: A plan with one step missing",program:{kind:"write",id:"a2Plan",title:"A plan with one step missing",task:n.jsxs(n.Fragment,{children:[n.jsx(e,{children:"a gym has two plans that differ only in the price per month."})," ",n.jsx("code",{children:"abstract class Plan"})," has ",n.jsx("code",{children:"int months"}),", a constructor, ",n.jsx("code",{children:"abstract int perMonth()"})," and a complete method ",n.jsx("code",{children:"int total()"}),": months x perMonth(), and one month is free when months is 12 or more. ",n.jsx("code",{children:"StudentPlan"})," costs 400 per month and ",n.jsx("code",{children:"OfficePlan"})," 700. Write the free-month rule only once, in Plan."]}),starter:`import java.util.Scanner;

// Write your code here, above class Main. main is ready: do not change it.


public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Months: ");
        int m = sc.nextInt();
        Plan a = new StudentPlan(m);
        Plan b = new OfficePlan(m);
        System.out.println("Student plan: " + a.total());
        System.out.println("Office plan: " + b.total());
    }
}`,tests:[{inputs:["3"],expect:`Months: 3
Student plan: 1200
Office plan: 2100`},{inputs:["12"],hidden:!0},{inputs:["11"],hidden:!0},{inputs:["24"],hidden:!0}],hintCount:2,served:!0,chars:631}},{q:"Program: The cheapest offer wins",program:{kind:"write",id:"a2Offer",title:"The cheapest offer wins",task:n.jsxs(n.Fragment,{children:[n.jsx(e,{children:"a shop has several offers, and the customer should always get the best one."})," ",n.jsx("code",{children:"interface Offer"})," promises ",n.jsx("code",{children:"int apply(int price)"}),". ",n.jsx("code",{children:"PercentOffer(int percent)"})," takes that many percent off (work out price x percent / 100 in ints). ",n.jsx("code",{children:"FlatOffer(int off)"})," takes a fixed amount off, but the price never goes below 0. main is ready: it tries every offer in an ",n.jsx("code",{children:"Offer[]"})," and keeps the lowest price."]}),starter:`import java.util.Scanner;

// Write your code here, above class Main. main is ready: do not change it.


public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Price: ");
        int price = sc.nextInt();
        Offer[] offers = { new PercentOffer(10), new FlatOffer(150) };
        int best = price;
        for (Offer o : offers) {
            int now = o.apply(price);
            System.out.println("Offer gives " + now);
            if (now < best) best = now;
        }
        System.out.println("You pay " + best);
    }
}`,tests:[{inputs:["1000"],expect:`Price: 1000
Offer gives 900
Offer gives 850
You pay 850`},{inputs:["2000"],hidden:!0},{inputs:["100"],hidden:!0},{inputs:["1500"],hidden:!0}],hintCount:2,served:!0,chars:676}}];function h(t){return n.jsx(s,{...t,unitId:"UnitT2A_2",crumb:"UNIT II › ASSIGNMENT 2",title:"Assignment 2: Logic and Coding",about:"Syllabus Unit II (Modules 8 and 9): follow objects the way Java does, then write ten programs that think: marks, a cash machine, primes, a scoreboard, cabs, copies, parcels, wages, plans and offers. In every program main is ready for you: you write the classes above it.",minutes:120,quiz:i})}const p=i,m=Object.fromEntries(i.filter(t=>t.program).map(t=>[t.program.id,t.program]));export{m as EXERCISES,p as QUESTIONS,h as default};
