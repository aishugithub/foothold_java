import{j as e,r as m}from"./index-bKGtgwdj.js";import{L as w}from"./Lesson-BnauvtxQ.js";import{T as s}from"./CodeExercise-Cgpj2cX0.js";import{T as b,S as x,s as y}from"./lessonBits-BvfSCJfE.js";import{p as d,i as n,S,C as T,n as k,f as L}from"./traceBits-CJXftcqP.js";import"./programs-BSGSBUqq.js";import"./grade-CIlBGfYX.js";const u=["SUNDAY","MONDAY","TUESDAY","WEDNESDAY","THURSDAY","FRIDAY","SATURDAY"],p=a=>a.toISOString().slice(0,10),v=a=>a%4===0&&a%100!==0||a%400===0;function C(){const[a,g]=m.useState("2026-01-28"),[r,f]=m.useState(30),t=new Date(`${a}T00:00:00Z`),i=/^\d{4}-\d{2}-\d{2}$/.test(a)&&!Number.isNaN(+t)&&t.getUTCFullYear()>=1,h=i?new Date(+t+r*864e5):null;let c=null;if(i){const l=new Date(Date.UTC(t.getUTCFullYear(),t.getUTCMonth()+2,0)).getUTCDate();c=new Date(Date.UTC(t.getUTCFullYear(),t.getUTCMonth()+1,Math.min(t.getUTCDate(),l)))}return e.jsxs("div",{style:{margin:"6px 0 12px"},children:[e.jsxs("div",{style:{display:"flex",gap:12,flexWrap:"wrap",alignItems:"center"},children:[e.jsxs("label",{style:{fontSize:14,color:s.slate},children:["d ",e.jsx("input",{type:"date",value:a,onChange:l=>g(l.target.value),style:L})]}),e.jsx(x,{label:"days",value:r,min:-60,max:400,onChange:f})]}),i?e.jsx(b,{head:["Call","Answer"],rows:[["d.getDayOfWeek()",u[t.getUTCDay()]],[`d.plusDays(${r})`,`${p(h)}  (${u[h.getUTCDay()]})`],["d.plusMonths(1)",p(c)],["d.isLeapYear()",String(v(t.getUTCFullYear()))],["d.lengthOfMonth()",String(new Date(Date.UTC(t.getUTCFullYear(),t.getUTCMonth()+1,0)).getUTCDate())]]}):e.jsx("div",{style:y,children:"Choose a date."}),e.jsxs("div",{style:y,children:["Try 31 January and look at ",e.jsx("code",{children:"plusMonths(1)"}),". There is no 31 February, so Java takes the last day of the month."]})]})}const D=`import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.time.temporal.ChronoUnit;

public class Main {
    public static void main(String[] args) {
        LocalDate taken = LocalDate.of(2026, 1, 20);
        LocalDate due = taken.plusDays(14);
        System.out.println("Due on " + due + ", a " + due.getDayOfWeek());

        LocalDate back = LocalDate.parse("2026-02-10");
        if (back.isAfter(due)) {
            long late = ChronoUnit.DAYS.between(due, back);
            System.out.println(late + " days late, fine " + late * 2);
        }

        DateTimeFormatter indian = DateTimeFormatter.ofPattern("dd/MM/yyyy");
        System.out.println("Returned: " + back.format(indian));
    }
}`,Y={library:{id:"library",kind:"type",title:"Is the library book late?",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," a book is taken on 20 January 2026 for 14 days. On which date and weekday must it be back? It comes back on 10 February. How many days late is that, and what is the fine at 2 rupees a day?"]}),show:D,typeLines:[7,8,9,11,12,13,19],solution:D,tests:[{expect:`Due on 2026-02-03, a TUESDAY
7 days late, fine 14
Returned: 10/02/2026`}],requires:[{re:/ChronoUnit\s*\.\s*DAYS\s*\.\s*between\s*\(/,msg:"Count the days with ChronoUnit.DAYS.between."}],hints:["Year, month, day: LocalDate taken = LocalDate.of(2026, 1, 20);","plusDays gives a new date: LocalDate due = taken.plusDays(14);","long late = ChronoUnit.DAYS.between(due, back);  the earlier date comes first."]},dateTrace:{id:"dateTrace",kind:"predict",title:"Predict: the end of February",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," 2028 is divisible by 4. What comes two days after 28 February? And what is one month after 31 January? What are the five lines? A date is printed as year-month-day, such as 2028-02-28."]}),code:`import java.time.LocalDate;
import java.time.Period;

public class Main {
    public static void main(String[] args) {
        LocalDate d = LocalDate.of(2028, 2, 28);
        System.out.println(d.isLeapYear() + " " + d.lengthOfMonth());
        System.out.println(d.plusDays(2));
        System.out.println(d);
        System.out.println(LocalDate.of(2026, 1, 31).plusMonths(1));
        Period p = Period.between(LocalDate.of(2007, 6, 15), LocalDate.of(2026, 1, 15));
        System.out.println(p.getYears() + " years, " + p.getMonths() + " months");
    }
}`,hintCount:3,served:!0},fixExtend:{id:"fixExtend",kind:"fix",title:"Bug: one more week, please",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," the teacher gives one more week for the assignment. The new date must be 2026-04-03. The program prints the old date twice. You have met this kind of bug with Strings and with records."]}),starter:`import java.time.LocalDate;

public class Main {
    public static void main(String[] args) {
        LocalDate due = LocalDate.of(2026, 3, 27);
        System.out.println("Old date: " + due);
        due.plusWeeks(1);
        System.out.println("New date: " + due);
    }
}`,tests:[{expect:`Old date: 2026-03-27
New date: 2026-04-03`},{hidden:!0,change:[["2026, 3, 27","2026, 12, 28"]]}],hintCount:2,served:!0},exam:{id:"exam",kind:"make",title:"Make: how long until the exam?",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," how many days are left, on which weekday is the exam, and how many Sundays can you still study (today counts, the exam day doesn't)? The program reads today's date, then the date of the exam. When you run it, type ",e.jsx("code",{children:"2026-03-02"}),", then ",e.jsx("code",{children:"2026-04-20"}),"."]}),starter:`import java.time.DayOfWeek;
import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Today: ");
        LocalDate today = LocalDate.parse(sc.next());
        System.out.print("Exam: ");
        LocalDate exam = LocalDate.parse(sc.next());

        long days = 0;   // the days from today to the exam
        System.out.println("Days left: " + days);
        System.out.println("The exam is on a ");

        int sundays = 0;
        // walk from today to the day before the exam and count the Sundays
        System.out.println("Sundays to study: " + sundays);
    }
}`,tests:[{inputs:["2026-03-02","2026-04-20"],expect:`Today: 2026-03-02
Exam: 2026-04-20
Days left: 49
The exam is on a MONDAY
Sundays to study: 7`},{inputs:["2028-02-27","2028-03-05"],hidden:!0}],hintCount:3,served:!0}},o=Y,j=[{label:"The Need",kicker:"30 DAYS HATH SEPTEMBER",title:"Dates are harder than they look",blocks:[d("A book is due in 14 days. Is 20 + 14 = 34 January a date? You would need the length of each month, leap years, the change of the year and the weekday. Programmers have got this wrong again and again. `LocalDate` gets it right:"),e.jsx(C,{}),n("Never calculate with days and months yourself. Give the date to `LocalDate` and ask.")]},{label:"Make and Change",kicker:"OF, PARSE, PLUS",title:"Three ways to get a date",blocks:[e.jsx(b,{head:["Code","What it gives"],rows:[["LocalDate.of(2026, 1, 20)","year, month, day; January is 1"],['LocalDate.parse("2026-01-20")',"from a text, always year-month-day"],["LocalDate.now()","today, from the computer's clock"],["LocalDate.of(2025, 2, 30)","DateTimeException: there is no such day"]]}),d("There is no `new`. And like a String or a record, a LocalDate **never changes**. Every plus and minus gives you a new date:"),e.jsx(S,{code:`LocalDate d = LocalDate.of(2026, 12, 30);
d.plusDays(3);
LocalDate e = d.plusDays(3);
d = d.plusMonths(2);`,steps:[{line:1,boxes:[{label:"d",items:["2026-12-30"]}],say:"The date before New Year's Eve."},{line:2,boxes:[{label:"d",items:["2026-12-30"]}],out:"2027-01-02, and nobody keeps it",err:!0,say:"The new date is made and thrown away. d is the same as before. This is the most common mistake."},{line:3,boxes:[{label:"d",items:["2026-12-30"]},{label:"e",items:["2027-01-02"],hot:[0],col:s.green}],say:"Now it is stored. Notice that the year changed as well."},{line:4,boxes:[{label:"d",items:["2027-02-28"],hot:[0]},{label:"e",items:["2027-01-02"],col:s.green}],say:"Two months later there is no 30 February, so d becomes the 28th."}]}),n("`d = d.plusDays(3);` Store the result, as with Strings.")]},{label:"Compare and Print",kicker:"BETWEEN, ISBEFORE, FORMAT",title:"How long, which first, and how it looks",blocks:[e.jsx(T,{options:[{label:"days between",code:"ChronoUnit.DAYS.between(start, end)",out:"49",say:"A long. The earlier date comes first, otherwise the answer is negative. Also: WEEKS, MONTHS, YEARS."},{label:"years, months, days",code:`Period p = Period.between(birthday, today);
p.getYears() + " years, " + p.getMonths() + " months"`,out:"18 years, 7 months",say:"A Period is what people say when they tell their age."},{label:"before or after",code:`back.isAfter(due)
back.isBefore(due)
back.equals(due)`,out:`true
false
false`,say:"Dates are Comparable too, so a list of dates can be sorted at once."},{label:"your own format",code:`DateTimeFormatter f = DateTimeFormatter.ofPattern("dd/MM/yyyy");
due.format(f)
LocalDate.parse("05/03/2026", f)`,out:`03/02/2026
2026-03-05`,say:"Capital **MM** is the month. Small **mm** would mean minutes, and a date has none."}]}),k("🕐",s.blue,"Its brothers: `LocalTime` for 10:30, `LocalDateTime` for both together. They work in the same way."),n("`ChronoUnit.DAYS.between(a, b)` counts days. `Period` tells years, months and days. `format` makes it look right.")]},{label:"Code It",kicker:"HANDS ON",title:"Due dates, leap years and exams",blocks:[d("Calculate a fine, walk past the end of February, give one more week, and count the days to the exam."),o.library,o.dateTrace,o.fixExtend,o.exam,n("Next, the capstone: records, enums, streams and dates write a report for the canteen.")]}],A=[{q:"What does LocalDate.of(2026, 1, 31).plusMonths(1) give?",options:["2026-03-03","An exception","2026-02-28","2026-02-31"],served:!0},{q:"d.plusDays(5); and then d is printed. What do you see?",options:["The date 5 days later","null","Nothing","The old date"],served:!0},{q:"How do you count the days from a to b?",options:["ChronoUnit.DAYS.between(a, b)","b - a","a.days(b)","b.getDay() - a.getDay()"],served:!0},{q:"Which pattern prints 20/01/2026?",options:["DD/MM/YYYY","dd/MM/yyyy","dd/mm/yyyy","mm/dd/yyyy"],served:!0}];function P(a){return e.jsx(w,{...a,unitId:"Unit15_8",crumb:"MODULE 15 › LESSON 15.8",title:"Dates Without Tears: LocalDate",sections:j,quiz:A,next:{title:"Lesson 15.9: Capstone, The Canteen Report",text:"The whole of modern Java in one short program."}})}export{Y as EXERCISES,P as default};
