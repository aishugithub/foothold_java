import{j as e,r as g}from"./index-bKGtgwdj.js";import{L as y}from"./Lesson-BnauvtxQ.js";import{C as S,T as u}from"./CodeExercise-Cgpj2cX0.js";import{T as f,a as v,p as b,s as w}from"./lessonBits-BvfSCJfE.js";import{p as n,b as k,n as c,i,C as T,a as j}from"./traceBits-CJXftcqP.js";import"./programs-BSGSBUqq.js";import"./grade-CIlBGfYX.js";const m=[25,38,40,62,75,91];function x(){const[s,d]=g.useState("and"),a=t=>t>=40,o=t=>t>70,l={and:["pass.and(high)",t=>a(t)&&o(t),"Both must say true."],or:["pass.or(high)",t=>a(t)||o(t),"At least one must say true."],negate:["pass.negate()",t=>!a(t),"The opposite."],mix:["pass.and(high.negate())",t=>a(t)&&!o(t),"Passed, but not high."]};return e.jsxs("div",{style:{margin:"6px 0 12px"},children:[e.jsx("div",{style:v,children:`Predicate<Integer> pass = m -> m >= 40;
Predicate<Integer> high = m -> m > 70;`}),e.jsx("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:Object.entries(l).map(([t,[h]])=>e.jsx("button",{onClick:()=>d(t),style:{...b(s===t,u.blue),fontFamily:S},children:h},t))}),e.jsx(j,{label:"marks: the ones that pass this test are lit",items:m,hot:m.map((t,h)=>l[s][1](t)?h:-1)}),e.jsx("div",{style:w,children:l[s][2]})]})}const p=`import java.util.List;
import java.util.function.Consumer;
import java.util.function.Function;
import java.util.function.Predicate;
import java.util.function.Supplier;

public class Main {
    static void show(List<String> names, Predicate<String> test, Function<String, String> change) {
        for (String n : names) {
            if (test.test(n)) {
                System.out.println(change.apply(n));
            }
        }
    }

    public static void main(String[] args) {
        List<String> names = List.of("Asha", "Om", "Ravi", "Meena");
        show(names, n -> n.length() > 3, n -> n.toUpperCase());
        show(names, n -> n.startsWith("R"), n -> "Dr " + n);

        Supplier<String> end = () -> "That is all";
        Consumer<String> shout = t -> System.out.println(t + "!");
        shout.accept(end.get());
    }
}`,I={showNames:{id:"showNames",kind:"type",title:"Which ones, and how?",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," print the names with more than 3 letters in capitals, then the names that begin with R with Dr before them. One method does both. It receives a test and a change, and Java's ready interfaces describe them."]}),show:p,typeLines:[8,10,11,16,18,22],solution:p,tests:[{expect:`ASHA
RAVI
MEENA
Dr Ravi
That is all!`}],requires:[{re:/Predicate\s*<\s*String\s*>/,msg:"The test is a Predicate<String>."},{re:/Function\s*<\s*String\s*,\s*String\s*>/,msg:"The change is a Function<String, String>."}],hints:["The long line: static void show(List<String> names, Predicate<String> test, Function<String, String> change) {","A Predicate is asked with test( ), a Function with apply( ).",'Consumer<String> shout = t -> System.out.println(t + "!");']},ruleTrace:{id:"ruleTrace",kind:"predict",title:"Predict: rules joined together",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," two tests are turned round and joined, two functions run one after the other, and a text is doubled twice. What are the five lines?"]}),code:`import java.util.function.Function;
import java.util.function.Predicate;
import java.util.function.UnaryOperator;

public class Main {
    public static void main(String[] args) {
        Predicate<Integer> even = n -> n % 2 == 0;
        Predicate<Integer> big = n -> n > 10;
        System.out.println(even.test(7) + " " + even.negate().test(7));
        System.out.println(even.and(big).test(8) + " " + even.or(big).test(8));

        Function<String, Integer> size = s -> s.length();
        Function<Integer, Integer> square = n -> n * n;
        System.out.println(size.apply("tea"));
        System.out.println(size.andThen(square).apply("juice"));

        UnaryOperator<String> twice = s -> s + s;
        System.out.println(twice.apply(twice.apply("ha")));
    }
}`,hintCount:3,served:!0},refs:{id:"refs",kind:"modify",title:"Five arrows become five ::",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," can these lambdas be shorter still? Each of the five only calls one method that exists already. Replace every one of them with a method reference. The output stays the same: MANGO, KIWI, 42."]}),starter:`import java.util.ArrayList;
import java.util.List;
import java.util.function.Function;
import java.util.function.Supplier;

public class Main {
    static boolean isShort(String s) {
        return s.length() < 4;
    }

    public static void main(String[] args) {
        Supplier<List<String>> maker = () -> new ArrayList<>();
        List<String> words = maker.get();
        words.addAll(List.of("mango", "fig", "Kiwi", "yam"));

        words.removeIf(w -> isShort(w));
        words.replaceAll(w -> w.toUpperCase());
        words.forEach(w -> System.out.println(w));

        Function<String, Integer> number = s -> Integer.parseInt(s);
        System.out.println(number.apply("41") + 1);
    }
}`,tests:[{expect:`MANGO
KIWI
42`},{hidden:!0,change:[['"fig"','"plum"'],['"41"','"99"']]}],hintCount:3,served:!0},keepChange:{id:"keepChange",kind:"make",title:"Make: your own keep and change",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," can one method choose from any list, and another change any list? Fill in the two loops. ",e.jsx("code",{children:"keep"})," takes the items that pass the rule, ",e.jsx("code",{children:"change"})," takes every item after the rule has changed it. In the next lesson you will meet Java's own version of them."]}),starter:`import java.util.ArrayList;
import java.util.List;
import java.util.function.Function;
import java.util.function.Predicate;

public class Main {
    static <T> List<T> keep(List<T> list, Predicate<T> rule) {
        List<T> out = new ArrayList<>();
        // put in every item that passes the rule
        return out;
    }

    static <T, R> List<R> change(List<T> list, Function<T, R> rule) {
        List<R> out = new ArrayList<>();
        // put in the changed value of every item
        return out;
    }

    public static void main(String[] args) {
        List<Integer> marks = List.of(35, 80, 20, 91);
        System.out.println(keep(marks, m -> m >= 40));
        System.out.println(change(marks, m -> m + 5));

        List<String> names = List.of("Asha", "Om", "Meena");
        System.out.println(keep(names, n -> n.length() > 2));
        System.out.println(change(names, n -> n.length()));
        System.out.println(change(keep(marks, m -> m > 50), m -> "Mark " + m));
    }
}`,tests:[{expect:`[80, 91]
[40, 85, 25, 96]
[Asha, Meena]
[4, 2, 5]
[Mark 80, Mark 91]`},{hidden:!0,probe:'System.out.println(Main.keep(java.util.List.of(1, 2, 3, 4), n -> n % 2 == 0)); System.out.println(Main.change(java.util.List.of("a", "bb"), s -> s + "!")); System.out.println(Main.keep(java.util.List.of(5, 7), n -> n > 9));'}],hintCount:3,served:!0}},r=I,L=[{label:"Four Shapes",kicker:"JAVA.UTIL.FUNCTION",title:"In or out? The four ready-made interfaces",blocks:[n("In the last lesson you wrote `interface Discount` yourself. But rules come in only a few shapes. Something goes in or not, something comes out or not. Java has an interface ready for each:"),e.jsx(f,{head:["Interface","In → out","Its method","Example"],rows:[["Predicate<T>","T → true or false","test","m -> m >= 40"],["Function<T, R>","T → R","apply","s -> s.length()"],["Consumer<T>","T → nothing","accept","s -> System.out.println(s)"],["Supplier<T>","nothing → T","get",'() -> "hello"']]}),n("Which shape does each of these jobs have?"),e.jsx(k,{groups:{p:"Predicate",f:"Function",c:"Consumer",s:"Supplier"},items:[["Is this email address valid?","p","The answer is true or false."],["Turn a student into their marks","f","A Student goes in, an Integer comes out."],["Print a bill","c","Something goes in, nothing comes out."],["Roll a die","s","Nothing goes in, a number comes out."],["Write a line into a file","c","It works, and gives nothing back."],["Rupees to dollars","f","One value becomes another."],["`list.removeIf( ? )`","p","It asks of every item: shall it go?"]]}),c("👯",u.purple,"Relatives you will meet: `BiFunction<T, U, R>` takes two values, `UnaryOperator<T>` is a Function whose result has the same type."),i("Predicate tests, Function changes, Consumer uses, Supplier makes.")]},{label:"Join Them",kicker:"AND, OR, NEGATE, ANDTHEN",title:"Small rules make bigger rules",blocks:[n("A rule stored in a variable can be joined with another. Predicates have `and`, `or` and `negate`:"),e.jsx(x,{}),n("Functions run one after the other with `andThen`: `size.andThen(square)` first takes the length, then squares it."),i("Write small rules with good names, then join them: `pass.and(high.negate())`.")]},{label:"The ::",kicker:"METHOD REFERENCES",title:"When the lambda only passes something on",blocks:[n("Look at `s -> s.length()`. It does nothing but call a method that exists already. Then you may simply **name** the method:"),e.jsx(T,{options:[{label:"String::length",code:`s -> s.length()
String::length`,say:"The value that comes in is the object on which the method is called."},{label:"Integer::parseInt",code:`s -> Integer.parseInt(s)
Integer::parseInt`,say:"A static method. The value that comes in is its argument."},{label:"System.out::println",code:`x -> System.out.println(x)
System.out::println`,say:"A method of one particular object: here System.out."},{label:"ArrayList::new",code:`() -> new ArrayList<>()
ArrayList::new`,say:"A constructor. The word new stands where the method's name would be."},{label:"not possible",err:!0,code:"s -> s.length() + 1",say:"This does more than pass the value on. It stays a lambda."}]}),c("🙅",u.red,"There are no brackets after the name: `String::length`, never `String::length()`. You are pointing at the method, not calling it."),i("`Class::method` is a lambda that only calls that method. If it does more, keep the arrow.")]},{label:"Code It",kicker:"HANDS ON",title:"Tests, changes and names of methods",blocks:[n("Hand over a test and a change, join rules, swap arrows for ::, and write your own keep and change."),r.showNames,r.ruleTrace,r.refs,r.keepChange,i("Next, Lesson 15.6: keep and change are so useful that Java built a whole assembly line from them.")]}],A=[{q:"Which interface fits s -> s.isEmpty()?",options:["Supplier<String>","Consumer<String>","Predicate<String>","Runnable"],served:!0},{q:"Which method does a Function have?",options:["apply","test","accept","get"],served:!0},{q:"x -> Math.abs(x) as a method reference is…",options:["Math.abs()","Math::abs()","abs::Math","Math::abs"],served:!0},{q:"a says true, b says false. What does a.and(b.negate()) say?",options:["false","true","It doesn't compile","null"],served:!0}];function O(s){return e.jsx(y,{...s,unitId:"Unit15_5",crumb:"MODULE 15 › LESSON 15.5",title:"Ready-Made Shapes for Code: Predicate, Function and ::",sections:L,quiz:A,next:{title:"Lesson 15.6: The Assembly Line, Streams",text:"filter, map, sorted: say what you want, not how to loop."}})}export{I as EXERCISES,O as default};
