import{j as e,r as w}from"./index-bKGtgwdj.js";import{L as x}from"./Lesson-BnauvtxQ.js";import{C as T,T as i}from"./CodeExercise-Cgpj2cX0.js";import{T as v,p as g,s as k,S as j}from"./lessonBits-BvfSCJfE.js";import{p as h,n as y,i as c,C as A,f as C,a as p,t as H}from"./traceBits-CJXftcqP.js";import"./programs-BSGSBUqq.js";import"./grade-CIlBGfYX.js";const b=["Ravi","Asha","Ravi"];function q(){const[t,d]=w.useState(b),[a,l]=w.useState("Meena"),r=[...new Set(t)],n=t[t.length-1],o=t.indexOf(n)!==t.length-1,u=()=>{const s=a.trim();s&&t.length<14&&d([...t,s])};return e.jsxs("div",{style:{margin:"6px 0 12px"},children:[e.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap",alignItems:"center"},children:[e.jsx("input",{"aria-label":"A name",value:a,maxLength:12,onChange:s=>l(s.target.value),onKeyDown:s=>s.key==="Enter"&&u(),style:{...C,width:130}}),e.jsx("button",{onClick:u,style:{...g(!0,i.green),fontFamily:T},children:"add(name)"}),["Asha","Ravi","Zoya"].map(s=>e.jsx("button",{onClick:()=>l(s),style:g(a===s,i.blue),children:s},s)),e.jsx("button",{onClick:()=>d(b),style:g(!1),children:"Reset"})]}),e.jsx(p,{label:"ArrayList: everything, in the order it came",items:t,hot:[t.length-1]}),e.jsx(p,{label:"LinkedHashSet: each name once, in the order it came",items:r,hot:[r.indexOf(n)],col:i.purple}),e.jsx(p,{label:"TreeSet: each name once, sorted",items:[...r].sort(),hot:[[...r].sort().indexOf(n)],col:i.green}),e.jsx("div",{style:H(o),children:`set.add("${n}") gives ${!o}${o?"   (an equal one was already in it)":"   (it was new)"}`}),e.jsxs("div",{style:k,children:["A plain ",e.jsx("code",{children:"HashSet"})," holds the same names as the LinkedHashSet, but in no order you can count on."]})]})}const m=[10,20,30,40];function R(){const[t,d]=w.useState(25),a=n=>n.length?n[0]:null,l=[...m].reverse(),r=[["lower",a(l.filter(n=>n<t)),"smaller than"],["floor",a(l.filter(n=>n<=t)),"smaller than or equal to"],["ceiling",a(m.filter(n=>n>=t)),"larger than or equal to"],["higher",a(m.filter(n=>n>t)),"larger than"]];return e.jsxs("div",{style:{margin:"6px 0 12px"},children:[e.jsx(p,{label:"TreeSet<Integer> t",items:m,col:i.green}),e.jsx(j,{label:"x",value:t,min:5,max:45,step:5,onChange:d}),e.jsx(v,{head:["Call","Answer","In words"],rows:r.map(([n,o,u])=>[`t.${n}(${t})`,String(o),`the nearest item ${u} ${t}${o===null?": there is none, so null":""}`])})]})}const f=`import java.util.HashSet;
import java.util.Set;
import java.util.TreeSet;

public class Main {
    public static void main(String[] args) {
        String[] visits = {"Ravi", "Asha", "Ravi", "Meena", "Asha"};
        Set<String> seen = new HashSet<>();
        for (String v : visits) {
            if (!seen.add(v)) {
                System.out.println(v + " came again");
            }
        }
        System.out.println("Different people: " + seen.size());

        TreeSet<String> sorted = new TreeSet<>(seen);
        System.out.println(sorted);
        System.out.println("First in the list: " + sorted.first());
    }
}`,L={gate:{id:"gate",kind:"type",title:"Who came again?",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," the gate register has five entries, but some people came twice. Who came again, how many different people came, and what is the list in alphabetical order?"]}),show:f,typeLines:[6,8,10,16,18],solution:f,tests:[{expect:`Ravi came again
Asha came again
Different people: 3
[Asha, Meena, Ravi]
First in the list: Asha`}],requires:[{re:/new\s+HashSet\s*</,msg:"Keep the names you have seen in a HashSet."},{re:/new\s+TreeSet\s*</,msg:"Sort them with a TreeSet."}],hints:["Set<String> seen = new HashSet<>();","seen.add(v) gives false when v is already in the set:  if (!seen.add(v)) {","new TreeSet<>(seen) takes all the names over and keeps them sorted."]},treeTrace:{id:"treeTrace",kind:"predict",title:"Predict: a set that sorts itself",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," a TreeSet starts with 40, 10 and 30. Two numbers are added, then it is asked for its ends and for some neighbours. What are the five lines?"]}),code:`import java.util.List;
import java.util.TreeSet;

public class Main {
    public static void main(String[] args) {
        TreeSet<Integer> t = new TreeSet<>(List.of(40, 10, 30));
        System.out.println(t.add(20) + " " + t.add(10));
        System.out.println(t);
        System.out.println(t.first() + " " + t.last());
        System.out.println(t.higher(20) + " " + t.lower(10));
        System.out.println(t.headSet(30));
    }
}`,hintCount:3,served:!0},fixTwins:{id:"fixTwins",kind:"fix",title:"Bug: Asha is counted twice",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," how many different students are present? Two entries have roll number 7, so the answer is ",e.jsx("code",{children:"Present: 2"}),". The program prints 3, although ",e.jsx("code",{children:"equals"})," is right. A HashSet looks at ",e.jsx("code",{children:"hashCode()"})," first. Add the missing method."]}),starter:`import java.util.HashSet;
import java.util.Set;

class Student {
    int roll;
    String name;

    Student(int roll, String name) {
        this.roll = roll;
        this.name = name;
    }

    public boolean equals(Object other) {
        Student s = (Student) other;
        return roll == s.roll;
    }
}

public class Main {
    public static void main(String[] args) {
        Set<Student> present = new HashSet<>();
        present.add(new Student(7, "Asha"));
        present.add(new Student(12, "Ravi"));
        present.add(new Student(7, "Asha"));
        System.out.println("Present: " + present.size());
    }
}`,tests:[{expect:"Present: 2"},{hidden:!0,probe:`java.util.Set<Student> s = new java.util.HashSet<>();
s.add(new Student(3, "Om")); s.add(new Student(4, "Zoya")); s.add(new Student(3, "Om")); s.add(new Student(5, "Jo")); s.add(new Student(4, "Zoya"));
System.out.println(s.size()); System.out.println(s.contains(new Student(5, "Jo")));`}],hintCount:3,served:!0},clubs:{id:"clubs",kind:"make",title:"Make: two clubs",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," who is in both clubs, who is in at least one, and who is only in the music club? The first line you type holds the music club, the second the chess club. When you run it, type ",e.jsx("code",{children:"Asha Ravi Meena"}),", then ",e.jsx("code",{children:"Ravi Kiran"}),". The three missing lines are the set operations from mathematics."]}),starter:`import java.util.Scanner;
import java.util.Set;
import java.util.TreeSet;

public class Main {
    static Set<String> read(Scanner sc) {
        Set<String> names = new TreeSet<>();
        for (String s : sc.nextLine().split(" ")) {
            names.add(s);
        }
        return names;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Music: ");
        Set<String> music = read(sc);
        System.out.print("Chess: ");
        Set<String> chess = read(sc);

        Set<String> both = new TreeSet<>(music);
        // keep only the names that are in chess too
        Set<String> all = new TreeSet<>(music);
        // add everybody from chess
        Set<String> onlyMusic = new TreeSet<>(music);
        // take out everybody who plays chess

        System.out.println("Both: " + both);
        System.out.println("All: " + all);
        System.out.println("Only music: " + onlyMusic);
    }
}`,tests:[{inputs:["Asha Ravi Meena","Ravi Kiran"],expect:`Music: Asha Ravi Meena
Chess: Ravi Kiran
Both: [Ravi]
All: [Asha, Kiran, Meena, Ravi]
Only music: [Asha, Meena]`},{inputs:["Nila Om","Om Nila Zoya"],hidden:!0}],hintCount:3,served:!0}},S=L,O=[{label:"The Need",kicker:"EACH ONE ONCE",title:"How many different people came?",blocks:[h("A list writes down everything, duplicates included. Often you want each thing only once: the different words in a text, the roll numbers present, the emails you have already answered. A **set** does exactly that. Add some names twice:"),e.jsx(q,{}),y("🪑",i.orange,"A set has **no index**. There is no `get(0)`. You ask it only one kind of question: is this in you? To see everything, use a for-each loop."),c("A set never holds two equal items. `add` gives `true` if the item was new and `false` if it was there already.")]},{label:"Hash or Tree",kicker:"FAST OR SORTED",title:"HashSet, LinkedHashSet, TreeSet",blocks:[h("All three sign the contract `Set`. They differ in the order in which they give the items back:"),e.jsx(v,{head:["Class","Order","Choose it when"],rows:[["HashSet","none you can count on",'you only ask "is it there?" It is the fastest.'],["LinkedHashSet","the order in which they came","you want no duplicates but the same order"],["TreeSet","sorted, always","you want them in order, or want neighbours"]]}),h("Because a TreeSet is sorted, it can answer questions about neighbours. Which free seat comes just after seat 25?"),e.jsx(R,{}),c("Is it there? HashSet. In which order? TreeSet.")]},{label:"Equal to a Set",kicker:"THE HASHCODE TRAP",title:"When a HashSet can't see that two are equal",blocks:[h("Lesson 10.7 gave you the rule: if two objects are equal, their hash codes must be equal. Here is what happens when you forget it. A HashSet has many buckets, and `hashCode()` says which bucket to look in:"),e.jsx(A,{options:[{label:"equals only",err:!0,code:`present.add(new Student(7, "Asha"));   // hashCode 1829164700, bucket 10
present.add(new Student(7, "Asha"));   // hashCode 2018699554, bucket 0`,out:"size: 2",say:"The second Asha is looked for in another bucket. It is empty, so equals is never even asked. Now there are two."},{label:"equals and hashCode",code:`present.add(new Student(7, "Asha"));   // hashCode 7, bucket 7
present.add(new Student(7, "Asha"));   // hashCode 7, bucket 7`,out:"size: 1",say:"Same bucket. There equals finds the first Asha, and the second one is refused."}]}),y("🌳",i.purple,"A `TreeSet` doesn't use hashCode at all. It compares, so its items must be comparable (Lesson 14.6). Strings and numbers already are."),c("Your own class in a HashSet needs **both**: `equals` and `hashCode`.")]},{label:"Code It",kicker:"HANDS ON",title:"Gates, twins and clubs",blocks:[h("Catch the people who came twice, trace a TreeSet, cure a set that counts twins, and compare two clubs."),S.gate,S.treeTrace,S.fixTwins,S.clubs,c('Next, Lesson 14.3: a set answers "is it there?" A map also tells you what belongs to it.')]}],M=[{q:'What does set.add("Ravi") give when Ravi is already in the set?',options:["An exception","false","true","null"],served:!0},{q:"You want the different words of a text in alphabetical order. Which one?",options:["ArrayList","HashSet","LinkedHashSet","TreeSet"],served:!0},{q:"Two equal Student objects both get into a HashSet. What is most likely missing?",options:["hashCode()","toString()","compareTo()","a constructor"],served:!0},{q:"a is {1, 2, 3} and b is {2, 3, 4}. After a.retainAll(b); a is…",options:["{1}","{1, 2, 3, 4}","{2, 3}","{4}"],served:!0}];function z(t){return e.jsx(x,{...t,unitId:"Unit14_2",crumb:"MODULE 14 › LESSON 14.2",title:"No Duplicates: HashSet and TreeSet",sections:O,quiz:M,next:{title:"Lesson 14.3: Look It Up by Name, HashMap and TreeMap",text:'Give it "tea", get 15. The container that every real program uses.'}})}export{L as EXERCISES,z as default};
