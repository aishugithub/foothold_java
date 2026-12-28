const e="/foothold_java/assets/output_shot9a-DvwjA5hY.png",t="/foothold_java/assets/output_shot9b-BfbovyMY.png",n="/foothold_java/assets/output_shot10a-r59tJY_R.png",a="/foothold_java/assets/output_shot10b-DaE5xwXq.png",r={LabExp1:{n:1,title:"Decimal to Fraction",aim:"To write a Java program that converts a floating point (decimal) number into its fractional form.",idea:["A decimal with n digits after the point is a fraction over 10 to the power n: 3.125 = 3125/1000.","Dividing the top and the bottom by their greatest common divisor (GCD) gives the lowest terms: 3125/1000 = 25/8.","Euclid's rule finds the GCD: gcd(a, b) = gcd(b, a % b), and gcd(a, 0) = a.","The number is read as text into a BigDecimal, because a double cannot hold values such as 0.1 exactly."],steps:["Ask for a decimal number and read it as text (a String), for example 3.125.","If the text is q, stop the program.","Make a BigDecimal from the text. Its scale n is the number of digits after the point (3.125 has n = 3).","Numerator = the number with the point moved n places to the right (3125). Denominator = 10 to the power n (1000).","Find g, the GCD of the numerator (without its sign) and the denominator, with Euclid's rule: gcd(a, 0) = a, otherwise gcd(a, b) = gcd(b, a % b).","Divide the numerator and the denominator by g, and print the fraction: 3.125 = 25/8.","If the numerator (without its sign) is bigger than the denominator, and the denominator is not 1, also print it as a mixed fraction: whole part = numerator / denominator, remainder = numerator % denominator (3 1/8).","Go back to Step 1. (If the text is not a number, print Invalid number, try again. and go back to Step 1.)"],parts:[{file:"FractionConverter.java",task:"Type the missing lines. Each ✎ line says which step it belongs to.",served:!0,hintCount:4,tests:[{inputs:["0.75","3.125","-2.5","0.333","abc","q"],expect:`Enter a decimal number (q to quit): 0.75
0.75 = 3/4
Enter a decimal number (q to quit): 3.125
3.125 = 25/8
Mixed fraction = 3 1/8
Enter a decimal number (q to quit): -2.5
-2.5 = -5/2
Mixed fraction = -2 1/2
Enter a decimal number (q to quit): 0.333
0.333 = 333/1000
Enter a decimal number (q to quit): abc
Invalid number, try again.
Enter a decimal number (q to quit): q`},{inputs:["2.5","0.04","7","Q"],hidden:!0}]}]},LabExp2:{n:2,title:"Stack: Push and Pop",aim:"To implement the stack operations push and pop in Java.",idea:["A stack is Last In, First Out (LIFO): the element put in last is the first one taken out, like a pile of plates.","Here the stack is an array of fixed size and an int top, the index of the top element. top = -1 means the stack is empty.","Pushing onto a full stack is an overflow; popping from an empty stack is an underflow. Both are checked."],steps:["Make an int array data of size 5 (the capacity) and set top = -1: the stack is empty.","Show the menu 1. Push 2. Pop 3. Display 4. Exit, and read the choice.","Push: if top = capacity - 1, print Stack Overflow. Otherwise add 1 to top and store the value at data[top].","Pop: if top = -1, print Stack Underflow. Otherwise print data[top] and then subtract 1 from top.","Display: print data[top], data[top - 1], ... down to data[0], so the top comes first.","Repeat from Step 2 until the choice is 4 (Exit)."],anyOrder:[[3,4,5]],parts:[{file:"StackDemo.java",task:"Type the missing lines. The program is a menu: when you run it, type a choice (and a value to push) and press Enter, one at a time.",served:!0,hintCount:3,tests:[{inputs:["1","10","1","20","1","30","3","2","3","2","2","2","3","4"],expect:`1. Push 2. Pop 3. Display 4. Exit
Enter your choice: 1
Enter the element: 10
10 pushed into the stack
1. Push 2. Pop 3. Display 4. Exit
Enter your choice: 1
Enter the element: 20
20 pushed into the stack
1. Push 2. Pop 3. Display 4. Exit
Enter your choice: 1
Enter the element: 30
30 pushed into the stack
1. Push 2. Pop 3. Display 4. Exit
Enter your choice: 3
Stack (top to bottom): 30 20 10
1. Push 2. Pop 3. Display 4. Exit
Enter your choice: 2
30 popped from the stack
1. Push 2. Pop 3. Display 4. Exit
Enter your choice: 3
Stack (top to bottom): 20 10
1. Push 2. Pop 3. Display 4. Exit
Enter your choice: 2
20 popped from the stack
1. Push 2. Pop 3. Display 4. Exit
Enter your choice: 2
10 popped from the stack
1. Push 2. Pop 3. Display 4. Exit
Enter your choice: 2
Stack Underflow! The stack is empty
1. Push 2. Pop 3. Display 4. Exit
Enter your choice: 3
Stack is empty
1. Push 2. Pop 3. Display 4. Exit
Enter your choice: 4
Exiting`},{inputs:["1","1","1","2","1","3","1","4","1","5","1","6","3","9","4"],hidden:!0}]}]},LabExp3:{n:3,title:"IntegerList: sort, max, min, sum, avg",aim:"To implement an IntegerList class in Java with the methods sort(), max(), min(), sum() and avg().",idea:["The class IntegerList keeps its numbers in an ArrayList<Integer> and offers methods that work on them.","sort() uses bubble sort: compare neighbours and swap them when they are in the wrong order; after n - 1 passes the list is sorted.","avg() casts the sum to double before dividing, so 39.5 does not become 39."],steps:["Make an empty IntegerList (it keeps the numbers in an ArrayList<Integer>).","Read n, then read n integers and add each one to the list with add().","Print the list as it was typed.","Sort the list with bubble sort (for n - 1 passes, compare each element with the next one and swap them if the first is bigger), then print it again.","Find the largest and the smallest: start with the first element, walk through the list and keep any bigger (or smaller) one. Print both.","Add up all the elements for the sum; the average is (double) sum / the number of elements. Print both, the average with 2 decimals."],parts:[{file:"IntegerListDemo.java",task:"Type the missing lines. When you run it, type n, press Enter, then type the numbers on one line.",served:!0,hintCount:3,tests:[{inputs:["6","45 12 78 34 9 56"],expect:`Enter the number of elements: 6
Enter 6 integers: 45 12 78 34 9 56
Original list: [45, 12, 78, 34, 9, 56]
Sorted list: [9, 12, 34, 45, 56, 78]
Maximum: 78
Minimum: 9
Sum: 234
Average: 39.00`},{inputs:["4","-3 10 0 7"],hidden:!0}]}]},LabExp4:{n:4,title:"Cricket Player: toString and equals",aim:"To create a CricketPlayer class with the properties name, age, total runs, total boundaries and team name, and to override the toString() and equals() methods.",idea:["Every class comes from Object, which already has toString() and equals().","Object's toString() prints the class name and a hash code (CricketPlayer@1b6d3586). Overriding it prints the player in words.","Object's equals() is the same as ==: it is true only for the very same object. Overriding it compares the data.","Whenever equals() is overridden, hashCode() must be too, so that equal objects give equal hash codes."],steps:["Give CricketPlayer five private fields (name, age, totalRuns, totalBoundaries, teamName) and a constructor that copies its parameters into them.","Override toString() so it returns all five values in one readable line.","Override equals(Object obj). First: if obj is this very object, return true.","Next: if obj is null, or of a different class, return false.","Otherwise cast obj to CricketPlayer and return true only if every field matches (numbers with ==, Strings with equals()).","Override hashCode() so equal players give equal hash codes: add up the hash codes of name and teamName and the three numbers.","In main, make p1 and p2 with the same data and p3 with different data. Print all three, then print p1 == p2, p1.equals(p2) and p1.equals(p3)."],anyOrder:[[2,6]],parts:[{file:"CricketPlayerDemo.java",task:"Type the missing lines, then compare == with equals() in the output.",served:!0,hintCount:3,tests:[{expect:`Player 1: Arjun Kumar, Age 27, Runs 5420, Boundaries 610, Team Chennai Kings
Player 2: Arjun Kumar, Age 27, Runs 5420, Boundaries 610, Team Chennai Kings
Player 3: Vikram Rao, Age 31, Runs 7815, Boundaries 842, Team Mumbai Stars
p1 == p2: false
p1.equals(p2): true
p1.equals(p3): false
Same hash code: true`},{label:"Hidden test: other players",hidden:!0,checkClass:`public static void main(String[] args) {
        CricketPlayer a = new CricketPlayer("Meena", 22, 100, 9, "Kovai");
        CricketPlayer b = new CricketPlayer("Meena", 22, 100, 9, "Kovai");
        CricketPlayer c = new CricketPlayer("Meena", 22, 100, 9, "Salem");
        CricketPlayer d = new CricketPlayer("Meena", 23, 100, 9, "Kovai");
        System.out.println(a);
        System.out.println(a.equals(b) + " " + a.equals(c) + " " + a.equals(d) + " " + a.equals(null) + " " + a.equals("Meena") + " " + (a.hashCode() == b.hashCode()));
    }`}]}]},LabExp5:{n:5,title:"Two Threads: Thread and Runnable",aim:"To create one thread using the Thread class that prints the numbers from 1 to 100, and another thread using the Runnable interface that prints the numbers from 100 to 1.",idea:["A thread is a separate path of execution inside one program.","Way 1: extend Thread and override run(). Way 2: implement Runnable and hand the object to new Thread(...).","start() makes the new thread, which then calls run(). Calling run() yourself is just a normal method call: no new thread.","join() makes main wait until a thread has finished. Which thread prints first is up to the scheduler, so the order of the two counts can change from run to run."],steps:["Write a class IncreasingThread that extends Thread; its run() prints the numbers 1 to 100.","Write a class DecreasingTask that implements Runnable; its run() prints the numbers 100 down to 1.","In main, make t1 = new IncreasingThread() and t2 = new Thread(new DecreasingTask()): a Runnable needs a Thread to run it.","Start both threads with start().","Call t1.join() and t2.join(): main waits here until both threads have finished.","Print Both threads have finished."],anyOrder:[[1,2]],parts:[{file:"ThreadDemo.java",task:"Type the missing lines. The output has 201 lines; the two counts may come in either order, or mixed.",expectNote:"100 lines Thread class: 1 ... Thread class: 100, and 100 lines Runnable class: 100 ... Runnable class: 1 (the two may mix), then Both threads have finished. as the last line.",timeoutMs:1e4,served:!0,hintCount:3,tests:[{label:"Both threads"}]}]},LabExp6:{n:6,title:"Student to File and Back",aim:"To create a Student class and store its object in a file, and to write another Java program that reads the object back from the file and displays its properties.",idea:["Serialization turns an object into a stream of bytes, so it can be saved in a file. Deserialization turns the bytes back into an object.","A class whose objects are saved must implement java.io.Serializable. It has no methods: it only marks the class as allowed.","ObjectOutputStream.writeObject() writes the object; ObjectInputStream.readObject() reads it back as an Object, which is cast to Student.","serialVersionUID is the class's version number. Both programs must use the same Student class, or Java refuses to read the file.","Here the file lives in your browser, and stays there between runs, just as a file stays on a lab computer's disk."],steps:["Write the class Student (roll number, name, department, CGPA) that implements Serializable, with a display() method that prints the four values.","WriteStudent: read the roll number, name, department and CGPA, and make a Student object from them.",'WriteStudent: open an ObjectOutputStream on a new FileOutputStream("student.dat") and save the object with writeObject().',"Run WriteStudent. The file student.dat now holds the object.",'ReadStudent (a second program): open an ObjectInputStream on a FileInputStream("student.dat") and read the object back with readObject().',"ReadStudent: cast what readObject() returns to Student, then call display()."],parts:[{file:"WriteStudent.java",task:"Program 1 of 2. Type the missing lines, run it, and it stores the student in student.dat.",served:!0,hintCount:3,tests:[{inputs:["101","Priya Sharma","CSE","8.75"],setup:{code:'public class FhClear { public static void main(String[] a) { new java.io.File("student.dat").delete(); } }'},expect:`Enter roll number: 101
Enter name: Priya Sharma
Enter department: CSE
Enter CGPA: 8.75
Student object stored in student.dat`,after:{code:`class Student implements java.io.Serializable {
    private static final long serialVersionUID = 1L;
    private int rollNo;
    private String name;
    private String department;
    private double cgpa;
    Student(int r, String n, String d, double c) { rollNo = r; name = n; department = d; cgpa = c; }
    public String toString() { return rollNo + " | " + name + " | " + department + " | " + cgpa; }
}
public class FhRead {
    public static void main(String[] a) throws Exception {
        try (java.io.ObjectInputStream i = new java.io.ObjectInputStream(new java.io.FileInputStream("student.dat"))) {
            System.out.println(i.readObject());
        }
    }
}`}},{inputs:["202","Kavin Raj","ECE","9.1"],hidden:!0,setup:{code:'public class FhClear { public static void main(String[] a) { new java.io.File("student.dat").delete(); } }'},after:{code:`class Student implements java.io.Serializable {
    private static final long serialVersionUID = 1L;
    private int rollNo;
    private String name;
    private String department;
    private double cgpa;
    Student(int r, String n, String d, double c) { rollNo = r; name = n; department = d; cgpa = c; }
    public String toString() { return rollNo + " | " + name + " | " + department + " | " + cgpa; }
}
public class FhRead {
    public static void main(String[] a) throws Exception {
        try (java.io.ObjectInputStream i = new java.io.ObjectInputStream(new java.io.FileInputStream("student.dat"))) {
            System.out.println(i.readObject());
        }
    }
}`}},{inputs:["101","Priya Sharma","CSE","8.75"],label:"Example student saved",hidden:!0,setup:{code:'public class FhClear { public static void main(String[] a) { new java.io.File("student.dat").delete(); } }'},after:{code:`class Student implements java.io.Serializable {
    private static final long serialVersionUID = 1L;
    private int rollNo;
    private String name;
    private String department;
    private double cgpa;
    Student(int r, String n, String d, double c) { rollNo = r; name = n; department = d; cgpa = c; }
    public String toString() { return rollNo + " | " + name + " | " + department + " | " + cgpa; }
}
public class FhRead {
    public static void main(String[] a) throws Exception {
        try (java.io.ObjectInputStream i = new java.io.ObjectInputStream(new java.io.FileInputStream("student.dat"))) {
            System.out.println(i.readObject());
        }
    }
}`}}]},{file:"ReadStudent.java",task:"Program 2 of 2. It reads student.dat, which program 1 wrote, and displays the student. Run program 1 first.",served:!0,hintCount:2,tests:[{setup:{code:`class Student implements java.io.Serializable {
    private static final long serialVersionUID = 1L;
    private int rollNo;
    private String name;
    private String department;
    private double cgpa;
    Student(int r, String n, String d, double c) { rollNo = r; name = n; department = d; cgpa = c; }
    public String toString() { return rollNo + " | " + name + " | " + department + " | " + cgpa; }
}
public class FhWrite {
    public static void main(String[] a) throws Exception {
        java.io.File f = new java.io.File("student.dat");
        f.delete();
        try (java.io.ObjectOutputStream o = new java.io.ObjectOutputStream(new java.io.FileOutputStream(f))) {
            o.writeObject(new Student(101, "Priya Sharma", "CSE", 8.75));
        }
    }
}`},expect:`Student object read from student.dat
Roll No: 101
Name: Priya Sharma
Department: CSE
CGPA: 8.75`},{hidden:!0,setup:{code:`class Student implements java.io.Serializable {
    private static final long serialVersionUID = 1L;
    private int rollNo;
    private String name;
    private String department;
    private double cgpa;
    Student(int r, String n, String d, double c) { rollNo = r; name = n; department = d; cgpa = c; }
    public String toString() { return rollNo + " | " + name + " | " + department + " | " + cgpa; }
}
public class FhWrite {
    public static void main(String[] a) throws Exception {
        java.io.File f = new java.io.File("student.dat");
        f.delete();
        try (java.io.ObjectOutputStream o = new java.io.ObjectOutputStream(new java.io.FileOutputStream(f))) {
            o.writeObject(new Student(303, "Divya N", "MECH", 7.4));
        }
    }
}`}},{label:"Example student read",hidden:!0,setup:{code:`class Student implements java.io.Serializable {
    private static final long serialVersionUID = 1L;
    private int rollNo;
    private String name;
    private String department;
    private double cgpa;
    Student(int r, String n, String d, double c) { rollNo = r; name = n; department = d; cgpa = c; }
    public String toString() { return rollNo + " | " + name + " | " + department + " | " + cgpa; }
}
public class FhWrite {
    public static void main(String[] a) throws Exception {
        java.io.File f = new java.io.File("student.dat");
        f.delete();
        try (java.io.ObjectOutputStream o = new java.io.ObjectOutputStream(new java.io.FileOutputStream(f))) {
            o.writeObject(new Student(101, "Priya Sharma", "CSE", 8.75));
        }
    }
}`}}]}]},LabExp7:{n:7,title:"Thread Synchronisation",aim:"To write a Java program to implement synchronisation in a thread.",idea:["When two threads change the same variable at the same time, updates can be lost. This is a race condition.","count++ is really three steps: read count, add 1, write it back. If the other thread runs between the read and the write, its update is overwritten.","A synchronized method locks the object: while one thread runs it, any other thread that calls a synchronized method on the same object waits.","Here two threads each add 1 to a shared counter 10000 times. Thread.yield() between the read and the write lets the other thread in, so the race is easy to see.","The job the threads do is a class of its own, CountTask, that implements Runnable: both threads are given the same task, so they share its counter."],steps:["Write an abstract class Counter with an int count = 0 and an abstract method increment().","UnsafeCounter: increment() copies count into temp, calls Thread.yield(), then sets count = temp + 1. It is NOT synchronized.","SafeCounter: the same three lines, but the method is declared synchronized.","Write a class CountTask that implements Runnable: it keeps the counter it is given, and its run() calls counter.increment() 10000 times.","runTwoThreads(counter): make one CountTask for the counter, start two threads with that same task, join() both, and return counter.count.","Print the expected count 20000, then the final count of an UnsafeCounter and of a SafeCounter."],anyOrder:[[2,3]],parts:[{file:"SynchronizationDemo.java",task:"Type the missing lines, then compare the two counts. Without synchronisation the count is less than 20000, and it can change from run to run.",expectNote:"Expected final count: 20000, then Without synchronisation: (a number below 20000), then With synchronized method: 20000.",timeoutMs:15e3,served:!0,hintCount:3,tests:[{label:"Counts"}]}]},LabExp8:{n:8,title:"Shallow and Deep Cloning",aim:"To write a Java program to perform shallow and deep cloning of objects.",idea:["Cloning makes a copy of an object. A class must implement Cloneable to use Object's clone(); otherwise clone() throws CloneNotSupportedException.","A shallow copy (what super.clone() does) copies each field. A field that refers to another object is copied as a reference, so the original and the copy share that inner object.","A deep copy also clones the inner objects, so the copy is fully independent: changing one does not change the other."],steps:["Write the class Address (city, pincode) that implements Cloneable and overrides clone() to return super.clone().","Write the class Employee (id, name, address) that implements Cloneable.","shallowClone(): return (Employee) super.clone(). The copy gets the same Address object as the original.","deepClone(): copy = (Employee) super.clone(); then copy.address = (Address) address.clone(), so the copy gets its own Address. Return copy.","In main, make the original Employee and its shallow and deep copies, and print all three.","Change the original's name and city, then print all three again: the shallow copy shows the new city, the deep copy keeps the old one."],parts:[{file:"CloneDemo.java",task:"Type the missing lines, then read the second block of output: which copy changed with the original?",served:!0,hintCount:3,tests:[{expect:`Before modification
Original: Employee [id=101, name=Ravi, address=Trichy - 620015]
Shallow: Employee [id=101, name=Ravi, address=Trichy - 620015]
Deep: Employee [id=101, name=Ravi, address=Trichy - 620015]
After modifying the original
Original: Employee [id=101, name=Kumar, address=Chennai - 620015]
Shallow: Employee [id=101, name=Ravi, address=Chennai - 620015]
Deep: Employee [id=101, name=Ravi, address=Trichy - 620015]`},{label:"Hidden test: shared or own Address",hidden:!0,checkClass:`public static void main(String[] args) throws Exception {
        Employee e = new Employee(7, "Asha", new Address("Madurai", "625001"));
        Employee s = e.shallowClone();
        Employee d = e.deepClone();
        System.out.println((s != e) + " " + (s.address == e.address) + " " + (d != e) + " " + (d.address != e.address) + " " + d.address.city);
    }`}]}]},LabExp9:{n:9,title:"Currency Converter (GUI)",aim:"To write a GUI based Java program to convert an amount from one currency to another.",idea:["Swing builds windows from components: a JTextField for the amount, two JComboBox lists for the currencies, a JButton and a JLabel for the result.","Layout managers place them: GridLayout makes a grid of equal cells, BorderLayout puts parts at CENTER, NORTH, SOUTH and so on.","Clicking the button makes an ActionEvent. The object registered with addActionListener() handles it in actionPerformed().","Rupees are the base: result = amount x (value of 1 from-currency in INR) / (value of 1 to-currency in INR). The rates are fixed sample values, not live rates."],steps:["Make a class CurrencyConverter that extends JPanel and implements ActionListener, with a text field for the amount, two combo boxes (from and to), a Convert button and a result label.","In the constructor, lay them out: a 4 x 2 GridLayout form in the CENTER and the result label at the SOUTH (BorderLayout). Register the panel with the button: addActionListener(this).","In actionPerformed(), read the amount from the text field with Double.parseDouble().","Convert through rupees: result = amount x rate of the from currency / rate of the to currency.","Show the result in the label in green, for example 100.00 USD = 8350.00 INR. If the amount is not a number, show Please enter a valid amount in red.","In main(), make a JFrame, add the panel, pack() the frame and make it visible."],parts:[{file:"CurrencyConverter.java",gui:!0,task:"Type the missing lines and press Run: your window opens below. Try it, then Check: the checker types amounts into your panel and clicks Convert.",images:[{src:e,caption:"(a) The window when it opens"},{src:t,caption:"(b) Amount 100, from USD to INR, after Convert"}],timeoutMs:2e4,served:!0,hintCount:5,tests:[{label:"Convert 100 USD to INR, then a wrong amount",checkClass:`static String colour(java.awt.Color c) {
        if (c.equals(new java.awt.Color(0, 100, 0))) return "green";
        if (c.equals(java.awt.Color.RED)) return "red";
        return "colour " + c.getRed() + "," + c.getGreen() + "," + c.getBlue();
    }
    static void convert(CurrencyConverter c, String amount, int from, int to) {
        c.amountField.setText(amount);
        c.fromBox.setSelectedIndex(from);
        c.toBox.setSelectedIndex(to);
        c.convertButton.doClick();
        System.out.println(c.resultLabel.getText() + " (" + colour(c.resultLabel.getForeground()) + ")");
    }
    public static void main(String[] args) {
        CurrencyConverter c = new CurrencyConverter();
        System.out.println("Before: " + c.resultLabel.getText() + ", To = " + c.toBox.getSelectedItem());
        convert(c, "100", 1, 0);
        convert(c, "abc", 1, 0);
    }`,expect:`Before: Result will be shown here, To = USD
100.00 USD = 8350.00 INR (green)
Please enter a valid amount (red)`},{label:"Hidden test: other currencies",hidden:!0,checkClass:`static void convert(CurrencyConverter c, String amount, int from, int to) {
        c.amountField.setText(amount);
        c.fromBox.setSelectedIndex(from);
        c.toBox.setSelectedIndex(to);
        c.convertButton.doClick();
        System.out.println(c.resultLabel.getText());
    }
    public static void main(String[] args) {
        CurrencyConverter c = new CurrencyConverter();
        convert(c, "500", 0, 2);
        convert(c, "2", 3, 4);
        convert(c, " 12.5 ", 5, 1);
    }`}]}]},LabExp10:{n:10,title:"Fonts and Colours (GUI)",aim:"To write a GUI based Java program that incorporates fonts and colors in an application.",idea:['A Font has a name, a style and a size: new Font("Serif", Font.BOLD, 24). Serif, SansSerif, Monospaced and Dialog exist on every Java platform.',"Styles combine with the bitwise OR operator: Font.BOLD | Font.ITALIC.","A Color is a constant such as Color.RED, or red, green and blue values: new Color(0, 128, 0).","setFont(), setForeground() and setBackground() apply them. A JLabel shows its background only after setOpaque(true)."],steps:["Make a class FontColorDemo that extends JPanel and implements ActionListener, with a sample JLabel and lists of font names, sizes, text colours and background colours.","Put the controls on the panel (combo boxes for font, size, text colour and background; Bold and Italic check boxes), and make the label opaque with setOpaque(true).","Register the same listener (this) with every control.","applyChanges(): start with style = Font.PLAIN, and add Font.BOLD and Font.ITALIC with | when their boxes are ticked.","Make new Font(name, style, size) from the chosen items and set it on the label; set the label's text and background colours to the chosen ones.","actionPerformed() calls applyChanges(). In main(), make a JFrame, add the panel, pack() it and make it visible."],parts:[{file:"FontColorDemo.java",gui:!0,task:"Type the missing lines and press Run: your window opens below. Change the font, size and colours, then Check: the checker changes them too.",images:[{src:n,caption:"(a) The window when it opens"},{src:a,caption:"(b) Serif, 24, Bold and Italic, text Blue, background Yellow"}],timeoutMs:2e4,served:!0,hintCount:5,tests:[{label:"Serif 24, bold italic, blue on yellow",checkClass:`static String rgb(java.awt.Color c) { return c.getRed() + "," + c.getGreen() + "," + c.getBlue(); }
    static void show(FontColorDemo p) {
        java.awt.Font f = p.sample.getFont();
        String st = (f.isBold() ? "bold " : "") + (f.isItalic() ? "italic " : "") + (f.getStyle() == 0 ? "plain " : "");
        System.out.println(f.getName() + " " + st + f.getSize() + ", text " + rgb(p.sample.getForeground()) + ", background " + rgb(p.sample.getBackground()) + ", opaque " + p.sample.isOpaque());
    }
    public static void main(String[] args) {
        FontColorDemo p = new FontColorDemo();
        show(p);
        p.sizeBox.setSelectedIndex(3);
        p.boldBox.doClick();
        p.italicBox.doClick();
        p.colorBox.setSelectedIndex(2);
        p.bgBox.setSelectedIndex(1);
        show(p);
    }`,expect:`Serif plain 12, text 0,0,0, background 255,255,255, opaque true
Serif bold italic 24, text 0,0,255, background 255,255,0, opaque true`},{label:"Hidden test: other choices",hidden:!0,checkClass:`static String rgb(java.awt.Color c) { return c.getRed() + "," + c.getGreen() + "," + c.getBlue(); }
    static void show(FontColorDemo p) {
        java.awt.Font f = p.sample.getFont();
        String st = (f.isBold() ? "bold " : "") + (f.isItalic() ? "italic " : "") + (f.getStyle() == 0 ? "plain " : "");
        System.out.println(f.getName() + " " + st + f.getSize() + ", text " + rgb(p.sample.getForeground()) + ", background " + rgb(p.sample.getBackground()));
    }
    public static void main(String[] args) {
        FontColorDemo p = new FontColorDemo();
        p.fontBox.setSelectedIndex(2);
        p.sizeBox.setSelectedIndex(4);
        p.boldBox.doClick();
        p.colorBox.setSelectedIndex(3);
        p.bgBox.setSelectedIndex(4);
        show(p);
        p.boldBox.doClick();
        show(p);
    }`}]}]}},i=Object.keys(r);export{r as EXPERIMENTS,i as LAB_IDS};
