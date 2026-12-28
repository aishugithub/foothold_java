const de=`class FhThreads {
    static int base = 0;
    static void pause() throws InterruptedException {
        Thread.sleep(1);
        for (int k = 0; k < 1024; k++) {
            FhGuard.tick();
        }
    }
    static void begin() {
        Thread.currentThread().setName("main");
        base = Thread.activeCount();
    }
    static void end() {
        try {
            while (Thread.activeCount() > base) {
                pause();
            }
        } catch (InterruptedException e) {
        }
    }
    static void join(Thread t) throws InterruptedException {
        while (t.getState() != Thread.State.NEW && t.getState() != Thread.State.TERMINATED) {
            pause();
        }
    }
    static boolean alive(Thread t) {
        return t.getState() != Thread.State.NEW && t.getState() != Thread.State.TERMINATED;
    }
}`,X=String.raw`([A-Za-z_]\w*(?:\[[^\]\n]*\])?(?:\.[A-Za-z_]\w*(?:\[[^\]\n]*\])?)*)`,me=new RegExp(String.raw`(^|[;{}\s])${X}\.join\(\s*\)\s*;`,"gm"),fe=new RegExp(String.raw`(^|[^\w.])${X}\.isAlive\(\s*\)`,"gm"),ge=e=>/\b(Thread|Runnable)\b/.test(e);function V(e){const s=/\bstatic\s+void\s+main\s*\([^)]*\)[^{;]*\{/.exec(e);if(!s)return null;const t=s.index+s[0].length-1;let r=0;for(let a=t;a<e.length;a++){const n=e[a],o=e[a+1];if(n==="/"&&o==="/"){if(a=e.indexOf(`
`,a),a<0)return null;continue}if(n==="/"&&o==="*"){if(a=e.indexOf("*/",a+2),a<0)return null;a++;continue}if(n==='"'||n==="'"){for(a++;a<e.length&&e[a]!==n;a++)if(e[a]==="\\"&&a++,e[a]===`
`)return null;continue}if(n==="{")r++;else if(n==="}"&&--r===0)return{open:t,close:a}}return null}function we(e,{wrapMain:s=!0}={}){if(!ge(e)||/\bclass\s+FhThreads\b/.test(e))return{src:e,extraFrom:null};let t=e.replace(me,(n,o,i)=>`${o}FhThreads.join(${i});`).replace(fe,(n,o,i)=>`${o}FhThreads.alive(${i})`);const r=s?V(t):null;r&&(t=t.slice(0,r.open+1)+" FhThreads.begin(); try {"+t.slice(r.open+1,r.close)+"} finally { FhThreads.end(); }"+t.slice(r.close));const a=e.split(`
`).length;return{src:t+`
`+de,extraFrom:a+1}}const ve=`class FhFileWriter extends java.io.FileWriter {
    FhFileWriter(String f, boolean append) throws java.io.IOException { super(end(new java.io.File(f), append)); }
    FhFileWriter(java.io.File f, boolean append) throws java.io.IOException { super(end(f, append)); }
    static java.io.FileDescriptor end(java.io.File f, boolean append) throws java.io.IOException {
        java.io.FileOutputStream o = new java.io.FileOutputStream(f, append);
        if (append) o.getChannel().position(o.getChannel().size());
        return o.getFD();
    }
}
class FhFileOutputStream extends java.io.FileOutputStream {
    FhFileOutputStream(String f, boolean append) throws java.io.IOException { this(new java.io.File(f), append); }
    FhFileOutputStream(java.io.File f, boolean append) throws java.io.IOException {
        super(f, append);
        if (append) getChannel().position(getChannel().size());
    }
}`,ye=`class FhObjectInputStream extends java.io.ObjectInputStream {
    FhObjectInputStream(java.io.InputStream in) throws java.io.IOException { super(in); }
    protected Class<?> resolveClass(java.io.ObjectStreamClass d) throws java.io.IOException, ClassNotFoundException {
        try {
            return Class.forName(d.getName(), false, FhObjectInputStream.class.getClassLoader());
        } catch (ClassNotFoundException e) {
            return super.resolveClass(d);
        }
    }
}`,O="File(?:Writer|OutputStream)|ObjectInputStream",be=e=>e.replace(/\/\/[^\n]*|\/\*[\s\S]*?\*\/|"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'/g,s=>s.replace(/[^\n]/g," "));function xe(e,s){let t=0,r=-1;for(let a=s;a<e.length;a++){const n=e[a];if(n==="("||n==="["||n==="{")t++;else if(n===")"||n==="]"||n==="}"){if(--t===0)return r>0&&!/charset/i.test(e.slice(r,a))}else if(n===","&&t===1){if(r>0)return!1;r=a}}return!1}function Se(e){const s={src:e,extraFrom:null};if(!new RegExp(`\\bnew\\s+(?:java\\.io\\.)?(?:${O})\\b`).test(e))return s;const t=be(e);if(new RegExp(`\\bclass\\s+(?:Fh)?(?:${O})\\b`).test(t))return s;let r="",a=0;const n=new Set;for(const o of t.matchAll(new RegExp(`\\bnew(\\s+)(?:java\\.io\\.)?(${O})\\s*\\(`,"g"))){const i=o[2]==="ObjectInputStream";!i&&!xe(t,o.index+o[0].length-1)||(n.add(i?ye:ve),r+=`${e.slice(a,o.index)}new${o[1]}Fh${o[2]}(`,a=o.index+o[0].length)}return a?{src:`${r}${e.slice(a)}
${[...n].join(`
`)}`,extraFrom:e.split(`
`).length+1}:s}const je=`class FhWindow extends java.awt.EventQueue {
    static int runs = 0;
    static int depth = 0;
    static java.lang.reflect.Field limit;
    static void begin() {
        if (runs++ > 0) return;
        System.setProperty("fh.run", "1");
        System.setProperty("fh.live", "");
        for (java.awt.Window w : java.awt.Window.getWindows()) w.dispose();
        java.awt.EventQueue now = java.awt.Toolkit.getDefaultToolkit().getSystemEventQueue();
        if (!now.getClass().getName().equals("FhWindow")) now.push(new FhWindow());
    }
    static void end() {
        if (--runs == 0) System.setProperty("fh.run", "0");
    }
    static void exit(int code) {
        for (java.awt.Window w : java.awt.Window.getWindows()) w.dispose();
    }
    static long limit(long to) {
        try {
            if (limit == null) {
                limit = Class.forName("FhGuard").getDeclaredField("deadline");
                limit.setAccessible(true);
            }
            long old = limit.getLong(null);
            limit.setLong(null, to);
            return old;
        } catch (Throwable t) {
            return to;
        }
    }
    static void live(String s) {
        String t = System.getProperty("fh.live", "") + s;
        System.setProperty("fh.live", t.length() > 20000 ? t.substring(t.length() - 20000) : t);
    }
    protected void dispatchEvent(java.awt.AWTEvent e) {
        boolean later = !"1".equals(System.getProperty("fh.run"));
        java.io.PrintStream out = System.out;
        java.io.ByteArrayOutputStream text = new java.io.ByteArrayOutputStream();
        java.io.PrintStream mine = new java.io.PrintStream(text, true);
        if (later) System.setOut(mine);
        long old = limit(System.currentTimeMillis() + 4000);
        depth++;
        try {
            super.dispatchEvent(e);
        } catch (Throwable t) {
            String s = t.toString();
            if (s.startsWith("FhGuard")) s = t.getMessage();
            System.out.println("Exception in thread \\"AWT-EventQueue-0\\" " + s);
        } finally {
            depth--;
            limit(depth > 0 ? System.currentTimeMillis() + 4000 : old);
            if (later) {
                mine.flush();
                if (System.out == mine) System.setOut(out);
                if (text.size() > 0) live(text.toString());
            }
        }
    }
}`,ee=e=>/\b(JFrame|JPanel|JLabel|JButton|javax\.swing)\b/.test(e);function Ee(e){if(!ee(e)||/\bclass\s+FhWindow\b/.test(e))return{src:e,extraFrom:null};let s=e.replace(/\bEXIT_ON_CLOSE\b/g,"DISPOSE_ON_CLOSE").replace(/\bSystem\s*\.\s*exit\s*\(/g,"FhWindow.exit(");const t=V(s);t&&(s=s.slice(0,t.open+1)+" FhWindow.begin(); try {"+s.slice(t.open+1,t.close)+"} finally { FhWindow.end(); }"+s.slice(t.close));const r=e.split(`
`).length;return{src:s+`
`+je,extraFrom:r+1}}const Ce="https://cjrtnc.leaningtech.com/4.2/loader.js",Y=`/app${new URL("/foothold_java/engine/",location.href).pathname}`;let k=null,W=null,te="idle",N=null,J=Promise.resolve(),I={file:null,code:null,answer:null};const P=new Set,A=e=>{te=e,P.forEach(s=>s(e))};function Ue(e){return P.add(e),e(te),()=>P.delete(e)}function ke(e){return window.cheerpjInit?Promise.resolve():new Promise((s,t)=>{const r=document.createElement("script");r.src=e,r.onload=s,r.onerror=t,document.head.appendChild(r)})}function ne(){return N||(N=(async()=>{try{A("loading"),await ke(Ce),await window.cheerpjInit({version:17,status:"none"});const e=await window.cheerpjRunLibrary(`${Y}fhrunner.jar:${Y}ecj.jar`);W=e,k=await e.FhRunner,await k.compile("Main.java","public class Main { public static void main(String[] a) { for (int i = 0; i < 2; i++) System.out.println(i); } }"),await k.run("Main","",2e3),A("ready")}catch(e){console.error(e),A("failed")}})()),N}function $(e){const s=e.replace(/\/\*[\s\S]*?\*\//g,"").replace(/\/\/.*$/gm,""),t=s.match(/public\s+(?:final\s+)?class\s+([A-Za-z_]\w*)/)||s.match(/\bclass\s+([A-Za-z_]\w*)/);return t?t[1]:null}const Te=e=>e.replace(/[\u0001\u0002]/g,"");async function $e(e,s,t,r,a){var G,H;if(await ne(),!k)return{stdout:"",error:{type:"RunnerError",msg:"Java could not start in this browser."},compileErrors:[]};const n=$(e),o=a||n;if(!n)return{stdout:"",className:n,error:{type:"NoClass",msg:"No class found"},compileErrors:[]};r==null||r("compiling");const i=n+".java",l=Se(e),c=Ee(l.src),p=we(c.src,{wrapMain:!ee(e)}),m=p.src,g=l.extraFrom||c.extraFrom||p.extraFrom,u=I.file===i&&I.code===m?I.answer:await k.compile(i,m);if(I={file:i,code:m,answer:u},u.startsWith("ERR")){let S=u.split(`
`).slice(1).filter(Boolean).map(j=>{const[ue,he,...pe]=j.split("|");return{line:+ue||null,pos:+he,msg:pe.join("|")}});return g&&S.some(j=>!j.line||j.line<g)&&(S=S.filter(j=>!j.line||j.line<g)),{stdout:"",className:n,error:{type:"CompileError",line:(G=S[0])==null?void 0:G.line,msg:(H=S[0])==null?void 0:H.msg},compileErrors:S}}r==null||r("running");const b=s.length?s.join(`
`)+`
`:"",d=await k.run(o,b,t),f=d.indexOf(`
`),v=d.slice(0,f),w=d.slice(f+1),[E,...C]=v.split(" "),U={NEEDS_INPUT:"NeedsInput",TIMEOUT:"Timeout",TOO_MUCH_OUTPUT:"TooMuchOutput"};let F=null;E==="EXCEPTION"?F={type:C[0].split(".").pop(),line:+C[1]>0?+C[1]:null,msg:"",full:C[0]}:E==="RUNNER"?F={type:C[0]==="no"?"NoMain":"RunnerError",msg:C.join(" ")}:U[E]&&(F={type:U[E],msg:""});const le=E==="EXCEPTION"?w.replace(/Exception in thread "main"[\s\S]*$/,""):w,ce=E==="EXCEPTION"?(w.match(/Exception in thread "main"[\s\S]*$/)||[""])[0]:"";return{stdout:Te(le),trace:ce,className:n,error:F,compileErrors:[]}}function T(e,{inputs:s=[],timeoutMs:t=4e3,onPhase:r,mainClass:a}={}){const n=J.then(()=>$e(e,s,t,r,a));return J=n.catch(()=>{}),n}function Ge(){const e=J.then(async()=>W&&await(await W.java.lang.System).getProperty("fh.live")||"");return J=e.catch(()=>{}),e.catch(()=>"")}const ae=560,ie=380;let y=null,L=null;const B=new Set,se=()=>B.forEach(e=>e());function He(e){return B.add(e),()=>B.delete(e)}const Fe=e=>!!(y&&e&&y.parentNode===e);function re(){let e=document.getElementById("fh-lab-display-holder");return e||(e=document.createElement("div"),e.id="fh-lab-display-holder",e.style.cssText=`position:fixed;left:-10000px;top:0;width:${ae}px;height:${ie}px;overflow:hidden;`,document.body.appendChild(e)),e}function _(){return L||(L=(async()=>{await ne(),y=document.createElement("div"),y.className="fh-lab-display",y.style.cssText=`width:${ae}px;height:${ie}px;`,re().appendChild(y),window.cheerpjCreateDisplay(-1,-1,y)})()),L}async function Ye(e){await _(),e&&e.isConnected&&y.parentNode!==e&&(e.appendChild(y),se())}function Ke(e){Fe(e)&&(re().appendChild(y),se())}const Ie=`class FhT {
    static class Stop extends RuntimeException {
        Stop(String m) { super(m); }
    }
    static javax.swing.JFrame window() {
        for (int t = 0; t < 40; t++) {
            java.awt.Window[] all = java.awt.Window.getWindows();
            for (int i = all.length - 1; i >= 0; i--)
                if (all[i] instanceof javax.swing.JFrame && all[i].isShowing()) return (javax.swing.JFrame) all[i];
            try { Thread.sleep(25); } catch (InterruptedException e) { }
        }
        throw new Stop("No window is open");
    }
    static int count(java.awt.Container c, Class<?> k) {
        int n = 0;
        for (java.awt.Component x : c.getComponents()) {
            if (k.isInstance(x)) n++;
            if (x instanceof java.awt.Container && !(x instanceof javax.swing.JComboBox)) n += count((java.awt.Container) x, k);
        }
        return n;
    }
    static java.awt.Component walk(java.awt.Container c, Class<?> k, int[] n) {
        for (java.awt.Component x : c.getComponents()) {
            if (k.isInstance(x) && --n[0] == 0) return x;
            if (x instanceof java.awt.Container && !(x instanceof javax.swing.JComboBox)) {
                java.awt.Component r = walk((java.awt.Container) x, k, n);
                if (r != null) return r;
            }
        }
        return null;
    }
    static <T extends java.awt.Component> T find(javax.swing.JFrame f, Class<T> k, int nth) {
        java.awt.Component r = walk(f.getContentPane(), k, new int[] { nth });
        if (r == null) throw new Stop("The window has no " + k.getSimpleName() + (nth > 1 ? " number " + nth : ""));
        return k.cast(r);
    }
    static javax.swing.JButton button(javax.swing.JFrame f, String text) {
        for (int i = 1; i <= count(f.getContentPane(), javax.swing.JButton.class); i++) {
            javax.swing.JButton b = find(f, javax.swing.JButton.class, i);
            if (text.equals(b.getText())) return b;
        }
        throw new Stop("The window has no button " + text);
    }
    static String kind(Object x) {
        for (Class<?> k = x.getClass(); k != null; k = k.getSuperclass())
            if (k.getName().startsWith("javax.swing.") && !k.isAnonymousClass()) return k.getSimpleName();
        return x.getClass().getSimpleName();
    }
    static String text(java.awt.Component x) {
        String t = x instanceof javax.swing.JLabel ? ((javax.swing.JLabel) x).getText()
            : x instanceof javax.swing.AbstractButton ? ((javax.swing.AbstractButton) x).getText()
            : x instanceof javax.swing.text.JTextComponent ? ((javax.swing.text.JTextComponent) x).getText() : null;
        return kind(x) + (t == null ? "" : " [" + t + "]");
    }
    static String layout(java.awt.Container c) {
        java.awt.LayoutManager m = c.getLayout();
        if (m == null) return "no layout";
        if (m instanceof java.awt.GridLayout) return "GridLayout " + ((java.awt.GridLayout) m).getRows() + " x " + ((java.awt.GridLayout) m).getColumns();
        if (m instanceof java.awt.BorderLayout) return "BorderLayout";
        if (m instanceof java.awt.FlowLayout) return "FlowLayout";
        return m.getClass().getSimpleName();
    }
    static void describe(java.awt.Container c, String pad) {
        System.out.println(pad + layout(c));
        for (java.awt.Component x : c.getComponents()) {
            Object where = c.getLayout() instanceof java.awt.BorderLayout ? ((java.awt.BorderLayout) c.getLayout()).getConstraints(x) : null;
            System.out.println(pad + "  " + (where == null ? "" : where.toString().toUpperCase() + ": ") + text(x));
            if (x instanceof javax.swing.JPanel && ((javax.swing.JPanel) x).getComponentCount() > 0) describe((javax.swing.JPanel) x, pad + "    ");
        }
    }
    static String colour(java.awt.Color c) {
        if (c == null) return "none";
        Object[][] names = { { java.awt.Color.BLACK, "black" }, { java.awt.Color.WHITE, "white" }, { java.awt.Color.RED, "red" }, { java.awt.Color.GREEN, "green" },
            { java.awt.Color.BLUE, "blue" }, { java.awt.Color.YELLOW, "yellow" }, { java.awt.Color.ORANGE, "orange" }, { java.awt.Color.PINK, "pink" },
            { java.awt.Color.MAGENTA, "magenta" }, { java.awt.Color.CYAN, "cyan" }, { java.awt.Color.GRAY, "gray" }, { java.awt.Color.LIGHT_GRAY, "light gray" }, { java.awt.Color.DARK_GRAY, "dark gray" } };
        for (Object[] n : names) if (((java.awt.Color) n[0]).getRGB() == c.getRGB()) return (String) n[1];
        return c.getRed() + "," + c.getGreen() + "," + c.getBlue();
    }
    static String font(java.awt.Font f) {
        return f.getName() + (f.isBold() ? " bold" : "") + (f.isItalic() ? " italic" : "") + (f.isPlain() ? " plain" : "") + " " + f.getSize();
    }
    static java.awt.image.BufferedImage shot(java.awt.Component c) {
        if (c.getWidth() == 0) c.setSize(400, 300);
        java.awt.image.BufferedImage im = new java.awt.image.BufferedImage(c.getWidth(), c.getHeight(), java.awt.image.BufferedImage.TYPE_INT_RGB);
        java.awt.Graphics g = im.getGraphics();
        c.paint(g);
        g.dispose();
        return im;
    }
    static String pixel(java.awt.Component c, int x, int y) {
        java.awt.image.BufferedImage im = shot(c);
        if (x < 0 || y < 0 || x >= im.getWidth() || y >= im.getHeight()) return "outside";
        return colour(new java.awt.Color(im.getRGB(x, y)));
    }
    static void mouse(java.awt.Component c, int id, int x, int y) {
        c.dispatchEvent(new java.awt.event.MouseEvent(c, id, System.currentTimeMillis(), java.awt.event.InputEvent.BUTTON1_DOWN_MASK, x, y, 1, false, java.awt.event.MouseEvent.BUTTON1));
    }
    static void click(java.awt.Component c, int x, int y) {
        mouse(c, java.awt.event.MouseEvent.MOUSE_PRESSED, x, y);
        mouse(c, java.awt.event.MouseEvent.MOUSE_RELEASED, x, y);
        mouse(c, java.awt.event.MouseEvent.MOUSE_CLICKED, x, y);
    }
    static void key(java.awt.Component c, int code) {
        for (java.awt.event.KeyListener k : c.getKeyListeners()) {
            k.keyPressed(new java.awt.event.KeyEvent(c, java.awt.event.KeyEvent.KEY_PRESSED, System.currentTimeMillis(), 0, code, java.awt.event.KeyEvent.CHAR_UNDEFINED));
            k.keyReleased(new java.awt.event.KeyEvent(c, java.awt.event.KeyEvent.KEY_RELEASED, System.currentTimeMillis(), 0, code, java.awt.event.KeyEvent.CHAR_UNDEFINED));
        }
    }
}`;function Je(e,s){const t=$(e),r=e.lastIndexOf("}");if(!t||r<0)return null;const a=e.slice(0,r),n=a.split(`
`).length+1;return{src:`${a}
public static class FhCheck {
${s}
}
${e.slice(r)}${/\bFhT\./.test(s)?`
${Ie}`:""}`,extraFrom:n,mainClass:`${t}$FhCheck`}}const Oe=(e,s)=>`static void look() throws Exception {
${/^\s*\/\/no main/.test(s)?"":`${$(e)}.main(new String[0]);
javax.swing.JFrame f = FhT.window();`}
${s}
}
public static void main(String[] args) throws Exception {
FhWindow.begin();
try {
look();
} catch (FhT.Stop s) {
System.out.println(s.getMessage());
} finally {
FhWindow.end();
}
}`;function Ne(e,s){for(const[t,r]of s){const a=t.match(/"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\w+(?:\.\d+)?|\S/g),n=p=>/^\w/.test(p),o=a[a.length-1],i=a.map((p,m)=>(m?n(p)&&n(a[m-1])?"\\s+":"\\s*":"")+p.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")).join(""),l=/^\d/.test(o)?"(?![\\d_]|\\.\\d)":n(o)?"(?!\\w)":"",c=new RegExp((n(a[0])?"(?<!\\w)(?<!\\d\\.)":"")+i+l,"g");if(!c.test(e))return{missing:t};e=e.replace(c,()=>r)}return{code:e}}const Ae=(e,s)=>({src:`${e}
class FhProbe {
static String run() throws Exception {
java.io.PrintStream old = System.out;
java.io.ByteArrayOutputStream kept = new java.io.ByteArrayOutputStream();
System.setOut(new java.io.PrintStream(kept, true));
try { ${$(e)}.main(new String[0]); } finally { System.setOut(old); }
return kept.toString().replace("\\r", "");
}
public static class Run {
public static void main(String[] args) throws Exception {
${s}
}
}
}`,extraFrom:e.split(`
`).length+1,mainClass:"FhProbe$Run"});async function oe(e,{inputs:s=[],timeoutMs:t=6e3,checkClass:r,look:a,gui:n,onPhase:o,change:i,probe:l}={}){var u,b,d;if(i){const f=Ne(e,i);if(f.missing)return{stdout:"",className:$(e),error:{type:"HarnessError",msg:`it looks for ${f.missing}`},compileErrors:[]};e=f.code}n&&await _();const c=a?Oe(e,a):r;let p=e,m=null,g;if(c){const f=Je(e,c);f&&({src:p,extraFrom:m,mainClass:g}=f)}l&&({src:p,extraFrom:m,mainClass:g}=Ae(e,l));const h=await T(p,{inputs:s,timeoutMs:t,onPhase:o,mainClass:g});if(((u=h.error)==null?void 0:u.type)==="CompileError"&&m){const f=h.compileErrors.filter(w=>!w.line||w.line<m),v=h.compileErrors.filter(w=>w.line&&w.line>=m);return!f.length&&v.length?{...h,error:{type:"HarnessError",msg:v[0].msg},compileErrors:[],harnessErrors:v}:{...h,compileErrors:f,error:{...h.error,line:(b=f[0])==null?void 0:b.line,msg:(d=f[0])==null?void 0:d.msg},harnessErrors:v}}return h}const D=(e,s)=>s?(e.split(`
`)[s-1]||"").trim():"",K={printf:["System.out.printf",'Java has printf too, but it belongs to System.out: System.out.printf("%d\\n", n);  For a simple line, System.out.println(...) is easier.',"C"],puts:["System.out.println","Java's version of puts is System.out.println(...).","C"],scanf:["a Scanner","Java reads typed input with a Scanner: sc.nextInt() for a whole number, sc.nextLine() for a line of text. No & and no %d.","C"],strlen:[".length()","In Java a String knows its own length: name.length().","C"],NULL:["null",`Java's "nothing" value is null, in lowercase.`,"C"],malloc:["new","Java makes objects with new and frees them for you (the garbage collector). No malloc, no free.","C"],free:["nothing","Java frees memory for you — the garbage collector does it. Just delete this line.","C"]},z={True:["true","Java's booleans are lowercase: true and false."],False:["false","Java's booleans are lowercase: true and false."],None:["null",`Java's "nothing" value is null.`],print:["System.out.println","In Java, printing is System.out.println(...) — or System.out.print(...) to stay on the same line."],input:["a Scanner","Java reads typed input with a Scanner: sc.nextLine() for text, sc.nextInt() for a whole number."],len:[".length()","In Java a String knows its own length: name.length()."],str:["String","Java's text type is String (capital S)."],elif:["else if","Java writes else if as two words."]},R={string:"String",scanner:"Scanner",system:"System",integer:"Integer",math:"Math"},M={bool:"boolean",unsigned:"int",FILE:"a Scanner / File",struct:"a class"},q=e=>K[e]?[...K[e]]:z[e]?[...z[e],"Python"]:null;function Le(e,s=""){const t=e.msg||"",r=e.line,a=D(s,r),n=(i,l,c)=>({title:i,body:l,tip:c,line:r,src:a,raw:t});let o;if(/^Syntax error, insert ";"/.test(t))return n("Missing semicolon ;","Every Java statement ends with a semicolon — it is Java's full stop. Java noticed it was missing at the end of this line.","Put ; at the end of the statement.");if(o=t.match(/^Syntax error, insert "}" to complete/))return n("A { has no matching }","Every { needs a } that closes it. One block (a class, a method, an if or a loop) was opened but never closed.","Count your braces. Indenting each block makes the missing } easy to spot.");if(/^Syntax error, insert "\)"/.test(t))return n("A ( has no matching )","Brackets come in pairs. Java reached the end of the statement before the ) that closes it.","Check the brackets on this line pair up.");if(/String literal is not properly closed/.test(t))return n('A string is missing its closing "','Text in Java goes between two double quotes. This one starts with " but never ends.','Add the closing " before the bracket.');if(/Invalid character constant/.test(t))return n('Text needs "double quotes"',"Same as in C: single quotes hold exactly ONE character (a char, like 'A'); text (a String) needs double quotes.",`Write "hello", not 'hello'.`);if(o=t.match(/^(\w+) cannot be resolved to a variable/)){const i=o[1],l=q(i);if(l)return n(`"${i}" is ${l[2]}, not Java`,l[1],`Use ${l[0]}.`);const p=[...s.matchAll(/\b(?:int|double|String|boolean|char|long|float|var|Scanner)\s+([A-Za-z_]\w*)/g)].map(m=>m[1]).find(m=>m.toLowerCase()===i.toLowerCase());return p?n(`"${i}" is not "${p}"`,`Java is case-sensitive: ${i} and ${p} are different names.`,`Write ${p}.`):n(`Java doesn't know "${i}"`,`A variable must be declared — given a type — before it is used, e.g.  int ${i} = 0;  Is it spelt the same everywhere? Was it declared inside a different { } block?`,`Declare ${i} (with its type) before this line, or fix the spelling.`)}if(o=t.match(/^([\w.]+) cannot be resolved to a type/)){const i=o[1];if(i==="Scanner")return n("Java can't find Scanner","Scanner lives in the package java.util. Java only knows classes from java.lang (String, System, Math…) without being told where to look.","Add  import java.util.Scanner;  as the very first line.");if(M[i])return n(`"${i}" is C, not Java`,i==="bool"?"Java's true/false type is spelt boolean.":`Java has no ${i}. Use ${M[i]}.`,`Use ${M[i]}.`);const l=i.split(".")[0];return R[l]?n(`"${l}" needs a capital letter`,`Class names in Java start with a capital: ${R[l]}. Java is case-sensitive.`,`Write ${R[l]}.`):n(`Java doesn't know the type "${i}"`,"Is it spelt right, with the right capitals? If it comes from a library, it needs an import line at the top.","Check the spelling, or add the import.")}if(o=t.match(/^The method (\w+)\((.*)\) is undefined for the type (\w+)/)){const[,i,,l]=o;if(l==="PrintStream")return n(`System.out has no method "${i}"`,"System.out knows print, println and printf.",'Check the spelling: println is p-r-i-n-t-l-n ("print line").');const c=q(i);return c?n(`"${i}( )" is ${c[2]}, not Java`,c[1],`Use ${c[0]}.`):n(`There is no method "${i}" here`,`Java looked for a method called ${i} in ${l} and found none. Check the spelling and the capitals.`,"Fix the method name.")}if(o=t.match(/^Type mismatch: cannot convert from (\S+) to (\S+)/)){const[,i,l]=o;return i==="int"&&l==="boolean"?n("= is not ==","A single = stores a value. To compare, Java needs ==. An if needs a true/false question.","Use == to compare."):i==="String"&&l==="int"?n("Text is not a number",'Java will not quietly turn text into a number. "5" (in quotes) is text; 5 is a number.',"Remove the quotes, or convert with Integer.parseInt(text) — or read it with sc.nextInt()."):i==="double"&&l==="int"?n("A decimal won't fit in an int","An int holds whole numbers only. Java refuses to throw away the decimal part silently.","Make the variable a double, or convert on purpose: (int) value."):n(`A ${i} can't go into a ${l}`,`Every variable in Java has a fixed type. This value is a ${i}, but the place it's going expects a ${l}.`,"Change the variable's type, or convert the value.")}if(/\bclass\s+\w+\s+(extend|extent|extents|inherits)\s+\w+/.test(a||""))return n("extends needs its s","Java's inheritance keyword is spelled exactly extends.","Write  class Child extends Parent {");if(o=t.match(/^The local variable (\w+) may not have been initialized/)){const i=s.match(new RegExp(`\\b([A-Z]\\w*)\\s+${o[1]}\\s*;`));return i&&i[1]!=="String"?n(`${o[1]} points to no object`,`${i[1]} ${o[1]}; only makes a label. No ${i[1]} object exists until new builds one.`,`Write  ${i[1]} ${o[1]} = new ${i[1]}();`):n(`${o[1]} has no value yet`,`Java insists that a variable gets a value before it is read. On some path through your code, ${o[1]} is used before anything is stored in it.`,`Give it a starting value, e.g.  int ${o[1]} = 0;`)}return(o=t.match(/^(\w+) cannot be resolved or is not a field/))&&o[1]==="length"?n("length( ) needs brackets for a String","For a String, length is a method: name.length(). (Arrays are different: arr.length, no brackets.)","Write .length()"):(o=t.match(/^The public type (\w+) must be defined in its own file/))?n("Class name and file name must match",`In Java a public class called ${o[1]} must live in ${o[1]}.java.`,"Keep one public class per program."):/^This method must return a result of type/.test(t)?n("Some path doesn't return","The method promises to return a value, but on at least one path (e.g. when the if is false) it reaches the end without a return.","Add a return for every path — often at the end of the method."):/^Unhandled exception type/.test(t)?n("A checked exception is not dealt with",`This line can throw ${t.replace(/^Unhandled exception type\s*/,"")}, and Java wants your program to say what happens then.`,"Put the line in try { ... } catch (...) { ... }, or add throws to the method's header (Lesson 10.5)."):/^Unreachable code/.test(t)?n("This line can never run","It comes after a return, break or endless loop, so Java can never reach it — and Java treats that as a mistake.","Move or remove the line."):/Syntax error on token "#"/.test(t)||/^\s*#\s*include/.test(a)?n("#include is C, not Java","Java has no preprocessor. Classes from java.lang (System, String, Math) need nothing; others are brought in with import, e.g.  import java.util.Scanner;","Delete the #include line."):n("Java can't compile this yet",t,"Read the line Java points to, and the one just above it.")}const Re={InputMismatchException:["The input wasn't the kind Scanner expected",`sc.nextInt() wants a whole number, but what was typed (e.g. "seventy", or 7.5) isn't one. The program stops.`,"Type a whole number — or read the line as text and check it."],ArrayIndexOutOfBoundsException:["Index outside the array","An array of length n has indexes 0 to n-1. The program asked for one that doesn't exist — often n itself.","Check the loop condition: i < arr.length, not i <= arr.length."],StringIndexOutOfBoundsException:["Position outside the String","A String of length n has positions 0 to n-1.","Check the index you pass to charAt / substring."],ArithmeticException:["Division by zero","Whole-number division by 0 has no answer, so Java stops the program.","Check the divisor isn't 0 before dividing."],NullPointerException:["Using something that is null","A variable that should hold an object holds null (nothing), and the program tried to use it.","Find which variable is null and give it a real object first."],FileNotFoundException:["The file isn't there","The program tried to open a file that doesn't exist (or a folder in its path doesn't).","Check the file's name letter by letter, and that the file is written before it is read."],NotSerializableException:["This object can't be saved","writeObject met an object whose class does not say implements Serializable. Every object inside the one you save needs it too.","Add implements Serializable to the class named in the message."],EOFException:["The file ended too early","The program tried to read one more object than the file holds.","Read exactly as many objects as you wrote, or save one ArrayList that holds them all."],InvalidClassException:["The class has changed","The file was written by a different version of this class.","Use the same serialVersionUID, or write the file again."],CloneNotSupportedException:["This class can't be cloned","super.clone() works only for a class that says implements Cloneable.","Add implements Cloneable to the class."],ClassCastException:["That object is another type","A cast such as (String) says what the object really is. This object is something else.","Check what was put in. With generics, such as ArrayList<String>, the compiler checks it for you."],ClassNotFoundException:["No class with that name","Class.forName(...) or readObject() needs a class that isn't in this program.","Check the class name, capital letters too."],NoSuchMethodException:["No method with that name","The class has no public method with this name and these parameter types.",'Check the spelling, and give the parameter types too: getMethod("add", int.class).'],NoSuchFieldException:["No field with that name","The class does not declare a field with this name.","Check the spelling, and use getDeclaredField for a private field."],IllegalAccessException:["That member is private","Reflection found the member, but private still counts.","Call setAccessible(true) on the field or method first."],InvocationTargetException:["The method you called has failed","invoke() found and ran the method, and the method itself threw an exception.","Look inside that method: getCause() gives its exception."],NumberFormatException:["That text isn't a number","Integer.parseInt(...) was given text it can't read as a whole number.","Check what is being converted."],StackOverflowError:["The method keeps calling itself","Each call waits for the next one, forever, until Java runs out of room.","Make sure the recursion has a base case that stops it."],Timeout:["Your program ran too long","It was stopped after a few seconds — usually a loop whose condition never becomes false.","Check that something inside the loop changes the condition (i++, reading new input…)."],TooMuchOutput:["Your program printed too much","It was stopped after 20,000 characters — almost always a loop that never ends.","Check the loop's condition and its update."],NoMain:["Java can't find main","Java starts a program at  public static void main(String[] args)  inside the class.","Check that line is spelt exactly."],NoClass:["There's no class yet","Every Java program lives inside a class:  public class Main { ... }","Wrap your code in a class with a main method."]};function Me(e,s=""){const t=Re[e.type];return t?{title:t[0],body:t[1],tip:t[2],line:e.line,src:D(s,e.line)}:{title:`${e.type}`,body:"The program stopped with this exception.",tip:"Read what the program was doing just before it stopped.",line:e.line,src:D(s,e.line)}}function Z(e,s=""){return e?e.type==="CompileError"?Le(e,s):Me(e,s):null}const x=e=>e.replace(/\r/g,"").split(`
`).map(s=>s.replace(/\s+$/,"")).join(`
`).replace(/\n+$/,"");function Q(e,s){const t=x(e),r=x(s);if(t===r)return null;if(t==="")return"Your program printed nothing. Did you use System.out.println( )?";if(t.toLowerCase()===r.toLowerCase())return"So close — the letters match but the capitals don't. Output must match exactly.";if(t.replace(/\s+/g,"")===r.replace(/\s+/g,""))return"The characters are right but the spacing differs — check spaces, and print vs println.";const a=t.split(`
`),n=r.split(`
`),o=n.findIndex((i,l)=>i!==a[l]);return o===-1?`Your output has ${a.length} lines; the expected output has ${n.length}. Each println makes one line.`:`Line ${o+1} differs. Expected "${n[o]}" but got "${a[o]??"(nothing)"}".`}const We=e=>e.replace(/\/\*[\s\S]*?\*\//g,"").replace(/\/\/.*$/gm,"");function Pe(e,s){var i;const t=x(s).split(`
`),r=x(e.expect).split(`
`),a=r.findIndex((l,c)=>l!==t[c]),n=(i=e.inputs)!=null&&i.length?`when the user types ${e.inputs.map(l=>`"${l}"`).join(", ")}`:"with different values",o=a>=0?` Expected "${r[a]}" but got "${t[a]??"(nothing)"}".`:"";return`Works for the example, but not ${n}.${o} ${e.why||"Check edge cases — or is something hard-coded?"}`}const Be=e=>{var s;return((s=e.error)==null?void 0:s.type)==="CompileError"?"":e.error?e.trace||`Exception in thread "main" java.lang.${e.error.type}`:""};async function De(e,s,t){e.gui&&await _();const r=await T(e.code,{inputs:e.inputs||[],timeoutMs:e.timeoutMs||4e3,onPhase:t}),a=Be(r),n=x(r.stdout+(a?`${r.stdout&&!r.stdout.endsWith(`
`)?`
`:""}${a.split(`
`)[0]}`:"")),o=x(s||"");if(o===n)return{ok:!0,items:[{ok:!0,label:"Prediction"}],coach:null,first:r,errors:[]};const i=n.split(`
`),l=o?o.split(`
`):[],c=i.findIndex((h,u)=>h!==l[u]),p=h=>h===1?"Line 1 is":`Lines 1–${h} are`,m=h=>h.replace(/\s+/g," ").trim();let g;return o?c===-1?g=`Your first ${i.length} line${i.length>1?"s are":" is"} right, but Java stops there — you predicted ${l.length} lines.`:l[c]===void 0?g=`${p(c)} right, but Java prints more: ${i.length} lines in all.`:m(l[c])===m(i[c])?g=`Line ${c+1} has the right values but the wrong spacing.`:g=`Line ${c+1} isn't what Java prints.${c>0?` (${p(c)} right.)`:""} Java prints ${i.length} line${i.length>1?"s":""} in all.`:g="Type the output you predict — every line, exactly as Java would print it.",{ok:!1,items:[{ok:!1,label:"Prediction",msg:g}],coach:null,first:null,errors:[]}}function _e(e,s){const t=We(s),r=[];return(e.requires||[]).forEach(a=>{a.re.test(t)||r.push(a.msg)}),(e.forbids||[]).forEach(a=>{a.re.test(t)&&r.push(a.msg)}),r}async function ze(e,s,{onPhase:t}={}){var n,o;const r=[],a=[];if(e.kind==="predict")return{results:r,runs:a};for(const i of(n=e.tests)!=null&&n.length?e.tests:[{inputs:[]}]){const l=i.setup||e.setup;l&&await T(l.code,{inputs:l.inputs||[],timeoutMs:6e3});const c=await oe(s,{inputs:i.inputs||[],timeoutMs:e.timeoutMs||(e.gui?2e4:4e3),onPhase:t,gui:e.gui,look:i.look,checkClass:i.checkClass,change:i.change,probe:i.probe}),p=i.after&&!c.error?await T(i.after.code,{timeoutMs:6e3}):null;if(a.push(i.look&&!c.error?{...c,looked:!0}:c),r.push({stdout:c.stdout,error:c.error?{type:c.error.type,msg:String(c.error.msg||""),n:((o=c.compileErrors)==null?void 0:o.length)||0}:null,...p?{after:{stdout:p.stdout,error:p.error?{type:p.error.type}:null}}:{}}),c.error&&!["HarnessError","NeedsInput"].includes(c.error.type))break}return{results:r,runs:a}}async function qe(e,s,{onPhase:t}={}){var c,p,m,g;if(e.kind==="predict")return De(e,s,t);const r=(c=e.tests)!=null&&c.length?e.tests:[{inputs:[]}],a=[],n=[];let o=null,i=null,l=!1;for(let h=0;h<r.length;h++){const u=r[h];if(u.hidden&&l)continue;const b=u.setup||e.setup;b&&await T(b.code,{inputs:b.inputs||[],timeoutMs:6e3});const d=await oe(s,{inputs:u.inputs||[],timeoutMs:e.timeoutMs||(e.gui?2e4:4e3),onPhase:t,gui:e.gui,look:u.look,checkClass:u.checkClass,change:u.change,probe:u.probe});h===0&&(o=u.look&&!d.error?{...d,looked:!0}:d);const f=u.label||(u.hidden?`Hidden test ${h+1}`:r.length>1?`Test ${h+1}`:"Output");if(((p=d.error)==null?void 0:p.type)==="CompileError"){n.push("CompileError"),i=Z(d.error,s);const w=d.compileErrors.length;a.push({ok:!1,label:"Compiles",msg:`Java found ${w} problem${w>1?"s":""} before running anything.`});break}if(((m=d.error)==null?void 0:m.type)==="HarnessError"){a.push({ok:!1,label:f,msg:`The checker could not use your program (${d.error.msg}). Keep the class, field and method names the task gives you.`}),l||(l=!u.hidden);continue}if(((g=d.error)==null?void 0:g.type)==="NeedsInput"){const w=(u.inputs||[]).length;a.push({ok:!1,label:f,msg:`Your program asked for more input than the test types in (${w} line${w===1?"":"s"}). Does it read the same things the task says?`}),l||(l=!u.hidden);continue}if(d.error){n.push(d.error.type),i=Z(d.error,s),a.push({ok:!1,label:f,msg:`Stopped with ${d.error.type}.${u.hidden&&u.why?" "+u.why:""}`});break}let v=null;u.expect!==void 0&&x(d.stdout)!==x(u.expect)&&(v=u.look?`${u.why?u.why+" ":""}${Q(d.stdout,u.expect)}`:u.hidden?Pe(u,d.stdout):Q(d.stdout,u.expect)),!v&&u.check&&(v=u.check(d.stdout,d,s)),a.push({ok:!v,label:f,msg:v}),v&&!u.hidden&&(l=!0)}if(_e(e,s).forEach(h=>a.push({ok:!1,label:"Rule",msg:h})),e.validate&&o&&!o.error){const h=e.validate(s,o);h&&a.push({ok:!1,label:"Rule",msg:h})}return{ok:a.length>0&&a.every(h=>h.ok),items:a,coach:i,first:o,errors:n}}export{ie as D,oe as a,T as b,Z as c,Q as d,He as e,Ke as f,Ye as g,ae as h,Fe as i,Ge as j,qe as k,x as n,Ue as o,Te as p,ze as r,_e as s,ne as w};
