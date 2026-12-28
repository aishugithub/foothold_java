import{j as e,r as y}from"./index-bKGtgwdj.js";import{L as w}from"./Lesson-BnauvtxQ.js";import{T as i,C as b}from"./CodeExercise-Cgpj2cX0.js";import{T as x,p as c,s as S}from"./lessonBits-BvfSCJfE.js";import{p as r,C as k,i as o,S as T,n as j,b as v,a as h}from"./traceBits-CJXftcqP.js";import"./programs-BSGSBUqq.js";import"./grade-CIlBGfYX.js";const u=[35,80,20,91,80,55],d={filter:["filter(m -> m >= 40)",t=>t.filter(s=>s>=40)],map:["map(m -> m + 5)",t=>t.map(s=>s+5)],distinct:["distinct()",t=>[...new Set(t)]],sorted:["sorted()",t=>[...t].sort((s,n)=>s-n)],limit:["limit(2)",t=>t.slice(0,2)]};function A(){const[t,s]=y.useState(["filter","map"]);let n=u;const f=t.map(a=>(n=d[a][1](n),[a,n]));return e.jsxs("div",{style:{margin:"6px 0 12px"},children:[e.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:[Object.entries(d).map(([a,[m]])=>e.jsxs("button",{disabled:t.length>=6,onClick:()=>s([...t,a]),style:{...c(!1,i.blue),fontFamily:b},children:["+ ",m]},a)),e.jsx("button",{onClick:()=>s(t.slice(0,-1)),style:c(!1,i.red),children:"Take the last away"})]}),e.jsx(h,{label:"marks.stream()",items:u}),f.map(([a,m],g)=>e.jsx(h,{label:`.${d[a][0]}`,items:m,col:i.purple},g)),e.jsx(h,{label:".toList()",items:n,col:i.green}),e.jsxs("div",{style:S,children:["Try the same stages in another order: ",e.jsx("code",{children:"limit(2)"})," before ",e.jsx("code",{children:"sorted()"}),", and after it. The order matters."]})]})}const p=`import java.util.List;

public class Main {
    static boolean passed(int m) {
        return m >= 40;
    }

    public static void main(String[] args) {
        List<Integer> marks = List.of(35, 80, 20, 91, 80, 55);

        List<Integer> result = marks.stream()
            .filter(m -> m >= 40)
            .map(m -> m + 5)
            .sorted()
            .toList();
        System.out.println(result);

        long n = marks.stream().filter(Main::passed).count();
        System.out.println(n + " passed");
        System.out.println("The list is as before: " + marks);
    }
}`,L={marksStream:{id:"marksStream",kind:"type",title:"Your first assembly line",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," take the marks from 40 up, add 5 grace marks to each, and put them in order. How many passed, and has the old list changed? No loop, no ",e.jsx("code",{children:"if"}),", no new ArrayList."]}),show:p,typeLines:[11,12,13,15,16,18,21],solution:p,tests:[{expect:`[60, 85, 85, 96]
4 passed
The list is as before: [35, 80, 20, 91, 80, 55]`}],requires:[{re:/\.\s*filter\s*\(/,msg:"Choose the marks with filter."},{re:/\.\s*map\s*\(/,msg:"Add the grace marks with map."}],hints:["The first line has no ; at the end, because the chain goes on: List<Integer> result = marks.stream()","Each stage begins with a dot: .filter(m -> m >= 40)","count() gives a long: long n = marks.stream().filter(Main::passed).count();"]},lazyTrace:{id:"lazyTrace",kind:"predict",title:"Predict: how much work does a stream do?",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," the filter tells you each time it looks at a number. When does it begin, and does it look at all four? The answer surprises most people. What are the four lines?"]}),code:`import java.util.List;
import java.util.stream.Stream;

public class Main {
    public static void main(String[] args) {
        List<Integer> list = List.of(1, 2, 3, 4);
        Stream<Integer> s = list.stream()
            .filter(x -> {
                System.out.println("look at " + x);
                return x % 2 == 0;
            })
            .map(x -> x * 10);
        System.out.println("ready");
        s.limit(1).forEach(x -> System.out.println("got " + x));
    }
}`,hintCount:3,served:!0},fixTwice:{id:"fixTwice",kind:"fix",title:"Bug: the stream that was used up",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," how many names have more than 2 letters, and which are they? The program counts them, then crashes with IllegalStateException. A stream can be used only ",e.jsx("strong",{children:"once"}),". If you need the result twice, keep a list."]}),starter:`import java.util.List;
import java.util.stream.Stream;

public class Main {
    public static void main(String[] args) {
        List<String> names = List.of("Asha", "Om", "Ravi", "Meena");
        Stream<String> longNames = names.stream().filter(n -> n.length() > 2);
        System.out.println("How many: " + longNames.count());
        longNames.forEach(System.out::println);
    }
}`,tests:[{expect:`How many: 3
Asha
Ravi
Meena`},{hidden:!0,change:[['"Asha", "Om", "Ravi", "Meena"','"Jo", "Om", "Zoya"']]}],hintCount:3,served:!0},wordStream:{id:"wordStream",kind:"make",title:"Make: the first three long words",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," which are the first three words of a text in alphabetical order, if only words with more than 3 letters count, capital letters don't matter, and no word comes twice? Put the stages in the right order. When you run it, type ",e.jsx("code",{children:"Tea and coffee and more Coffee with SUGAR"}),"."]}),starter:`import java.util.Arrays;
import java.util.List;
import java.util.Scanner;

public class Main {
    static List<String> best(String text) {
        return Arrays.stream(text.split(" "))
            // your stages here
            .toList();
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Text: ");
        System.out.println(best(sc.nextLine()));
    }
}`,tests:[{inputs:["Tea and coffee and more Coffee with SUGAR"],expect:`Text: Tea and coffee and more Coffee with SUGAR
[coffee, more, sugar]`},{inputs:["zebra Apple APPLE mango kiwi fig"],hidden:!0}],hintCount:3,served:!0}},l=L,E=[{label:"The Assembly Line",kicker:"WHAT, NOT HOW",title:"The same job, told in two ways",blocks:[r("Marks from 40 up, 5 grace marks added, in order. Here is the job as you would have written it until now, and as a **stream**:"),e.jsx(k,{options:[{label:"with a loop",code:`List<Integer> result = new ArrayList<>();
for (int m : marks) {
    if (m >= 40) {
        result.add(m + 5);
    }
}
Collections.sort(result);`,say:"You say **how**: make a list, walk, ask, add, sort. The reader must find out what it is all for."},{label:"with a stream",code:`List<Integer> result = marks.stream()
    .filter(m -> m >= 40)
    .map(m -> m + 5)
    .sorted()
    .toList();`,say:"You say **what**: choose, change, order, collect. Each line is one step, and it reads like the sentence above."}]}),r("Think of a belt in a factory. The marks lie on it. At each station something happens to them. Build your own belt:"),e.jsx(A,{}),o("`filter` chooses, `map` changes, `sorted` orders, `toList` packs up the result.")]},{label:"Three Parts",kicker:"SOURCE, STAGES, END",title:"Start it, shape it, finish it",blocks:[e.jsx(x,{head:["Part","Examples","How many"],rows:[["source","list.stream()  Arrays.stream(array)  Stream.of(1, 2)  IntStream.rangeClosed(1, 10)","one"],["stages","filter  map  sorted  distinct  limit  skip","none or many; each gives a stream again"],["end","toList  forEach  count  collect  findFirst  anyMatch","exactly one"]]}),r("Without an end, nothing happens at all. A stream is **lazy**: it works only when somebody asks for the result, and only as much as is needed. Follow the numbers:"),e.jsx(T,{code:`List.of(1, 2, 3, 4).stream()
    .filter(x -> x % 2 == 0)
    .map(x -> x * 10)
    .limit(1)
    .forEach(System.out::println);`,steps:[{line:[1,2,3,4],boxes:[{label:"source",items:[1,2,3,4]}],say:"The belt is built. It stands still."},{line:5,boxes:[{label:"source",items:[1,2,3,4]}],say:"`forEach` is an end. It asks: give me one! Now the belt starts."},{line:2,boxes:[{label:"source",items:[1,2,3,4],hot:[0]}],say:"1 comes to the filter. It's odd, so it falls off the belt."},{line:2,boxes:[{label:"source",items:[1,2,3,4],hot:[1]}],say:"2 comes to the filter. It may stay."},{line:3,boxes:[{label:"on the belt",items:[20],hot:[0],col:i.purple}],say:"The same 2 goes on at once to map and becomes 20. Nobody waits for the others."},{line:5,boxes:[{label:"arrived",items:[20],col:i.green}],out:"20",say:"`limit(1)` has what it wants and stops the belt. 3 and 4 were never looked at."}]}),j("♻️",i.red,"A stream can be used **once**. After its end it is closed, and using it again throws IllegalStateException. The list is still there, so start a new one with `list.stream()`."),o("Source, stages, one end. No end, no work. And the original list never changes.")]},{label:"Which Stage?",kicker:"CHOOSE",title:"Filter or map?",blocks:[r("Beginners mix these up. **filter** needs a question (a Predicate) and leaves the items as they are. **map** needs a change (a Function), and as many items come out as went in."),e.jsx(v,{groups:{f:"filter",m:"map",d:"distinct",l:"limit"},items:[["Only students from Vellore","f","A question: from Vellore?"],["From students to their names","m","Each student becomes a String."],["The top 3 of a sorted list","l","Cut it off after three."],["Every city once","d","Drop the duplicates."],["Prices with 18% tax","m","Each price becomes another price."],["No empty lines","f","`filter(s -> !s.isEmpty())`"]]}),o("Fewer items? `filter`. Other items? `map`.")]},{label:"Code It",kicker:"HANDS ON",title:"Belts of your own",blocks:[r("Build a first line, find out how lazy it is, repair one that was used twice, and find the first three long words."),l.marksStream,l.lazyTrace,l.fixTwice,l.wordStream,o("Next, Lesson 15.7: the belt can end in a sum, an average, a sentence or a map of groups.")]}],C=[{q:"list.stream().map(x -> x + 1); What does this line do?",options:["Adds 1 to every item of the list","Prints the new values","Nothing: there is no end","Doesn't compile"],served:!0},{q:"8 names go into filter(n -> n.length() > 3). How many come out?",options:["At most 8","Always 8","Always 3","At least 4"],served:!0},{q:"A list of 5 students goes through map(Student::name). What comes out?",options:["5 students","1 String","5 characters","5 Strings"],served:!0},{q:"You need the three smallest numbers. Which order is right?",options:["limit(3).sorted()","sorted().limit(3)","Both are the same","map(3).sorted()"],served:!0}];function H(t){return e.jsx(w,{...t,unitId:"Unit15_6",crumb:"MODULE 15 › LESSON 15.6",title:"The Assembly Line: Streams",sections:E,quiz:C,next:{title:"Lesson 15.7: From Stream to Answer, Collecting",text:"Average, topper, and a list for each section: one line each."}})}export{L as EXERCISES,H as default};
