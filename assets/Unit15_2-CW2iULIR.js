import{j as e,r as m}from"./index-bKGtgwdj.js";import{L as p}from"./Lesson-BnauvtxQ.js";import{C as g,T as c}from"./CodeExercise-Cgpj2cX0.js";import{T as f,a as S,r as L,p as y}from"./lessonBits-BvfSCJfE.js";import{p as n,C as o,i as s,n as E,t as w}from"./traceBits-CJXftcqP.js";import"./programs-BSGSBUqq.js";import"./grade-CIlBGfYX.js";const r=[["RED",30,"#d33"],["GREEN",25,"#2a9d4a"],["YELLOW",5,"#e0a800"]];function v(){const[t,h]=m.useState(0),[u,d]=r[t];return e.jsxs("div",{style:{...L,alignItems:"center"},children:[e.jsx("div",{style:{background:"#26303d",borderRadius:14,padding:10,display:"grid",gap:8},children:[0,2,1].map(a=>e.jsx("div",{style:{width:38,height:38,borderRadius:"50%",background:a===t?r[a][2]:"#465261"}},a))}),e.jsxs("div",{style:{flex:"1 1 260px"},children:[e.jsx("div",{style:w(!1),children:`light            ${u}
light.ordinal()  ${t}
light.seconds()  ${d}
light == Light.RED   ${t===0}`}),e.jsx("button",{onClick:()=>h((t+1)%3),style:{...y(!0,c.green),fontFamily:g},children:"light = light.next()"})]})]})}const l=`enum Size {
    SMALL(15), MEDIUM(20), LARGE(28);

    private final int price;

    Size(int price) {
        this.price = price;
    }

    int price() {
        return price;
    }
}

public class Main {
    public static void main(String[] args) {
        for (Size s : Size.values()) {
            System.out.println(s + " costs " + s.price());
        }

        Size mine = Size.LARGE;
        if (mine == Size.LARGE) {
            System.out.println("That is a lot of coffee");
        }
        int bill = 2 * mine.price() + Size.SMALL.price();
        System.out.println("Bill: " + bill);
    }
}`,x={cups:{id:"cups",kind:"type",title:"Three sizes, each with a price",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," coffee comes in three sizes: SMALL for 15, MEDIUM for 20, LARGE for 28. Print the price list, then the bill for two large and one small. No other size may exist, and a typing mistake must not compile."]}),show:l,typeLines:[1,2,6,16,17,21],solution:l,tests:[{expect:`SMALL costs 15
MEDIUM costs 20
LARGE costs 28
That is a lot of coffee
Bill: 71`}],requires:[{re:/enum\s+Size/,msg:"Size is an enum."},{re:/Size\s*\.\s*values\s*\(\s*\)/,msg:"Loop over all sizes with Size.values()."}],hints:["enum Size {  and then the constants, each with its price: SMALL(15), MEDIUM(20), LARGE(28);","The constructor has no public before it: Size(int price) {","Size.values() is an array of all three."]},dayTrace:{id:"dayTrace",kind:"predict",title:"Predict: a week of constants",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," the program finds WED by its name and asks for its place, its plan and its neighbours. What are the five lines?"]}),code:`enum Day { MON, TUE, WED, THU, FRI, SAT, SUN }

public class Main {
    static String plan(Day d) {
        return switch (d) {
            case SAT, SUN -> "sleep";
            case FRI -> "test";
            default -> "class";
        };
    }

    public static void main(String[] args) {
        Day d = Day.valueOf("WED");
        System.out.println(d + " " + d.ordinal());
        System.out.println(Day.values().length);
        System.out.println(plan(d) + " " + plan(Day.SUN));
        System.out.println(d.compareTo(Day.FRI) < 0);
        System.out.println(d == Day.values()[2]);
    }
}`,hintCount:3,served:!0},fixLevel:{id:"fixLevel",kind:"fix",title:"Bug: high is not HIGH",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," the user types a volume: low, medium or high, in small letters. The program should print ",e.jsx("code",{children:"Volume is HIGH"}),". But ",e.jsx("code",{children:"valueOf"})," wants the exact name and throws IllegalArgumentException. When you run it, type ",e.jsx("code",{children:"high"}),"."]}),starter:`import java.util.Scanner;

enum Level { LOW, MEDIUM, HIGH }

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Volume: ");
        String word = sc.next();
        Level level = Level.valueOf(word);
        System.out.println("Volume is " + level);
        if (level == Level.HIGH) {
            System.out.println("Think of the neighbours");
        }
    }
}`,tests:[{inputs:["high"],expect:`Volume: high
Volume is HIGH
Think of the neighbours`},{inputs:["Low"],hidden:!0}],hintCount:2,served:!0},light:{id:"light",kind:"make",title:"Make: a traffic light that knows what comes next",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," which light comes after this one? RED is followed by GREEN, GREEN by YELLOW, YELLOW by RED again. Write the method ",e.jsx("code",{children:"next()"})," inside the enum. main then shows when each light goes on."]}),starter:`enum Light {
    RED(30), GREEN(25), YELLOW(5);

    private final int seconds;

    Light(int seconds) {
        this.seconds = seconds;
    }

    int seconds() {
        return seconds;
    }

    Light next() {
        return this;   // which light comes after this one?
    }
}

public class Main {
    public static void main(String[] args) {
        Light now = Light.RED;
        int time = 0;
        for (int i = 1; i <= 5; i++) {
            System.out.println(time + "s " + now);
            time = time + now.seconds();
            now = now.next();
        }
        System.out.println("Then " + now);
    }
}`,tests:[{expect:`0s RED
30s GREEN
55s YELLOW
60s RED
90s GREEN
Then YELLOW`},{hidden:!0,probe:'for (Light x : Light.values()) System.out.println(x + " then " + x.next() + " then " + x.next().next());'}],hintCount:3,served:!0}},i=x,b=[{label:"The Need",kicker:'"LRAGE" COMPILES',title:"When a String allows too much",blocks:[n("A coffee is small, medium or large. How do you store that? Three attempts:"),e.jsx(o,{options:[{label:"a String",err:!0,code:`String size = "Lrage";
if (size.equals("Large")) { ... }`,out:"no error, no coffee",say:"Any text will do for Java, mistakes included. Nobody warns you."},{label:"a number",err:!0,code:"int size = 7;      // 1 small, 2 medium, 3 large",out:"no error either",say:"What is size 7? And who remembers what 2 meant?"},{label:"an enum",code:`enum Size { SMALL, MEDIUM, LARGE }

Size size = Size.LARGE;
size = Size.LRAGE;`,out:"error: LRAGE cannot be resolved",say:"Only three values exist. The compiler finds the mistake while you type."}]}),n("**enum** is short for enumeration, a list of names. Days, months, directions, card suits, order states: whenever you can write down **all** the values, use an enum."),s("An enum is a type with a fixed list of values. By custom they are written in CAPITALS.")]},{label:"What You Get",kicker:"VALUES, VALUEOF, ORDINAL",title:"Loops, comparisons and switch",blocks:[n("Every enum comes with a few tools of its own:"),e.jsx(f,{head:["Call","Result","Meaning"],rows:[["Size.values()","[SMALL, MEDIUM, LARGE]","an array of all constants, for a loop"],['Size.valueOf("LARGE")',"LARGE","from text to constant; the name must fit exactly"],["s.name()",'"LARGE"',"from constant to text"],["s.ordinal()","2","its place in the list, counted from 0"],["s == Size.LARGE","true","== is right here: each constant exists only once"]]}),n("Enums and `switch` are good friends. Modern Java has a shorter switch with an **arrow**. It needs no `break`, and it can give a value back:"),e.jsx(o,{options:[{label:"the switch you know",code:`String plan;
switch (day) {
    case SAT:
    case SUN:
        plan = "sleep";
        break;
    default:
        plan = "class";
}`,say:"Forget one break, and it falls through into the next case (Lesson 6.2)."},{label:"with arrows (since Java 14)",code:`String plan = switch (day) {
    case SAT, SUN -> "sleep";
    default -> "class";
};`,say:"Each arrow does one thing and stops. The whole switch is a value, so a `;` ends the line."}]}),s("`values()` for loops, `==` for comparing, and the arrow switch for a decision.")]},{label:"With Data",kicker:"AN ENUM IS A CLASS",title:"Constants that carry something",blocks:[n("In Java an enum is a real class, and each constant is one object of it. So a constant can have fields, a constructor and methods:"),e.jsx("div",{style:S,children:`enum Light {
    RED(30), GREEN(25), YELLOW(5);      // three objects, made once

    private final int seconds;

    Light(int seconds) {                // called for each constant
        this.seconds = seconds;
    }

    int seconds() { return seconds; }
    Light next() { ... }
}`}),e.jsx(v,{}),E("🔒",c.purple,"Nobody can write `new Light(99)`. The constructor of an enum is always private, so there will never be a fourth light."),s("Put the data that belongs to a constant into the constant: `LARGE(28)`. Then you need no if-chain to look up a price.")]},{label:"Code It",kicker:"HANDS ON",title:"Cups, days and lights",blocks:[n("Sell coffee in three sizes, trace a week, forgive small letters, and run a traffic light."),i.cups,i.dayTrace,i.fixLevel,i.light,s("Next, Lesson 15.3: a whole class in one line.")]}],A=[{q:"When is an enum the right choice?",options:["When you know all the possible values","When the values are numbers","When there are more than 100 values","When the user may add new values"],served:!0},{q:"enum Dir { NORTH, EAST, SOUTH, WEST }. What is Dir.SOUTH.ordinal()?",options:["3",'"SOUTH"',"2","1"],served:!0},{q:"How do you compare two enum values?",options:["Only with equals","With compareTo and a cast","You can't","With =="],served:!0},{q:'What does Size.valueOf("large") do if the constant is LARGE?',options:["Gives LARGE","Throws IllegalArgumentException","Gives null","Adds a new constant"],served:!0}];function O(t){return e.jsx(p,{...t,unitId:"Unit15_2",crumb:"MODULE 15 › LESSON 15.2",title:"Only These Values: Enums",sections:b,quiz:A,next:{title:"Lesson 15.3: A Class in One Line, Records",text:"Constructor, getters, equals, hashCode and toString. You write none of them."}})}export{x as EXERCISES,O as default};
