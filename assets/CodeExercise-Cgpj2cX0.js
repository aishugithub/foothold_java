const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/MemberList-DKfsp61x.js","assets/index-bKGtgwdj.js","assets/index-Ds2urtpT.css","assets/grade-CIlBGfYX.js","assets/programs-BSGSBUqq.js"])))=>i.map(i=>d[i]);
import{r as k,j as s,_ as Dt,l as qe,C as kt,p as At,t as Et,a as Ft,O as Rt,u as Nt,b as Mt,T as ht}from"./index-bKGtgwdj.js";import{r as Wt,b as Ve,c as jt,e as zt,f as Pt,g as $t,D as Ht,h as Ut,i as Vt,j as Kt,n as Tt,w as _t,o as Yt,k as qt,a as Gt}from"./grade-CIlBGfYX.js";import{s as Jt,u as Xt}from"./programs-BSGSBUqq.js";const r={bg:"#F1EEE6",surface:"#FBF9F4",card:"#FFFFFF",deep:"#EDE8DC",border:"#E7E0D2",borderStrong:"#D6CCB8",text:"#16294A",slate:"#40506A",muted:"#7A879B",navy:"#16294A",amber:"#E7A13E",bronze:"#B08343",blue:"#2B5FB3",green:"#1F7A4D",red:"#B0322F",orange:"#B0651F",purple:"#6B4FA8",teal:"#0E7C86",yellow:"#9A6B00",codeBg:"#FFFDF8",gutter:"#F5F1E8",kw:"#7A3E9D",str:"#1F7A4D",num:"#B0651F",com:"#8A97AB",fn:"#2B5FB3",termBg:"#16294A",termText:"#E7EAF0",termErr:"#FFA195",termIn:"#F0B860"},Gn="'Space Grotesk', system-ui, sans-serif",ue="'Space Mono', ui-monospace, Consolas, monospace",Q="ui-monospace, 'Cascadia Code', Consolas, 'Space Mono', monospace",ne=(e,t="18")=>e+t,Qt="// ✎",Ne=/^(\s*)\/\/ ✎.*$/;function Zt(e,t){const o=new Set(t);return e.split(`
`).map((a,l)=>o.has(l+1)?`${a.match(/^ */)[0]}${Qt} type line ${l+1} here`:a).join(`
`)}function en(e){var t;return(t=e.typeLines)!=null&&t.length&&e.show?Zt(e.show,e.typeLines):e.starter??""}const tn={Object:`
    equals(Object) : boolean | is it equal to the other object? (same object, unless the class overrides it)
    toString() : String | the object as text; println uses it
    hashCode() : int | a number for the object, used by HashSet
    getClass() : Class | the class this object was made from
    protected clone() : Object | a copy of the object (the class must implement Cloneable)
  `,Class:`
    getName() : String | the full name of the class
    getSimpleName() : String | the class name without its package
    getSuperclass() : Class | the parent class
    static forName(String) : Class | finds a class by its name, written as text
    getDeclaredFields() : Field[] | every field written in this class, private ones too
    getDeclaredMethods() : Method[] | every method written in this class, private ones too
    getDeclaredConstructors() : Constructor[] | every constructor written in this class
    getMethods() : Method[] | the public methods, inherited ones too
    getDeclaredField(String) : Field | the field with this name
    getMethod(String, Class...) : Method | the public method with this name and these parameter types
    getDeclaredMethod(String, Class...) : Method | the method with this name, private too
    getDeclaredConstructor(Class...) : Constructor | the constructor with these parameter types
    isInstance(Object) : boolean | is the object of this class?
  `,"String extends Object, Comparable<String>":`
    length() : int | how many characters
    charAt(int) : char | the character at that index (the first is 0)
    equals(Object) : boolean | same text? (use this, not ==)
    equalsIgnoreCase(String) : boolean | same text, capital or small letters
    trim() : String | a copy without spaces at both ends
    indexOf(String) : int | where the text first appears, -1 if it does not
    indexOf(char) : int | where the character first appears, -1 if it does not
    lastIndexOf(String) : int | where the text last appears, -1 if it does not
    substring(int) : String | the part from that index to the end
    substring(int, int) : String | the part from the first index up to, not including, the second
    toUpperCase() : String | a copy in capital letters
    toLowerCase() : String | a copy in small letters
    contains(String) : boolean | is this text somewhere inside?
    startsWith(String) : boolean | does it begin with this text?
    endsWith(String) : boolean | does it end with this text?
    replace(String, String) : String | a copy with every first text changed to the second
    replace(char, char) : String | a copy with every first character changed to the second
    split(String) : String[] | cut into pieces wherever this separator appears
    isEmpty() : boolean | true when the length is 0
    isBlank() : boolean | true when it is empty or only spaces
    repeat(int) : String | the text repeated that many times
    concat(String) : String | this text followed by the other
    compareTo(String) : int | dictionary order: negative = before, 0 = same, positive = after
    toCharArray() : char[] | the characters as an array
    static valueOf(int) : String | a number turned into text
    static valueOf(double) : String | a decimal number turned into text
    static valueOf(char) : String | a character turned into text
    static valueOf(Object) : String | any object turned into text
    static format(String, Object...) : String | builds text from a pattern such as "%.2f"
    static join(String, String...) : String | joins texts with a separator between them
  `,"StringBuilder extends Object":`
    append(String) : StringBuilder | adds text at the end
    append(char) : StringBuilder | adds a character at the end
    append(int) : StringBuilder | adds a number at the end
    insert(int, String) : StringBuilder | puts text in at that index
    reverse() : StringBuilder | turns the text back to front
    length() : int | how many characters
    charAt(int) : char | the character at that index
    deleteCharAt(int) : StringBuilder | removes the character at that index
    toString() : String | the finished text as a String
    append(Object) : StringBuilder | adds anything at the end, as text
    setCharAt(int, char) : void | replaces the character at that index
    indexOf(String) : int | where this text starts, -1 if it is not there
    setLength(int) : void | cuts the text to this length; 0 empties it
  `,"Math extends Object":`
    static max(int, int) : int | the larger of two whole numbers
    static max(double, double) : double | the larger of two decimal numbers
    static min(int, int) : int | the smaller of two whole numbers
    static min(double, double) : double | the smaller of two decimal numbers
    static abs(int) : int | the number without its minus sign
    static floorMod(int, int) : int | the remainder, never negative when you divide by a positive number
    static abs(double) : double | the decimal number without its minus sign
    static pow(double, double) : double | the first number to the power of the second
    static toRadians(double) : double | degrees turned into radians
    static sin(double) : double | the up-or-down part of a direction (angle in radians)
    static cos(double) : double | the sideways part of a direction (angle in radians)
    static sqrt(double) : double | square root
    static cbrt(double) : double | cube root
    static round(double) : long | the nearest whole number
    static ceil(double) : double | rounds up to a whole number
    static floor(double) : double | rounds down to a whole number
    static random() : double | a random number from 0.0 up to, not including, 1.0
    static hypot(double, double) : double | the longest side of a right triangle
    static PI : double | 3.14159...
    static E : double | 2.71828...
  `,"System extends Object":`
    static out : PrintStream | the screen: System.out.println(...)
    static in : InputStream | the keyboard: new Scanner(System.in)
    static err : PrintStream | the screen, for error messages
    static currentTimeMillis() : long | the time now, in milliseconds
    static nanoTime() : long | a very fine clock, to time a program
    static identityHashCode(Object) : int | the number Object's own hashCode() would give
    static exit(int) : void | stops the program (0 = all went well)
  `,"PrintStream extends Object":`
    println(String) : void | prints the text, then goes to a new line
    println(int) : void | prints a whole number, then goes to a new line
    println(double) : void | prints a decimal number, then goes to a new line
    println(Object) : void | prints the object's toString(), then goes to a new line
    println() : void | only goes to a new line
    print(String) : void | prints and stays on the same line
    print(int) : void | prints a whole number and stays on the same line
    printf(String, Object...) : PrintStream | prints with a pattern such as "%.2f"
  `,"InputStream extends Object":`
    read() : int | reads one byte, -1 at the end
    close() : void | closes it when you have finished
  `,"Number extends Object":`
    intValue() : int | the value as an int (a decimal part is cut off)
    longValue() : long | the value as a long (a decimal part is cut off)
    doubleValue() : double | the value as a double
  `,"Integer extends Number, Comparable<Integer>":`
    static parseInt(String) : int | text to int: "42" becomes 42
    static valueOf(int) : Integer | an int put in an Integer object
    static valueOf(String) : Integer | text to an Integer object
    static MAX_VALUE : int | the largest int, 2147483647
    static MIN_VALUE : int | the smallest int, -2147483648
    static toString(int) : String | a number turned into text
    static max(int, int) : int | the larger of two
    static min(int, int) : int | the smaller of two
    static sum(int, int) : int | the two added
    static compare(int, int) : int | negative = first is smaller, 0 = same, positive = larger
    static toBinaryString(int) : String | the number in binary, as text
    intValue() : int | the int inside the object
    equals(Object) : boolean | same value? (use this, not ==)
    compareTo(Integer) : int | negative = smaller, 0 = same, positive = larger
  `,"Long extends Number, Comparable<Long>":`
    static parseLong(String) : long | text to long
    static valueOf(long) : Long | a long put in a Long object
    static MAX_VALUE : long | the largest long
    static MIN_VALUE : long | the smallest long
    longValue() : long | the long inside the object
    equals(Object) : boolean | same value? (use this, not ==)
    compareTo(Long) : int | negative = smaller, 0 = same, positive = larger
  `,"Double extends Number, Comparable<Double>":`
    static parseDouble(String) : double | text to double: "12.5" becomes 12.5
    static valueOf(double) : Double | a double put in a Double object
    static valueOf(String) : Double | text to a Double object
    static MAX_VALUE : double | the largest double
    static MIN_VALUE : double | the smallest double above 0 (not a negative number)
    static compare(double, double) : int | negative = first is smaller, 0 = same, positive = larger
    static isNaN(double) : boolean | is it "not a number", such as 0.0 / 0?
    doubleValue() : double | the double inside the object
    equals(Object) : boolean | same value? (use this, not ==)
    compareTo(Double) : int | negative = smaller, 0 = same, positive = larger
  `,"Character extends Object, Comparable<Character>":`
    static isDigit(char) : boolean | is it 0 to 9?
    static isLetter(char) : boolean | is it a letter?
    static isLetterOrDigit(char) : boolean | is it a letter or a digit?
    static isUpperCase(char) : boolean | is it a capital letter?
    static isLowerCase(char) : boolean | is it a small letter?
    static isWhitespace(char) : boolean | is it a space, a tab or a new line?
    static toUpperCase(char) : char | the capital letter
    static toLowerCase(char) : char | the small letter
    static getNumericValue(char) : int | the digit as a number: '7' becomes 7
    static valueOf(char) : Character | a char put in a Character object
    charValue() : char | the char inside the object
    equals(Object) : boolean | same character? (use this, not ==)
    compareTo(Character) : int | negative = before, 0 = same, positive = after
  `,"Boolean extends Object, Comparable<Boolean>":`
    static parseBoolean(String) : boolean | true only for the text "true" (capitals do not matter)
    static valueOf(boolean) : Boolean | a boolean put in a Boolean object
    static TRUE : Boolean | the object for true
    static FALSE : Boolean | the object for false
    booleanValue() : boolean | the boolean inside the object
    equals(Object) : boolean | same value?
  `,"Comparable<T>":`
    compareTo(T) : int | negative = smaller, 0 = same, positive = larger
  `,"Iterable<T>":`
    iterator() : Iterator<T> | walks from the first item to the last
    forEach(Consumer) : void | does something with every item
  `,"Iterator<E>":`
    hasNext() : boolean | is there another item?
    next() : E | moves on and gives the next item
    remove() : void | takes out the item that next() gave last
  `,Runnable:`
    run() : void | the job the thread will do
  `,Cloneable:"",AutoCloseable:`
    close() : void | closes it when you have finished
  `,"Thread extends Object, Runnable":`
    start() : void | starts a new thread, which calls run()
    run() : void | the job itself (calling it directly starts no new thread)
    join() : void | wait here until that thread has ended
    join(long) : void | wait for it, at most this many milliseconds
    getName() : String | the thread's name
    setName(String) : void | gives the thread a name
    getPriority() : int | its priority, 1 to 10
    setPriority(int) : void | a hint to the scheduler, 1 to 10
    getState() : Thread.State | NEW, RUNNABLE, BLOCKED, WAITING, TIMED_WAITING or TERMINATED
    isAlive() : boolean | started and not ended yet?
    interrupt() : void | asks the thread to stop waiting or sleeping
    isInterrupted() : boolean | has someone asked it to stop?
    setDaemon(boolean) : void | true = a helper thread that does not keep the program running
    static sleep(long) : void | this thread pauses for that many milliseconds
    static currentThread() : Thread | the thread running this line
    static yield() : void | lets other threads have a turn
    static MAX_PRIORITY : int | 10
    static NORM_PRIORITY : int | 5
    static MIN_PRIORITY : int | 1
  `,"State extends Object":`
    name() : String | the state's name
    static NEW : Thread.State | made, not started yet
    static RUNNABLE : Thread.State | running, or ready to run
    static BLOCKED : Thread.State | waiting for a lock
    static WAITING : Thread.State | waiting for another thread, no time limit
    static TIMED_WAITING : Thread.State | waiting with a time limit, such as sleep
    static TERMINATED : Thread.State | run() has ended
  `,"Throwable extends Object":`
    getMessage() : String | the message that says what went wrong
    printStackTrace() : void | prints the error and the lines that led to it
    getCause() : Throwable | the exception behind this one, or null
    toString() : String | the exception's class name and its message
  `,"Exception extends Throwable":"","RuntimeException extends Exception":"","Error extends Throwable":"","ArithmeticException extends RuntimeException":"","NullPointerException extends RuntimeException":"","ClassCastException extends RuntimeException":"","IllegalArgumentException extends RuntimeException":"","IllegalStateException extends RuntimeException":"","NumberFormatException extends IllegalArgumentException":"","IndexOutOfBoundsException extends RuntimeException":"","ArrayIndexOutOfBoundsException extends IndexOutOfBoundsException":"","StringIndexOutOfBoundsException extends IndexOutOfBoundsException":"","NegativeArraySizeException extends RuntimeException":"","NoSuchElementException extends RuntimeException":"","InputMismatchException extends NoSuchElementException":"","InterruptedException extends Exception":"","CloneNotSupportedException extends Exception":"","ClassNotFoundException extends Exception":"","IOException extends Exception":"","FileNotFoundException extends IOException":"","EOFException extends IOException":"","NotSerializableException extends IOException":"","IllegalAccessException extends Exception":"","NoSuchMethodException extends Exception":"","NoSuchFieldException extends Exception":"","InvocationTargetException extends Exception":"","Scanner extends Object, AutoCloseable":`
    nextInt() : int | reads a whole number
    nextDouble() : double | reads a decimal number
    next() : String | reads one word
    nextLine() : String | reads the whole line, spaces too
    nextLong() : long | reads a very large whole number
    nextBoolean() : boolean | reads true or false
    hasNext() : boolean | is there another word to read?
    hasNextInt() : boolean | is the next word a whole number?
    hasNextDouble() : boolean | is the next word a number?
    hasNextLine() : boolean | is there another line to read?
    close() : void | closes the Scanner when you have finished
  `,"Arrays extends Object":`
    static toString(int[]) : String | the array as text: [5, 2, 9] (works for every type of array)
    static sort(int[]) : void | puts the array in order, smallest first (works for other types too)
    static fill(int[], int) : void | puts the same value in every box
    static copyOf(int[], int) : int[] | a copy of the array with the length you ask for
    static equals(int[], int[]) : boolean | same length and same values?
    static deepToString(Object[]) : String | a 2-D array as text
    static binarySearch(int[], int) : int | finds a value fast (the array must be sorted first)
    static asList(Object...) : List | the items as a list of fixed size
    static stream(Object[]) : Stream | a stream of the items
  `,"Collection<E> extends Iterable<E>":`
    size() : int | how many items are in it
    isEmpty() : boolean | true when there are no items
    contains(Object) : boolean | is this item in it?
    add(E) : boolean | puts an item in
    clear() : void | removes every item
    addAll(Collection) : boolean | adds every item of the other collection
    removeAll(Collection) : boolean | removes every item that is in the other collection
    retainAll(Collection) : boolean | keeps only the items that are in the other collection too
    containsAll(Collection) : boolean | is every item of the other collection in it?
    removeIf(Predicate) : boolean | removes every item that passes the test
    stream() : Stream<E> | a stream of the items, for filter, map and sorted
  `,"List<E> extends Collection<E>":`
    add(E) : boolean | adds an item at the end
    add(int, E) : void | puts an item in at that index; the rest move up
    get(int) : E | the item at that index (the first is 0)
    set(int, E) : E | replaces the item at that index
    size() : int | how many items are in the list
    remove(int) : E | takes out the item at that index; the rest move down
    remove(Object) : boolean | takes out the first item equal to this one
    contains(Object) : boolean | is this item in the list?
    indexOf(Object) : int | the index of the item, -1 if it is not there
    isEmpty() : boolean | true when there are no items
    clear() : void | removes every item
    static of(E...) : List<E> | a fixed list of these items
    lastIndexOf(Object) : int | the last index of this item, -1 if it is not there
    subList(int, int) : List<E> | the part from the first index up to, not including, the second
    sort(Comparator) : void | puts the list in the order the Comparator says; null = natural order
    replaceAll(UnaryOperator) : void | changes every item with the rule
    static of(E...) : List<E> | a ready list that can never be changed
  `,"ArrayList<E> extends Object, List<E>":`
    toString() : String | the list as text: [5, 2, 9]
  `,"Queue<E> extends Collection<E>":`
    offer(E) : boolean | joins the queue
    poll() : E | takes out the one in front; null if the queue is empty
    peek() : E | looks at the one in front without taking it out; null if empty
    remove() : E | takes out the one in front; an exception if the queue is empty
  `,"Deque<E> extends Queue<E>":`
    push(E) : void | puts it on top of the stack (at the front)
    pop() : E | takes the top one off; an exception if there is none
    addFirst(E) : void | adds at the front
    addLast(E) : void | adds at the back
    peekFirst() : E | looks at the front one; null if empty
    peekLast() : E | looks at the back one; null if empty
    pollFirst() : E | takes out the front one; null if empty
    pollLast() : E | takes out the back one; null if empty
  `,"ArrayDeque<E> extends Object, Deque<E>":"","LinkedList<E> extends Object, List<E>, Deque<E>":`
    getFirst() : E | the first item
    getLast() : E | the last item
    removeFirst() : E | takes out the first item
    removeLast() : E | takes out the last item
  `,"PriorityQueue<E> extends Object, Queue<E>":"","Set<E> extends Collection<E>":`
    add(E) : boolean | puts the item in; false if an equal one is already there
    contains(Object) : boolean | is an equal item in the set?
    size() : int | how many different items
    remove(Object) : boolean | takes the item out
    isEmpty() : boolean | true when there are no items
    clear() : void | removes every item
    static of(E...) : Set<E> | a ready set that can never be changed
  `,"HashSet<E> extends Object, Set<E>":`
    toString() : String | the set as text (in no fixed order)
  `,"LinkedHashSet<E> extends HashSet<E>":"","TreeSet<E> extends Object, Set<E>":`
    first() : E | the smallest item
    last() : E | the largest item
    higher(E) : E | the next larger item, null if there is none
    lower(E) : E | the next smaller item, null if there is none
    ceiling(E) : E | this item, or the next larger one
    floor(E) : E | this item, or the next smaller one
    headSet(E) : Set<E> | every item smaller than this one
    tailSet(E) : Set<E> | this item and every larger one
    descendingSet() : Set<E> | the items from largest to smallest
    toString() : String | the set as text, in order
  `,"Collections extends Object":`
    static sort(List) : void | puts the list in order, smallest first
    static max(Collection) : Object | the largest item
    static min(Collection) : Object | the smallest item
    static reverse(List) : void | turns the list back to front
    static swap(List, int, int) : void | swaps the items at two indexes
    static shuffle(List) : void | mixes the list in random order
    static frequency(Collection, Object) : int | how many times this item is in it
    static binarySearch(List, Object) : int | finds an item fast (the list must be sorted first)
    static reverseOrder() : Comparator | the natural order turned round: largest first
    static addAll(Collection, Object...) : boolean | adds all these items
    static unmodifiableList(List) : List | a view of the list that cannot be changed
  `,"Random extends Object":`
    nextInt(int) : int | a random whole number from 0 up to, not including, this one
    nextDouble() : double | a random number from 0.0 up to, not including, 1.0
    nextBoolean() : boolean | true or false at random
  `,"BigDecimal extends Number, Comparable<BigDecimal>":`
    add(BigDecimal) : BigDecimal | adds exactly
    subtract(BigDecimal) : BigDecimal | subtracts exactly
    multiply(BigDecimal) : BigDecimal | multiplies exactly
    divide(BigDecimal, int, RoundingMode) : BigDecimal | divides, keeping this many decimal places
    divide(BigDecimal) : BigDecimal | divides exactly; an error if the decimals never end (10 / 3)
    setScale(int, RoundingMode) : BigDecimal | rounds to this many decimal places
    compareTo(BigDecimal) : int | negative = smaller, 0 = same value, positive = larger
    scale() : int | how many digits are after the decimal point
    movePointRight(int) : BigDecimal | moves the decimal point right: 3.125 by 3 is 3125
    movePointLeft(int) : BigDecimal | moves the decimal point left: 3125 by 3 is 3.125
    negate() : BigDecimal | the same number with the opposite sign
    abs() : BigDecimal | the number without its minus sign
    signum() : int | -1 if negative, 0 if zero, 1 if positive
    pow(int) : BigDecimal | multiplied by itself that many times, exactly
    max(BigDecimal) : BigDecimal | the larger of the two
    min(BigDecimal) : BigDecimal | the smaller of the two
    remainder(BigDecimal) : BigDecimal | what is left after dividing
    stripTrailingZeros() : BigDecimal | the same value without zeros at the end: 2.50 is 2.5
    intValue() : int | the value as an int (the decimal part is cut off)
    longValue() : long | the value as a long (the decimal part is cut off)
    longValueExact() : long | the value as a long; an error if it does not fit exactly
    doubleValue() : double | the value as a double (it may no longer be exact)
    toBigInteger() : BigInteger | the whole part as a BigInteger
    toPlainString() : String | the number as text, never like 1E+3
    toString() : String | the number as text
    equals(Object) : boolean | same value AND same scale: 2.0 and 2.00 are not equal
    static valueOf(double) : BigDecimal | makes one from a double, as it is printed
    static valueOf(long) : BigDecimal | makes one from a whole number
    static ZERO : BigDecimal | the value 0
    static ONE : BigDecimal | the value 1
    static TEN : BigDecimal | the value 10
  `,"BigInteger extends Number, Comparable<BigInteger>":`
    add(BigInteger) : BigInteger | adds, however large the number
    subtract(BigInteger) : BigInteger | subtracts
    multiply(BigInteger) : BigInteger | multiplies, however large the number
    divide(BigInteger) : BigInteger | divides and drops the remainder
    mod(BigInteger) : BigInteger | what is left after dividing (never negative)
    remainder(BigInteger) : BigInteger | what is left after dividing
    pow(int) : BigInteger | multiplied by itself that many times
    gcd(BigInteger) : BigInteger | the greatest common divisor of the two
    compareTo(BigInteger) : int | negative = smaller, 0 = same, positive = larger
    negate() : BigInteger | the same number with the opposite sign
    abs() : BigInteger | the number without its minus sign
    signum() : int | -1 if negative, 0 if zero, 1 if positive
    max(BigInteger) : BigInteger | the larger of the two
    min(BigInteger) : BigInteger | the smaller of the two
    intValue() : int | the value as an int (wrong if it is too large)
    longValue() : long | the value as a long (wrong if it is too large)
    longValueExact() : long | the value as a long; an error if it is too large
    toString() : String | the number as text
    equals(Object) : boolean | same value?
    static valueOf(long) : BigInteger | makes one from a whole number
    static ZERO : BigInteger | the value 0
    static ONE : BigInteger | the value 1
    static TWO : BigInteger | the value 2
    static TEN : BigInteger | the value 10
  `,"RoundingMode extends Object":`
    static HALF_UP : RoundingMode | the nearest; exactly half goes up: 2.345 to 2.35
    static HALF_DOWN : RoundingMode | the nearest; exactly half goes down: 2.345 to 2.34
    static HALF_EVEN : RoundingMode | the nearest; exactly half goes to the even digit
    static DOWN : RoundingMode | just cuts the extra digits off
    static UP : RoundingMode | always away from zero
    static FLOOR : RoundingMode | always to the smaller number
    static CEILING : RoundingMode | always to the larger number
  `,"Map<K, V>":`
    put(K, V) : V | stores the value under that key (an old value is replaced)
    get(Object) : V | the value under that key, null if there is none
    getOrDefault(Object, V) : V | the value under that key, or the second one if there is none
    containsKey(Object) : boolean | is there such a key?
    remove(Object) : V | takes the key and its value out
    size() : int | how many pairs
    isEmpty() : boolean | no pairs at all?
    keySet() : Set<K> | all the keys, for a for-each loop
    values() : Collection<V> | all the values
    entrySet() : Set<Entry<K, V>> | all the pairs, for a for-each loop
    containsValue(Object) : boolean | is this value in it? (looks at every pair)
    putIfAbsent(K, V) : V | stores the value only if the key is new
    merge(K, V, BiFunction) : V | stores the value, or joins it to the old one with the rule
    forEach(BiConsumer) : void | does something with every key and value
    clear() : void | removes every pair
    static of(K, V) : Map<K, V> | a ready map that can never be changed
    static Entry : Entry | one pair: a key with its value
  `,"Entry<K, V>":`
    getKey() : K | the key of this pair
    getValue() : V | the value of this pair
    setValue(V) : V | changes the value of this pair in the map
  `,"HashMap<K, V> extends Object, Map<K, V>":"","LinkedHashMap<K, V> extends HashMap<K, V>":"","TreeMap<K, V> extends Object, Map<K, V>":`
    firstKey() : K | the smallest key
    lastKey() : K | the largest key
    floorKey(K) : K | this key, or the next smaller one
    ceilingKey(K) : K | this key, or the next larger one
  `,"Comparator<T>":`
    compare(T, T) : int | less than 0: the first comes first; more than 0: the second
    reversed() : Comparator<T> | the same order turned round
    thenComparing(Function) : Comparator<T> | what decides when the first rule says equal
    static comparing(Function) : Comparator | orders by the value this function gives
    static comparingInt(ToIntFunction) : Comparator | orders by the int this function gives
    static reverseOrder() : Comparator | largest first
    static naturalOrder() : Comparator | smallest first
  `,"Predicate<T>":`
    test(T) : boolean | does it pass?
    and(Predicate) : Predicate<T> | passes only if both tests pass
    or(Predicate) : Predicate<T> | passes if at least one test passes
    negate() : Predicate<T> | the opposite test
  `,"Function<T, R>":`
    apply(T) : R | gives the changed value
    andThen(Function) : Function<T, Object> | first this one, then the other
  `,"BiFunction<T, U, R>":`
    apply(T, U) : R | gives the result for the two values
  `,"UnaryOperator<T> extends Function<T, T>":"","BinaryOperator<T> extends BiFunction<T, T, T>":"","ToIntFunction<T>":`
    applyAsInt(T) : int | gives the int for this value
  `,"Consumer<T>":`
    accept(T) : void | does its work with this value
  `,"BiConsumer<T, U>":`
    accept(T, U) : void | does its work with these two values
  `,"Supplier<T>":`
    get() : T | gives a value
  `,"Stream<T>":`
    filter(Predicate) : Stream<T> | lets only the items through that pass the test
    map(Function) : Stream | changes every item
    sorted() : Stream<T> | in order, smallest first
    sorted(Comparator) : Stream<T> | in the order the Comparator says
    distinct() : Stream<T> | each different item once
    limit(long) : Stream<T> | only the first few
    skip(long) : Stream<T> | leaves out the first few
    takeWhile(Predicate) : Stream<T> | goes on until one item fails the test
    peek(Consumer) : Stream<T> | looks at each item on its way
    mapToInt(ToIntFunction) : IntStream | changes every item into an int
    forEach(Consumer) : void | does something with every item, and ends the stream
    toList() : List<T> | the items as a list that cannot be changed
    collect(Collector) : Object | gathers the items as the Collector says
    count() : long | how many items came through
    reduce(T, BinaryOperator) : T | joins all items into one, two at a time
    max(Comparator) : Optional<T> | the largest item, if there is one
    min(Comparator) : Optional<T> | the smallest item, if there is one
    findFirst() : Optional<T> | the first item, if there is one
    anyMatch(Predicate) : boolean | does at least one item pass?
    allMatch(Predicate) : boolean | do all items pass?
    noneMatch(Predicate) : boolean | does no item pass?
    static of(T...) : Stream<T> | a stream of these items
    static iterate(T, UnaryOperator) : Stream<T> | an endless stream: start, then the rule again and again
  `,IntStream:`
    sum() : int | all of them added up
    average() : OptionalDouble | the average, if there is at least one
    max() : OptionalInt | the largest, if there is one
    min() : OptionalInt | the smallest, if there is one
    count() : long | how many
    map(IntUnaryOperator) : IntStream | changes every number
    filter(IntPredicate) : IntStream | lets only the numbers through that pass the test
    forEach(IntConsumer) : void | does something with every number
    static range(int, int) : IntStream | from the first up to, not including, the second
    static rangeClosed(int, int) : IntStream | from the first up to and including the second
  `,"Collectors extends Object":`
    static toList() : Collector | gathers the items in a list
    static toSet() : Collector | gathers the items in a set
    static joining(String) : Collector | joins texts with this between them
    static groupingBy(Function) : Collector | a map: each group with the list of its items
    static groupingBy(Function, Collector) : Collector | a map: each group with what the second Collector makes of it
    static groupingBy(Function, Supplier, Collector) : Collector | the same, in the kind of map you choose
    static counting() : Collector | how many items
    static summingInt(ToIntFunction) : Collector | adds up one int of every item
    static averagingInt(ToIntFunction) : Collector | the average of one int of every item
  `,Collector:"","Optional<T> extends Object":`
    isPresent() : boolean | is there a value in the box?
    isEmpty() : boolean | is the box empty?
    get() : T | the value; an exception if the box is empty
    orElse(T) : T | the value, or this one if the box is empty
    map(Function) : Optional | changes the value, if there is one
    ifPresent(Consumer) : void | does something with the value, if there is one
  `,"OptionalDouble extends Object":`
    isPresent() : boolean | is there a value in the box?
    getAsDouble() : double | the value; an exception if the box is empty
    orElse(double) : double | the value, or this one if the box is empty
  `,"OptionalInt extends Object":`
    isPresent() : boolean | is there a value in the box?
    getAsInt() : int | the value; an exception if the box is empty
    orElse(int) : int | the value, or this one if the box is empty
  `,"LocalDate extends Object, Comparable<LocalDate>":`
    static of(int, int, int) : LocalDate | the date with this year, month and day
    static parse(String) : LocalDate | reads a date written like 2026-01-15
    static now() : LocalDate | today
    plusDays(long) : LocalDate | a new date, so many days later
    plusWeeks(long) : LocalDate | a new date, so many weeks later
    plusMonths(long) : LocalDate | a new date, so many months later
    plusYears(long) : LocalDate | a new date, so many years later
    minusDays(long) : LocalDate | a new date, so many days earlier
    getDayOfWeek() : DayOfWeek | MONDAY, TUESDAY and so on
    getDayOfMonth() : int | the day, 1 to 31
    getMonth() : Month | JANUARY, FEBRUARY and so on
    getMonthValue() : int | the month as a number, 1 to 12
    getYear() : int | the year
    lengthOfMonth() : int | how many days this month has
    isLeapYear() : boolean | does this year have a 29 February?
    isBefore(LocalDate) : boolean | is it earlier than the other date?
    isAfter(LocalDate) : boolean | is it later than the other date?
    format(DateTimeFormatter) : String | the date as text, in your pattern
  `,"DayOfWeek extends Object, Comparable<DayOfWeek>":`
    static SATURDAY : DayOfWeek | Saturday
    static SUNDAY : DayOfWeek | Sunday
    static MONDAY : DayOfWeek | Monday
    getValue() : int | 1 for Monday up to 7 for Sunday
  `,"Month extends Object, Comparable<Month>":`
    getValue() : int | 1 for January up to 12 for December
  `,"Period extends Object":`
    static between(LocalDate, LocalDate) : Period | the time between two dates in years, months and days
    getYears() : int | the full years
    getMonths() : int | the months left over
    getDays() : int | the days left over
  `,"ChronoUnit extends Object":`
    static DAYS : ChronoUnit | counts in days
    static WEEKS : ChronoUnit | counts in weeks
    between(LocalDate, LocalDate) : long | how many full units from the first date to the second
  `,"DateTimeFormatter extends Object":`
    static ofPattern(String) : DateTimeFormatter | a format such as dd/MM/yyyy
  `,"AtomicInteger extends Number":`
    get() : int | the value now
    set(int) : void | stores a new value
    incrementAndGet() : int | adds 1 and gives the new value, safely between threads
    getAndIncrement() : int | adds 1 and gives the old value, safely between threads
    addAndGet(int) : int | adds that many and gives the new value
    compareAndSet(int, int) : boolean | if it is the first value, makes it the second
  `,"Callable<V>":`
    call() : V | the job; gives back an answer
  `,"Future<V>":`
    get() : V | waits until the job has finished, then gives its answer
    isDone() : boolean | is the answer ready?
  `,"Executors extends Object":`
    static newFixedThreadPool(int) : ExecutorService | a team of that many threads
  `,ExecutorService:`
    submit(Callable<V>) : Future<V> | hands in a job, gives a receipt for its answer
    shutdown() : void | no more jobs; the threads end when the work is done
  `,"ReentrantLock extends Object":`
    lock() : void | takes the lock; waits if another thread has it
    unlock() : void | gives the lock back (write it in finally)
    tryLock() : boolean | takes the lock only if it is free now; false if it is not
    tryLock(long, TimeUnit) : boolean | waits for the lock at most this long
    isLocked() : boolean | does any thread hold it?
    isHeldByCurrentThread() : boolean | does this thread hold it?
    getHoldCount() : int | how many times this thread has taken it
  `,"TimeUnit extends Object":`
    static MILLISECONDS : TimeUnit | thousandths of a second
    static SECONDS : TimeUnit | seconds
    static MINUTES : TimeUnit | minutes
    sleep(long) : void | this thread pauses for that long
  `,"File extends Object, Comparable<File>":`
    exists() : boolean | is there a file or folder with this name?
    length() : long | the size in bytes, 0 if it is not there
    getName() : String | the name, without the folders before it
    getAbsolutePath() : String | the full path from the top folder
    isFile() : boolean | is it a file?
    isDirectory() : boolean | is it a folder?
    createNewFile() : boolean | makes an empty file; false if it was there already
    delete() : boolean | deletes it; false if it could not
    renameTo(File) : boolean | gives it a new name; false if it could not
    mkdir() : boolean | makes a folder with this name
    list() : String[] | the names of everything in this folder
    canRead() : boolean | may the program read it?
  `,"Writer extends Object, AutoCloseable":`
    write(String) : void | writes the text, with no new line after it
    write(int) : void | writes one character
    flush() : void | sends out what is still waiting to be written
    close() : void | writes what is waiting, then closes the file
  `,"FileWriter extends Writer":"","BufferedWriter extends Writer":`
    newLine() : void | starts a new line
  `,"PrintWriter extends Writer":`
    println(String) : void | writes the text and a new line, as System.out does
    println() : void | writes only a new line
    print(String) : void | writes the text and stays on the line
    printf(String, Object...) : PrintWriter | writes text with %d, %s and %.2f filled in
  `,"Reader extends Object, AutoCloseable":`
    read() : int | the next character as a number, -1 at the end
    close() : void | closes the file
  `,"FileReader extends Reader":"","BufferedReader extends Reader":`
    readLine() : String | the next line, null at the end of the file
  `,Serializable:"","OutputStream extends Object, AutoCloseable":`
    write(int) : void | writes one byte
    flush() : void | sends out what is still waiting to be written
    close() : void | closes it when you have finished
  `,"FileOutputStream extends OutputStream":"","FileInputStream extends InputStream":"","ByteArrayOutputStream extends OutputStream":`
    toByteArray() : byte[] | the bytes collected so far
    size() : int | how many bytes
  `,"ByteArrayInputStream extends InputStream":"","ObjectOutputStream extends OutputStream":`
    writeObject(Object) : void | saves a whole object (its class must be Serializable)
    writeInt(int) : void | saves an int
    writeDouble(double) : void | saves a double
  `,"ObjectInputStream extends InputStream":`
    readObject() : Object | reads an object back; cast it to its class
    readInt() : int | reads an int back
    readDouble() : double | reads a double back
  `,"Field extends Object":`
    getName() : String | the field's name
    getType() : Class | the field's type
    get(Object) : Object | the value of this field in that object
    getInt(Object) : int | the value of this int field in that object
    set(Object, Object) : void | puts a new value in this field of that object
    getModifiers() : int | public, private, static ... as a number for Modifier.toString
    setAccessible(boolean) : void | true opens a private field to this program
  `,"Method extends Object":`
    getName() : String | the method's name
    getReturnType() : Class | the type it gives back
    getParameterCount() : int | how many parameters it has
    isAnnotationPresent(Class) : boolean | does it carry this label, such as @Test?
    invoke(Object, Object...) : Object | calls the method on that object with these values
    getModifiers() : int | public, private, static ... as a number for Modifier.toString
    setAccessible(boolean) : void | true opens a private method to this program
  `,"Constructor extends Object":`
    newInstance(Object...) : Object | makes an object with this constructor
    getParameterCount() : int | how many parameters it has
    setAccessible(boolean) : void | true opens a private constructor to this program
  `,"RetentionPolicy extends Object":`
    static RUNTIME : RetentionPolicy | keep the label while the program runs, so reflection can see it
    static CLASS : RetentionPolicy | keep it in the .class file only
    static SOURCE : RetentionPolicy | the compiler reads it, then drops it
  `,"Modifier extends Object":`
    static toString(int) : String | the words, such as private static
    static isPrivate(int) : boolean | is it private?
    static isPublic(int) : boolean | is it public?
    static isStatic(int) : boolean | is it static?
  `,"Component extends Object":`
    setVisible(boolean) : void | shows it (true) or hides it (false)
    setEnabled(boolean) : void | can the user use it, or is it greyed out?
    setFont(Font) : void | the font of its text
    setForeground(Color) : void | the colour of its text
    setBackground(Color) : void | the colour behind it
    setPreferredSize(Dimension) : void | the size it would like to have
    setSize(int, int) : void | its width and height in pixels
    getWidth() : int | its width in pixels
    getHeight() : int | its height in pixels
    getFont() : Font | the font it uses now
    getForeground() : Color | the colour of its text now
    getBackground() : Color | the colour behind it now
    repaint() : void | asks for it to be drawn again
    isVisible() : boolean | is it shown?
    getSize() : Dimension | its width and height together
    getX() : int | how far from the left edge of its container
    getY() : int | how far from the top edge of its container
    setBounds(int, int, int, int) : void | its place and size: x, y, width, height
    setFocusable(boolean) : void | may it have the keyboard?
    requestFocusInWindow() : boolean | asks for the keyboard
    addMouseListener(MouseListener) : void | who is told about clicks on it
    addMouseMotionListener(MouseMotionListener) : void | who is told when the mouse moves over it
    addKeyListener(KeyListener) : void | who is told about keys, when it has the keyboard
  `,"Container extends Component":`
    add(Component) : Component | puts a part inside
    add(Component, Object) : void | puts a part in a place, such as BorderLayout.CENTER
    setLayout(LayoutManager) : void | how the parts inside are arranged
    remove(Component) : void | takes a part out
    removeAll() : void | takes every part out
    getComponentCount() : int | how many parts are inside
    getComponent(int) : Component | the part at that position (the first is 0)
  `,"JComponent extends Container":`
    setBorder(Border) : void | the edge or empty space around it
    setOpaque(boolean) : void | true = its background colour is painted
    setToolTipText(String) : void | a small note when the mouse rests on it
    paintComponent(Graphics) : void | Swing calls this to draw the part; override it to draw yourself
  `,"JPanel extends JComponent":"","JFrame extends Container":`
    setTitle(String) : void | the text in the title bar
    getTitle() : String | the text in the title bar now
    getContentPane() : Container | the area inside the frame, where the parts are
    addWindowListener(WindowListener) : void | who is told when the window opens or closes
    pack() : void | makes the window just large enough for its parts
    setDefaultCloseOperation(int) : void | what the X button does, such as JFrame.EXIT_ON_CLOSE
    setLocationRelativeTo(Component) : void | null = the middle of the screen
    setResizable(boolean) : void | can the user change its size?
    dispose() : void | closes this window
    static EXIT_ON_CLOSE : int | the X button ends the program
    static DISPOSE_ON_CLOSE : int | the X button closes only this window
  `,"JLabel extends JComponent":`
    setText(String) : void | changes the text it shows
    getText() : String | the text it shows now
    setHorizontalAlignment(int) : void | left, centre or right, such as JLabel.CENTER
    static CENTER : int | text in the middle
    static LEFT : int | text on the left
    static RIGHT : int | text on the right
  `,"JTextField extends JComponent":`
    getText() : String | what the user typed (always text)
    setText(String) : void | puts text in the box
    setEditable(boolean) : void | can the user type in it?
    addActionListener(ActionListener) : void | who is told when Enter is pressed in it
    setColumns(int) : void | how wide the box is
  `,"AbstractButton extends JComponent":`
    addActionListener(ActionListener) : void | who is told when it is clicked
    setText(String) : void | changes the words on it
    getText() : String | the words on it
    isSelected() : boolean | is it ticked?
    setSelected(boolean) : void | ticks it or clears the tick
  `,"JButton extends AbstractButton":"","JCheckBox extends AbstractButton":"","JRadioButton extends AbstractButton":"","JComboBox<E> extends JComponent":`
    getSelectedIndex() : int | the position of the chosen item (the first is 0)
    getSelectedItem() : Object | the chosen item; cast it to its type
    setSelectedIndex(int) : void | chooses the item at that position
    setSelectedItem(Object) : void | chooses this item
    addItem(E) : void | adds a choice to the list
    getItemCount() : int | how many choices
    addActionListener(ActionListener) : void | who is told when the choice changes
  `,ActionListener:`
    actionPerformed(ActionEvent) : void | Java calls this when the user acts
  `,"ActionEvent extends Object":`
    getSource() : Object | the part that was used (the button, for example)
    getActionCommand() : String | the text of the button that was used
  `,"Color extends Object":`
    static BLACK : Color | black
    static WHITE : Color | white
    static RED : Color | red
    static GREEN : Color | bright green
    static BLUE : Color | blue
    static YELLOW : Color | yellow
    static ORANGE : Color | orange
    static PINK : Color | pink
    static MAGENTA : Color | magenta
    static CYAN : Color | cyan
    static GRAY : Color | grey
    static LIGHT_GRAY : Color | light grey
    static DARK_GRAY : Color | dark grey
    getRed() : int | how much red, 0 to 255
    getGreen() : int | how much green, 0 to 255
    getBlue() : int | how much blue, 0 to 255
    darker() : Color | a darker version
    brighter() : Color | a brighter version
  `,"Font extends Object":`
    static PLAIN : int | ordinary letters
    static BOLD : int | thick letters
    static ITALIC : int | slanting letters
    getName() : String | the name of the font
    getSize() : int | its size in points
    getStyle() : int | PLAIN, BOLD, ITALIC or BOLD + ITALIC
    isBold() : boolean | is it bold?
    isItalic() : boolean | is it italic?
    deriveFont(float) : Font | the same font in another size
  `,"Dimension extends Object":`
    width : int | the width in pixels
    height : int | the height in pixels
  `,LayoutManager:"","BorderLayout extends Object, LayoutManager":`
    static CENTER : String | the middle, which takes the space left over
    static NORTH : String | along the top
    static SOUTH : String | along the bottom
    static EAST : String | the right side
    static WEST : String | the left side
  `,"GridLayout extends Object, LayoutManager":"","FlowLayout extends Object, LayoutManager":`
    static CENTER : int | parts in the middle of the row
    static LEFT : int | parts from the left
    static RIGHT : int | parts from the right
  `,"BorderFactory extends Object":`
    static createEmptyBorder(int, int, int, int) : Border | empty space: top, left, bottom, right
    static createLineBorder(Color) : Border | a thin line in this colour
    static createLineBorder(Color, int) : Border | a line in this colour and thickness
    static createTitledBorder(String) : Border | a line with a title in it
  `,"Graphics extends Object":`
    setColor(Color) : void | the colour for everything drawn after this
    setFont(Font) : void | the font for the text drawn after this
    drawLine(int, int, int, int) : void | a line from x1, y1 to x2, y2
    drawRect(int, int, int, int) : void | the outline of a rectangle: x, y, width, height
    fillRect(int, int, int, int) : void | a solid rectangle: x, y, width, height
    drawOval(int, int, int, int) : void | the outline of an oval in the box x, y, width, height
    fillOval(int, int, int, int) : void | a solid oval in the box x, y, width, height
    drawRoundRect(int, int, int, int, int, int) : void | a rectangle with round corners
    fillRoundRect(int, int, int, int, int, int) : void | a solid rectangle with round corners
    drawArc(int, int, int, int, int, int) : void | part of an oval: box, start angle, how many degrees
    fillArc(int, int, int, int, int, int) : void | a slice of an oval: box, start angle, how many degrees
    drawPolygon(int[], int[], int) : void | the outline through these corners: xs, ys, how many
    fillPolygon(int[], int[], int) : void | a solid shape through these corners: xs, ys, how many
    drawString(String, int, int) : void | text, starting at x with its base line at y
  `,"Graphics2D extends Graphics":`
    setStroke(Stroke) : void | how thick the lines are, such as new BasicStroke(5)
    rotate(double) : void | turns everything drawn after this (in radians)
  `,"MouseEvent extends Object":`
    getX() : int | how far from the left edge the mouse was
    getY() : int | how far from the top edge the mouse was
    getButton() : int | which button: 1 left, 2 middle, 3 right
    getClickCount() : int | 2 for a double click
    getSource() : Object | the part the mouse was on
  `,"KeyEvent extends Object":`
    getKeyCode() : int | the number of the key, such as KeyEvent.VK_LEFT
    getKeyChar() : char | the character the key types
    getSource() : Object | the part that has the keyboard
    static VK_LEFT : int | the left arrow key
    static VK_RIGHT : int | the right arrow key
    static VK_UP : int | the up arrow key
    static VK_DOWN : int | the down arrow key
    static VK_SPACE : int | the space bar
    static VK_ENTER : int | the Enter key
  `,MouseListener:"",MouseMotionListener:"",KeyListener:"","MouseAdapter extends Object, MouseListener, MouseMotionListener":"","KeyAdapter extends Object, KeyListener":"","Rectangle extends Object":`
    x : int | its left edge
    y : int | its top edge
    width : int | how wide it is
    height : int | how high it is
    contains(int, int) : boolean | is the point x, y inside it?
    intersects(Rectangle) : boolean | do the two boxes overlap?
  `,"Timer extends Object":`
    start() : void | begins to call its listener again and again
    stop() : void | stops calling
    isRunning() : boolean | is it working now?
    setDelay(int) : void | how many milliseconds between two calls
  `,"SwingUtilities extends Object":`
    static invokeLater(Runnable) : void | runs the job on the thread that draws the window
  `},Ge=new Set("byte short int long float double boolean char void".split(" ")),Ee=new Set("public private protected static final abstract synchronized transient volatile native default strictfp".split(" ")),nn=new Set("assert break case catch class continue do else enum extends finally for if implements import instanceof interface new package return super switch this throw throws try while true false null".split(" ")),ut=/(\/\/[^\n]*|\/\*[\s\S]*?(?:\*\/|$))|("(?:[^"\\\n]|\\.)*"?|'(?:[^'\\\n]|\\.)*'?)|(\d[\w]*(?:\.\d\w*|\.(?![\w.]))?)|([A-Za-z_$][\w$]*)|(->|\S)/g;function Ot(e){const t=[],o=[];ut.lastIndex=0;let a;for(;a=ut.exec(e);){const l=a.index,p=l+a[0].length,u=a[0];a[1]?o.push({s:l,e:u.startsWith("//")||!u.endsWith("*/")||u.length<4?p+1:p}):(a[2]&&o.push({s:l,e:u.length>1&&u.endsWith(u[0])?p:p+1}),a[3]&&o.push({s:l,e:p+1}),t.push({t:u,s:l,e:p,k:a[2]?u[0]==='"'?"str":"chr":a[3]?"num":a[4]?"id":"sym"}))}return{toks:t,quiet:o}}const X=(e,t=[],o=0,a=e)=>({name:e,args:t,dims:o,full:a}),je=X("Object"),J=e=>e&&e.k==="id"&&!nn.has(e.t)&&!Ee.has(e.t);function le(e,t){var u,g,b,m,f,v,T,U,D,B,I;if(!J(e[t]))return null;let o=e[t].t,a=o,l=[];for(t++;((u=e[t])==null?void 0:u.t)==="."&&J(e[t+1])&&!Ge.has(a);)a=e[t+1].t,o+="."+a,t+=2;if(((g=e[t])==null?void 0:g.t)==="<"){for(t++;e[t]&&e[t].t!==">";){if(e[t].t===","){t++;continue}if(e[t].t==="?"){if(t++,((b=e[t])==null?void 0:b.t)==="extends"||((m=e[t])==null?void 0:m.t)==="super"){const d=le(e,t+1);if(!d)return null;l.push(d[0]),t=d[1]}else l.push(je);continue}const z=le(e,t);if(!z)return null;if(l.push(z[0]),t=z[1],((f=e[t])==null?void 0:f.t)==="extends"){const d=le(e,t+1);if(!d)return null;t=d[1]}}if(((v=e[t])==null?void 0:v.t)!==">")return null;t++}let p=0;for(;((T=e[t])==null?void 0:T.t)==="["&&((U=e[t+1])==null?void 0:U.t)==="]";)p++,t+=2;return((D=e[t])==null?void 0:D.t)==="."&&((B=e[t+1])==null?void 0:B.t)==="."&&((I=e[t+2])==null?void 0:I.t)==="."?[{...X(a,l,p+1,o),many:!0},t+3]:[X(a,l,p,o),t]}const de=e=>(e.args.length?`${e.full}<${e.args.map(de).join(", ")}>`:e.full)+(e.many?"[]".repeat(e.dims-1)+"...":"[]".repeat(e.dims));function pe(e,t){if(t&&Object.hasOwn(t,e.name)){const o=t[e.name];return{...o,dims:o.dims+e.dims,many:e.many}}return e.args.length?{...e,args:e.args.map(o=>pe(o,t))}:e}const Ke=(e,t)=>Object.fromEntries(e.map((o,a)=>[o,t[a]||je])),Me=e=>{var t;return((t=le(Ot(e).toks,0))==null?void 0:t[0])||je},We=e=>{const t=[];let o=0,a="";for(const l of e)l==="<"&&o++,l===">"&&o--,l===","&&!o?(t.push(a.trim()),a=""):a+=l;return a.trim()&&t.push(a.trim()),t};let Ce=null;function ze(){if(Ce)return Ce;Ce=new Map;for(const[e,t]of Object.entries(tn)){const[,o,a,l]=e.match(/^(\w+)(?:<([^>]*)>)?(?:\s+extends\s+(.*))?$/),p=t.split(`
`).map(u=>u.trim()).filter(Boolean).map(u=>{const[,g,b,m,f,v]=u.match(/^((?:static |protected )*)(\w+)(?:\(([^)]*)\))? : (\S.*?) \| (.+)$/)||(()=>{throw new Error(`javaCatalogue.js, ${o}: cannot read "${u}"`)})();return{kind:m===void 0?"field":"method",name:b,type:Me(f),note:v,params:m===void 0?null:We(m).map(T=>({type:Me(T),name:""})),isStatic:g.includes("static"),access:g.includes("protected")?"protected":"public"}});Ce.set(o,{name:o,lib:!0,generics:a?We(a):[],supers:l?We(l).map(Me):[],members:p})}return Ce}function on(e){const{toks:t,quiet:o}=Ot(e),a=n=>e.lastIndexOf(`
`,n-1)+1,l=n=>{const i=a(n);return e.slice(i,n).match(/^\s*/)[0].length},p=n=>!e.slice(a(n.s),n.s).trim(),u=new Array(t.length).fill(-1);{const n=[];t.forEach((i,h)=>{var c;if(i.k==="sym")if(i.t==="("||i.t==="[")n.push(h);else if(i.t===")"||i.t==="]"){const x=n[n.length-1];x!==void 0&&t[x].t===(i.t===")"?"(":"[")&&(u[x]=h,u[h]=x,n.pop())}else(i.t==="}"||i.t===";"&&n.length&&!["for","try"].includes((c=t[n[n.length-1]-1])==null?void 0:c.t))&&(n.some(x=>t.slice(x,h).some(w=>w.t==="{"))||(n.length=0))})}const b=t.filter(n=>n.k==="sym"&&n.t==="{").length!==t.filter(n=>n.k==="sym"&&n.t==="}").length,m={open:-1,close:t.length,parent:null,kids:[]},f=new Array(t.length),v=[];let T=m;const U=n=>{T.close=n,T=T.parent};t.forEach((n,i)=>{if(b&&T!==m&&n.t==="class"&&l(n.s)===0){let h=i;for(;h>0&&Ee.has(t[h-1].t);)h--;if(p(t[h])&&t[h].s===a(t[h].s))for(;T!==m;)U(h)}if(n.k==="sym"&&n.t==="}"){if(T===m){f[i]=m;return}if(b&&p(n)){const h=l(n.s);if(h>T.indent){f[i]=T;return}for(;T.parent!==m&&T.indent>h;)U(i)}U(i),f[i]=T;return}if(f[i]=T,n.k==="sym"&&n.t==="{"){const h={open:i,close:t.length,parent:T,kids:[],indent:l(n.s)};T.kids.push(h),v.push(h),T=h}});const D=[];t.forEach((n,i)=>{var x,w,F,W,P;if(n.k!=="id"||!(["class","interface","enum"].includes(n.t)||n.t==="record"&&["(","<"].includes((x=t[i+2])==null?void 0:x.t))||((w=t[i-1])==null?void 0:w.t)==="."||!J(t[i+1]))return;const h={name:t[i+1].t,kind:n.t,generics:[],supers:[],members:[],outer:null,block:null,isStatic:!1,access:"package"};for(let A=i-1;A>=0&&Ee.has(t[A].t);A--)t[A].t==="static"&&(h.isStatic=!0),["private","public","protected"].includes(t[A].t)&&(h.access=t[A].t);let c=i+2;if(((F=t[c])==null?void 0:F.t)==="<"){const A=le(t,i+1);A&&(h.generics=A[0].args.map(K=>K.name),c=A[1])}if(n.t==="record"&&((W=t[c])==null?void 0:W.t)==="("&&u[c]>0){const A=u[c];for(let K=c+1;K<A;){const _=le(t,K);if(!_||!J(t[_[1]])){K++;continue}const Z={name:t[_[1]].t,type:_[0],isStatic:!1,at:_[1]};h.members.push({...Z,kind:"field",access:"private",note:""},{...Z,kind:"method",params:[],access:"public",note:"reads this part of the record"}),K=_[1]+1}c=A+1}for(;t[c]&&(t[c].t==="extends"||t[c].t==="implements"||t[c].t===",");){const A=le(t,c+1);if(!A)break;h.supers.push(A[0]),c=A[1]}((P=t[c])==null?void 0:P.t)==="{"&&(h.block=v.find(A=>A.open===c)),h.block&&(h.block.cls=h),D.push(h)}),v.forEach(n=>{var x,w;if(n.cls||((x=t[n.open-1])==null?void 0:x.t)!==")"||u[n.open-1]<0)return;let i=u[n.open-1]-1,h=i;for(;h>0&&t[h].t!=="new"&&i-h<12&&!["(",")",";","{","}"].includes(t[h].t);)h--;const c=((w=t[h])==null?void 0:w.t)==="new"&&le(t,h+1);c&&c[1]===i+1&&(n.cls={name:"",kind:"class",generics:[],supers:[c[0]],members:[],outer:null,block:n,access:"package"},D.push(n.cls))});const B=n=>{for(;n&&!n.cls;)n=n.parent;return n?n.cls:null};D.forEach(n=>{n.block&&(n.outer=B(n.block.parent))});const I=[],z=n=>{var h;const i=t[n-1];return!i||i.t==="@"?!i:(i.k==="sym"?[";","{","}","(",",",")",":",">"].includes(i.t):Ee.has(i.t)||i.t==="instanceof"||i.t==="else"||i.t==="do")||((h=t[n-2])==null?void 0:h.t)==="@"?!0:p(t[n])&&i.t!=="."&&i.t!=="new"&&i.t!=="return"},d=n=>{const i=f[n];for(;n<i.close&&!(f[n]===i&&t[n].t===";");)n++;return n},j=n=>{var c;let i=u[n]<0?n:u[n]+1;if(((c=t[i])==null?void 0:c.t)==="throws")for(;t[i]&&t[i].t!=="{"&&t[i].t!==";";)i++;const h=v.find(x=>x.open===i);return h?h.close:d(Math.min(i,t.length-1))},S=new Array(t.length).fill(-1);{const n=[];t.forEach((i,h)=>{for(;n.length&&u[n[n.length-1]]<h;)n.pop();n.length&&(S[h]=n[n.length-1]),(i.t==="("||i.t==="[")&&i.k==="sym"&&u[h]>h&&n.push(h)}),t.forEach((i,h)=>{S[h]>=0&&f[h].open>S[h]&&(S[h]=-1)})}let E=-1;t.forEach((n,i)=>{var H,ee,M,ie,re,Te,oe,ge,be,Se,he,Oe,me;if(n.t==="->"){const N=((H=t[i-1])==null?void 0:H.t)===")"&&u[i-1]>=0?t.slice(u[i-1]+1,i-1).filter(J):J(t[i-1])?[t[i-1]]:[],R=v.find(G=>G.open===i+1),te=R?R.close:S[i]>=0?u[S[i]]:d(i);N.length>1&&!t.slice(u[i-1]+1,i-1).some(G=>G.t===",")||N.forEach(G=>I.push({name:G.t,type:null,from:i,to:te}));return}if(i<E||!J(n)||!z(i))return;let h=i,c=[];if(((ee=t[i-1])==null?void 0:ee.t)===">"){let N=i-1,R=0;for(;N>0&&![";","{","}","("].includes(t[N].t);N--)if(t[N].t===">")R++;else if(t[N].t==="<"&&--R===0)break;if(t[N].t!=="<"||!(Ee.has((M=t[N-1])==null?void 0:M.t)||[";","{","}"].includes((ie=t[N-1])==null?void 0:ie.t)))return;c=t.slice(N+1,i-1).filter((te,ce)=>J(te)&&["<",","].includes(t[N+ce].t)&&(ce===0||t[N+ce].t===",")).map(te=>te.t),h=N}const x=le(t,i);if(!x||!J(t[x[1]])||Ge.has(t[x[1]].t))return;const[w,F]=x;if(e.slice(t[F-1].e,t[F].s).includes(`
`))return;const W=f[i],P=S[i],A=[];for(let N=h-1;N>=0&&Ee.has(t[N].t);N--)A.push(t[N].t);const K=B(W),_=(K==null?void 0:K.kind)==="interface",Z=A.find(N=>["private","public","protected"].includes(N))||(_?"public":"package");if(((re=t[F+1])==null?void 0:re.t)==="("){const N=u[F+1],R=N>=0?(Te=t[N+1])==null?void 0:Te.t:null;if(!(A.length||P<0&&(R==="{"||R==="throws"||_&&W===(K==null?void 0:K.block)))||!K||w.name==="var"||w.name==="record")return;const ce=[];let G=F+2;for(;N>=0&&G<N;){if(t[G].t===","||t[G].t==="final"){G++;continue}const Y=le(t,G);if(!Y||!J(t[Y[1]])){G++;continue}ce.push({type:Y[0],name:t[Y[1]].t}),G=Y[1]+1}const ke=Ke(c,[]);K.members.push({kind:"method",name:t[F].t,type:pe(w,ke),params:ce.map(Y=>({...Y,type:pe(Y.type,ke)})),isStatic:A.includes("static"),access:Z,note:"",at:F});return}if(w.name==="void"||P>=0&&t[P].t==="[")return;const O=P<0&&K&&(W===K.block||A.some(N=>N!=="final")),L=P>=0?j(P):W.close;let $=F;for(;J(t[$]);){let N=0,R=$+1;for(;((oe=t[R])==null?void 0:oe.t)==="["&&((ge=t[R+1])==null?void 0:ge.t)==="]";)N++,R+=2;const te={name:t[$].t,type:{...w,dims:w.dims+N},from:$,to:L};if(w.name==="var"&&(te.type=null,((be=t[R])==null?void 0:be.t)==="="?te.init=[R+1,d(R)]:((Se=t[R])==null?void 0:Se.t)===":"&&(te.each=[R+1,P>=0?u[P]:R+1])),O?K.members.push({kind:"field",name:te.name,type:te.type,isStatic:A.includes("static")||_,access:Z,note:"",at:$}):I.push(te),P>=0&&((he=t[P-1])==null?void 0:he.t)!=="for")break;const ce=f[R];for(;t[R]&&![",",";",")",":"].includes(t[R].t)||t[R]&&f[R]!==ce;)u[R]>R&&(R=u[R]),R++;if(((Oe=t[R])==null?void 0:Oe.t)!==","||t.slice($,R).some((G,ke)=>G.t==="("&&u[$+ke]<0)||!["=",",",";","["].includes((me=t[R+2])==null?void 0:me.t))break;$=R+1,E=Math.max(E,$+1)}}),D.filter(n=>n.kind==="enum"&&n.block).forEach(n=>{let i=!0;for(let c=n.block.open+1;c<n.block.close&&t[c].t!==";";c++)f[c]!==n.block||S[c]>=0||(i&&J(t[c])?(n.members.push({kind:"field",name:t[c].t,type:X(n.name),isStatic:!0,access:"public",note:"",at:c}),i=!1):t[c].t===","&&(i=!0));const h=(c,x,w,F,W)=>n.members.push({kind:"method",name:c,type:x,params:w,isStatic:F,access:"public",note:W});h("values",X(n.name,[],1),[],!0,"all the constants, as an array"),h("valueOf",X(n.name),[{type:X("String"),name:""}],!0,"the constant with this name"),h("name",X("String"),[],!1,"the constant's name"),h("ordinal",X("int"),[],!1,"its position in the list (the first is 0)")});const y=new Map;return t.forEach((n,i)=>{var x;if(n.t!=="extends"||!J(t[i-1])||!["<",","].includes((x=t[i-2])==null?void 0:x.t))return;const h=le(t,i+1),c=t[i-1].t;h&&y.set(c,y.has(c)&&de(y.get(c))!==de(h[0])?je:h[0])}),{code:e,toks:t,quiet:o,mate:u,blockAt:f,root:m,classes:D,vars:I,bounds:y,classOfBlock:B}}function sn(e,t){const{toks:o,mate:a,classes:l,vars:p}=e,u=d=>l.find(j=>j.name===d&&d),g=d=>u(d)||ze().get(d)||null,b=e.classOfBlock(e.blockAt[Math.min(t,o.length-1)]||e.root),m=(d,j=[])=>{const S=[],E=new Set,y=(i,h)=>{!i||E.has(i)||(E.add(i),S.push({c:i,map:h}),i.supers.forEach(c=>{const x=pe(c,h),w=g(c.name);w&&y(w,Ke(w.generics,x.args))}))};y(d,Ke(d.generics,j));const n=ze().get("Object");return E.has(n)||S.push({c:n,map:{}}),S},f=(d,j,S,E,y)=>{for(const{c:n,map:i}of m(d,j)){const h=n.members.filter(w=>w.name===S&&w.kind===E);if(!h.length)continue;const c=E==="method"?h.filter(w=>w.params.length===y):h,x=[...new Set((c.length?c:h).map(w=>w.type?de(pe(w.type,i)):""))];return x.length!==1||!x[0]?null:pe((c.length?c:h)[0].type,i)}return null};let v=0;const T=(d,j)=>{let S=null;for(const E of p)E.name===d&&E.from<j&&j<=E.to&&(!S||E.from>S.from)&&(S=E);if(S){if(S.type)return{type:S.type};if(S.init)return D(...S.init);if(S.each){const E=D(...S.each);return E!=null&&E.type?U(E.type):null}return null}for(let E=e.classOfBlock(e.blockAt[Math.min(j,o.length-1)]);E;E=E.outer)if(m(E).some(({c:y})=>y.members.some(n=>n.kind==="field"&&n.name===d))){const y=f(E,E.generics.map(n=>X(n)),d,"field");return y?{type:y}:null}return u(d)||ze().has(d)&&d!=="State"?{cls:!0,name:d}:null},U=d=>{if(d.dims)return{type:{...d,dims:d.dims-1}};const j=g(d.name),S=j&&m(j,d.args).find(E=>E.c.name==="Iterable");return S?{type:S.map.E||S.map.T||je}:null},D=(d,j)=>{if(v++>20||j<=d)return null;const S=B(j);return S&&S.start===d?S:null},B=d=>{var E,y,n,i,h,c,x,w,F,W,P,A,K,_,Z;const j=o[d-1];if(!j||v++>200)return null;if(j.k==="str")return{type:X("String"),start:d-1};if(j.t==="]"&&j.k==="sym"){const O=a[d-1];if(O<1)return null;const L=B(O);return!((E=L==null?void 0:L.type)!=null&&E.dims)||L.made?null:{type:{...L.type,dims:L.type.dims-1},start:L.start}}if(j.t===")"&&j.k==="sym"){const O=a[d-1];if(O<0)return null;let L=O-1;if(((y=o[L])==null?void 0:y.t)===">"){let H=0;do o[L].t===">"&&H++,o[L].t==="<"&&H--,L--;while(L>0&&H>0)}if(J(o[L])||["this","super"].includes((n=o[L])==null?void 0:n.t)){if(!J(o[L]))return null;let H=L;for(;((i=o[H-1])==null?void 0:i.t)==="."&&J(o[H-2]);)H-=2;if(((h=o[H-1])==null?void 0:h.t)==="new"){const M=le(o,H);return!M||M[1]!==O||!g(M[0].name)?null:{type:M[0],start:H-1}}if(L!==O-1)return null;const ee=O+1===d-1?0:1+I(O,d-1);if(((c=o[L-1])==null?void 0:c.t)==="."){const M=B(L-1);if(!M)return null;const ie=z(M,o[L].t,ee);return ie&&{type:ie,start:M.start}}for(let M=e.classOfBlock(e.blockAt[L]);M;M=M.outer)if(m(M).some(({c:ie})=>ie.members.some(re=>re.kind==="method"&&re.name===o[L].t))){const ie=f(M,M.generics.map(re=>X(re)),o[L].t,"method",ee);return ie&&{type:ie,start:L}}return null}if(((x=o[L])==null?void 0:x.k)==="id"&&!["return","else","do","case","throw","assert"].includes(o[L].t))return null;if(((w=o[O+1])==null?void 0:w.t)==="("&&a[O+1]>0){const H=le(o,O+2);if(H&&H[1]===a[O+1]&&H[1]+1<d-1){let ee=!0;for(let M=H[1]+1;M<d-1;M++)a[M]>M?M=a[M]:o[M].k==="sym"&&o[M].t!=="."&&(ee=!1);return ee&&g(H[0].name)?{type:H[0],start:O}:null}}const $=D(O+1,d-1);return $!=null&&$.type?{type:$.type,start:O}:null}if(j.k!=="id")return null;if(j.t==="this"){if(((F=o[d-2])==null?void 0:F.t)==="."){const L=u((W=o[d-3])==null?void 0:W.t);return L?{type:X(L.name,L.generics.map($=>X($))),self:L,start:d-3}:null}const O=e.classOfBlock(e.blockAt[d-1]);return O?{type:X(O.name,O.generics.map(L=>X(L))),self:O,start:d-1}:null}if(j.t==="super"){const O=e.classOfBlock(e.blockAt[d-1]);if(!O)return null;const L=O.supers.find($=>g($.name)&&O.kind!=="interface");return!L&&O.supers.length?null:{type:L||je,viaSuper:!0,start:d-1}}if(j.t==="class"&&((P=o[d-2])==null?void 0:P.t)==="."){const O=B(d-2);return O!=null&&O.cls?{type:X("Class"),start:O.start}:null}if(!J(j)||Ge.has(j.t))return null;if(((A=o[d-2])==null?void 0:A.t)==="."){const O=B(d-2);if(!O)return null;if(O.cls&&(l.find(ee=>{var M;return ee.name===j.t&&((M=ee.outer)==null?void 0:M.name)===O.name})||O.name==="Thread"&&j.t==="State"))return{cls:!0,name:j.t,start:O.start};if((K=O.type)!=null&&K.dims)return null;const L=O.self||g(O.cls?O.name:O.type.name),$=L&&f(L,((_=O.type)==null?void 0:_.args)||[],j.t,"field");return $?{type:$,start:O.start}:null}const S=T(j.t,d-1);return S&&{...S,start:d-1,isNew:((Z=o[d-2])==null?void 0:Z.t)==="new"}},I=(d,j)=>{let S=0;for(let E=d+1;E<j;E++)a[E]>E?E=a[E]:o[E].t===","&&e.blockAt[E]===e.blockAt[d]&&S++;return S},z=(d,j,S)=>{var y,n;if((y=d.type)!=null&&y.dims)return j==="clone"?d.type:null;const E=d.self||g(d.cls?d.name:d.type.name);return E?f(E,((n=d.type)==null?void 0:n.args)||[],j,"method",S):null};return{before:B,find:g,own:u,family:m,here:b}}const Pe=(e,t)=>e.quiet.some(o=>t>o.s&&t<o.e),$e=e=>{for(;e!=null&&e.outer;)e=e.outer;return e};function rn(e,t){var E,y;const o=e.slice(Math.max(0,t-200),t).match(/\.([A-Za-z_$][\w$]*)?$/);if(!o)return null;const a=o[1]||"",l=t-a.length-1,p=on(e);if(Pe(p,l)||Pe(p,l+1)||Pe(p,t))return null;const u=p.toks.findIndex(n=>n.s===l&&n.t===".");if(u<1||p.toks[u-1].t===".")return null;const g=e.slice(e.lastIndexOf(`
`,l)+1,l);if(/^\s*(import|package)\b/.test(g))return null;const b=sn(p,u),m=b.before(u);if(!m)return null;m.type&&!m.type.dims&&!m.self&&!b.find(m.type.name)&&p.bounds.has(m.type.name)&&(m.type=p.bounds.get(m.type.name));const f=(n,i,h)=>{const c=a.toLowerCase(),x=h.filter(w=>w.name.toLowerCase().startsWith(c));return x.length?{title:n,isStatic:i,dot:l,prefix:a,items:x}:null};if((E=m.type)!=null&&E.dims)return f(de(m.type),!1,[{kind:"field",name:"length",sig:"length",ret:"int",note:"how many boxes the array has (no brackets after it)"},{kind:"method",name:"clone",sig:"clone()",ret:de(m.type),note:"a copy of the array"}]);const v=!!m.cls,T=m.self||b.find(v?m.name:m.type.name);if(!T)return null;const U=$e(b.here),D=m.self||m.viaSuper,B=[],I=new Set,z=b.family(T,((y=m.type)==null?void 0:y.args)||[]),d=v?p.classes.filter(n=>n.name&&n.outer===T&&!(n.access==="private"&&$e(n)!==U)):[],j=n=>({kind:"class",name:n.name,sig:n.name,ret:n.kind,note:""});if(m.isNew)return f(T.name,!0,d.map(j));for(const{c:n,map:i}of z){if(v&&n!==T&&n.kind==="interface")continue;const h=n.lib?n.members:[...n.members.filter(c=>c.kind==="field"),...n.members.filter(c=>c.kind==="method")];for(const c of h){if(!!c.isStatic!==v||c.access==="private"&&(n!==T||$e(n)!==U||!U)||n.lib&&c.access==="protected"&&!D)continue;const x=(c.params||[]).map(W=>de(pe(W.type,i))),w=c.kind==="field"?c.name:`${c.name}(${x.join()})`;if(I.has(w))continue;I.add(w);const F=c.kind==="field"?c.name:`${c.name}(${x.map((W,P)=>c.params[P].name?`${W} ${c.params[P].name}`:W).join(", ")})`;B.push({kind:c.kind,name:c.name,sig:F,ret:c.type?de(pe(c.type,i)):"?",note:c.note})}}B.push(...d.map(j)),v&&/\bClass\s*<|\bjava\.lang\.(?:reflect|annotation)\b/.test(e)&&B.push({kind:"field",name:"class",sig:"class",ret:"Class",note:"the Class object that describes this class (reflection)"});const S=v?T.name:m.self?m.self.name||de(m.self.supers[0]):de(m.type);return f(S,v,B)}const mt=(e,t)=>{try{return rn(e,t)}catch(o){return console.warn("member list:",o),null}};function an(e,t){const[o,a]=k.useState(null),l=k.useRef(null),p=(b,m)=>a(f=>m?{code:b,found:m}:f&&null),u=(b,m)=>{if(!e)return;const f=mt(b,m);f||(l.current=null),p(b,f&&l.current===b.slice(0,f.dot)?null:f)},g=e&&o&&o.code===t?o.found:null;return{open:g,typed:u,moved:(b,m)=>{if(!g||b===m&&b===g.dot+1+g.prefix.length)return;const f=b===m?mt(t,b):null;p(t,f&&f.dot===g.dot?f:null)},hide:()=>{g&&(l.current=t.slice(0,g.dot),a(null))},close:()=>a(b=>b&&null)}}const ln=k.lazy(()=>Dt(()=>import("./MemberList-DKfsp61x.js"),__vite__mapDeps([0,1,2,3,4])).catch(()=>({default:()=>null}))),cn=new Set("abstract assert boolean break byte case catch char class continue default do double else enum extends final finally float for if implements import instanceof int interface long new package private protected public return short static super switch this throw throws try var void while true false null".split(" ")),dn=new Set("System String Scanner Math Integer Double Character Boolean Object out in println print printf nextInt nextLine nextDouble next length charAt equals main args".split(" "));function hn(e){const t=/(\/\/[^\n]*|\/\*[\s\S]*?(?:\*\/|$))|("(?:[^"\\\n]|\\.)*"?|'(?:[^'\\\n]|\\.)*'?)|(\b\d+(?:\.\d+)?[LlFfDd]?\b)|([A-Za-z_]\w*)|(\s+|.)/g,o=[];let a,l=0;for(;a=t.exec(e);){const[p,u,g,b,m]=a;let f=r.text,v={};u&&u.startsWith("// ✎")?(f=r.bronze,v.background=ne(r.amber,"2E")):u?(f=r.com,v.fontStyle="italic"):g?f=r.str:b?f=r.num:m&&cn.has(m)?(f=r.kw,v.fontWeight=600):m&&dn.has(m)&&(f=r.fn),o.push(s.jsx("span",{style:{color:f,...v},children:p},l++))}return o}const ft=22;function un({value:e,onChange:t,onRun:o,allowPaste:a=!1,minLines:l=6,readOnly:p=!1,label:u="Main.java",members:g=!1}){const b=k.useRef(null),m=k.useRef(null),f=k.useRef(null),[v,T]=k.useState(""),U=Math.max(l,e.split(`
`).length),D=an(g&&!p,e),B=(y,n,i=n)=>{t(y),D.typed(y,i),requestAnimationFrame(()=>{b.current&&(b.current.selectionStart=n,b.current.selectionEnd=i)})},I=y=>{const n=y.target.value,i=y.target.selectionStart,h=n.split(`
`),c=e.split(`
`),x=n.slice(0,i).split(`
`).length-1,w=c[x],F=h[x];if(h.length===c.length&&w!==F&&w!==void 0&&Ne.test(w)){let W=0;for(;W<w.length&&W<F.length&&w[W]===F[W];)W++;let P=0;for(;P<w.length-W&&P<F.length-W&&w[w.length-1-P]===F[F.length-1-P];)P++;const A=w.match(Ne)[1]+F.slice(W,F.length-P);h[x]=A,B(h.join(`
`),h.slice(0,x).join(`
`).length+(x?1:0)+A.length);return}t(n),D.typed(n,i)},z=y=>{const n=y.target,i=n.selectionStart,h=n.selectionEnd;if(y.key==="Escape"&&D.hide(),(y.ctrlKey||y.metaKey)&&y.key==="Enter"){y.preventDefault(),D.close(),o==null||o();return}if(i===h&&!y.ctrlKey&&!y.metaKey&&!y.altKey&&(y.key.length===1||y.key==="Backspace"||y.key==="Delete")){const c=e.lastIndexOf(`
`,i-1)+1,x=e.indexOf(`
`,i),w=x<0?e.length:x,F=e.slice(c,w).match(Ne);if(F){y.preventDefault();const W=F[1]+(y.key.length===1?y.key:"");B(e.slice(0,c)+W+e.slice(w),c+W.length);return}}if(y.key==="Tab"){y.preventDefault();const c=e.lastIndexOf(`
`,i-1)+1;if(y.shiftKey){const x=e.slice(c).match(/^ {1,4}/);x&&B(e.slice(0,c)+e.slice(c+x[0].length),Math.max(c,i-x[0].length))}else if(i!==h){const x=e.slice(c,h).replace(/^/gm,"    ");B(e.slice(0,c)+x+e.slice(h),i+4,c+x.length)}else B(e.slice(0,i)+"    "+e.slice(h),i+4);return}if(y.key==="Enter"){y.preventDefault();const c=e.lastIndexOf(`
`,i-1)+1,x=e.slice(c,i);let w=x.match(/^ */)[0];/\{\s*(\/\/.*)?$/.test(x)&&(w+="    ");const F=`
`+w;B(e.slice(0,i)+F+e.slice(h),i+F.length);return}if(y.key==="}"&&i===h){const c=e.lastIndexOf(`
`,i-1)+1,x=e.slice(c,i);if(/^ {4,}$/.test(x)){y.preventDefault(),B(e.slice(0,i-4)+"}"+e.slice(h),i-3);return}}if(y.key==="Backspace"&&i===h&&i>0){const c=e.lastIndexOf(`
`,i-1)+1,x=e.slice(c,i);x.length&&/^ +$/.test(x)&&x.length%4===0&&(y.preventDefault(),B(e.slice(0,i-4)+e.slice(i),i-4))}},d=y=>{a||(y.preventDefault(),T("Type it in yourself — that's how your fingers learn Java. ✍️"),setTimeout(()=>T(""),2600))},j=()=>{if(m.current&&b.current){const{scrollTop:y,scrollLeft:n}=b.current;m.current.style.transform=`translate(${-n}px, ${-y}px)`,f.current.style.transform=`translateY(${-y}px)`}};k.useLayoutEffect(j);const S={margin:0,padding:"10px 12px",fontFamily:Q,fontSize:14.5,lineHeight:`${ft}px`,whiteSpace:"pre",overflow:"auto",tabSize:4,border:"none",letterSpacing:0,fontVariantLigatures:"none",fontFeatureSettings:'"liga" 0, "calt" 0'},E=`min(${Math.min(U,22)*ft+36}px, max(170px, calc(var(--fh-vh, 1vh) * 100 - 190px)))`;return s.jsxs("div",{style:{border:`1.5px solid ${r.borderStrong}`,borderRadius:10,overflow:"hidden",background:r.codeBg,position:"relative"},children:[s.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,padding:"6px 12px",background:r.deep,borderBottom:`1px solid ${r.border}`,fontSize:12,color:r.slate},children:[s.jsx("span",{style:{width:9,height:9,borderRadius:5,background:r.amber}}),s.jsx("span",{style:{fontFamily:Q},children:u}),s.jsx("span",{style:{marginLeft:"auto",color:r.muted,fontSize:11},children:p?"read only":"Tab = indent · Ctrl+Enter = run"})]}),s.jsxs("div",{style:{display:"flex",height:E},children:[s.jsx("div",{style:{overflow:"hidden",minWidth:40,background:r.gutter,borderRight:`1px solid ${r.border}`,userSelect:"none"},children:s.jsx("div",{ref:f,"data-fh-gutter":!0,style:{...S,overflow:"visible",padding:"10px 8px",textAlign:"right",color:r.muted,willChange:"transform"},children:Array.from({length:Math.max(U,e.split(`
`).length)},(y,n)=>s.jsx("div",{children:n+1},n))})}),s.jsxs("div",{style:{position:"relative",flex:1,minWidth:0},children:[s.jsx("div",{"aria-hidden":!0,style:{position:"absolute",inset:0,overflow:"hidden",pointerEvents:"none"},children:s.jsxs("pre",{ref:m,"data-fh-code-layer":!0,style:{...S,overflow:"visible",minWidth:"100%",minHeight:"100%",boxSizing:"border-box",width:"max-content",color:r.text,willChange:"transform"},children:[hn(e),`
`]})}),s.jsx("textarea",{ref:b,value:e,readOnly:p,onChange:I,onKeyDown:p?void 0:z,onSelect:y=>D.moved(y.target.selectionStart,y.target.selectionEnd),onBlur:D.close,onScroll:j,onPaste:d,onDrop:d,spellCheck:!1,autoCorrect:"off",autoCapitalize:"off",autoComplete:"off","data-gramm":"false","aria-label":"Java code editor",style:{...S,position:"absolute",inset:0,width:"100%",height:"100%",resize:"none",outline:"none",background:"transparent",color:"transparent",caretColor:r.text}})]})]}),D.open&&s.jsx(k.Suspense,{fallback:null,children:s.jsx(ln,{list:D.open,pre:m,ta:b})}),v&&s.jsx("div",{style:{position:"absolute",left:"50%",bottom:12,transform:"translateX(-50%)",background:r.navy,color:"#fff",padding:"8px 14px",borderRadius:8,fontSize:13,boxShadow:"0 4px 14px rgba(0,0,0,.18)",whiteSpace:"nowrap"},children:v})]})}const mn=7;function fn({unitId:e,exam:t=!1,teacher:o=!1}={}){if(o)return!0;if(t)return!1;const a=String(e||"");if(/^LabExp/.test(a)||/^UnitTK_/.test(a))return!0;const l=a.match(/^Unit(\d+)_/);return!!l&&Number(l[1])>=mn}const pt=[1500,4e3,8e3],pn=e=>new Promise(t=>setTimeout(t,e*(1+Math.random()/2))),gt={};function Le(...e){const t=qe(),o=(t==null?void 0:t.rollNo)||"";return gt[o]=(gt[o]||Promise.resolve()).then(()=>gn(t,...e))}async function gn(e,t,o,a){for(let l=0;;l++){const p=await At(t,e,o,2e4);if(p&&!p.network&&p.code!=="DOWN")return p;if(l===pt.length)return{success:!1,code:"OFFLINE"};a==null||a(),await pn(pt[l])}}const bt={OFFLINE:"The checker could not be reached. Your program is still here. Check your internet and press Check again.",SESSION:"Your sign-in has expired. Sign in again, then press Check. Your program is still here.",TOO_LONG:"This program is too long to check.",UNKNOWN:"This program cannot be checked just now. Please tell your teacher.",SIGN_IN:"Sign in to open a solution.",NOT_LISTED:"Solutions are open to students on a class list. Ask your teacher to add your login.",OVER:"The time for this assignment has ended.",DONE:"This assignment is already submitted.",CLOSED:"Your teacher has not opened this assignment for you.",NOT_STARTED:"This attempt is not on the server. Reload the page.",NOT_YET:"Try a little more first: the solution opens after a few more checks."};async function Jn(e,t,o,a){const l=await Le(e,{unitId:t,courseId:kt.courseId,...o},a);return l.success?l:{...l,trouble:Be(l)}}const Be=e=>bt[e==null?void 0:e.code]||bt.OFFLINE,He=new Map,bn=()=>{var e;return(e=globalThis.crypto)!=null&&e.randomUUID?crypto.randomUUID():`${Date.now()}-${Math.random()}`};async function yn(e,t,o,{onPhase:a,onWait:l,attempt:p}={}){var D;const{results:u,runs:g}=await Wt(t,o,{onPhase:a});if(g.some(B=>{var I;return((I=B.error)==null?void 0:I.type)==="RunnerError"}))return{trouble:"Java could not start in this browser. Reload the page and try again.",first:g[0]};a==null||a("comparing");const b=`${((D=qe())==null?void 0:D.rollNo)||""}|${e}|${t.id}`,m=He.get(b),f=m&&m.code===o?m.cid:bn(),v=await Le(p?"asgCheck":"checkProgram",{unitId:e,attempt:p,exId:t.id,code:o,results:u,cid:f,courseId:kt.courseId},l);if(v.code==="OFFLINE"?He.set(b,{code:o,cid:f}):He.delete(b),!v.success)return{trouble:Be(v),first:g[0]||null};const T=v.coach>=0?g[v.coach]:null,U=t.kind!=="predict"?g[0]:v.ok?await Ve(t.code,{inputs:t.inputs||[],timeoutMs:t.timeoutMs||4e3}):null;return{ok:v.ok,items:v.items,coach:T?jt(T.error,o):null,first:U,errors:g.filter(B=>B.error&&!["HarnessError","NeedsInput"].includes(B.error.type)).map(B=>B.error.type),state:v.state||null,message:v.message,savedAt:v.programSaved}}async function Xn(e,t,o,a){const l=await Le("checkQuiz",{unitId:e,n:t,pick:o},a);return l.success?l:{trouble:l.code==="OFFLINE"?"The checker could not be reached. Check your internet and choose again.":Be(l)}}async function xn(e,t,o,a){const l=await Le(a?"asgHint":"programHint",{unitId:e,exId:t,n:o,attempt:a});return l.success?{text:l.hint}:{trouble:Be(l)}}async function wn(e,t){const o=await Le("programSolution",{unitId:e,exId:t});return o.success?{text:o.solution}:{trouble:Be(o)}}const yt=500;function vn(e){const t=k.useRef(null),[o,a]=k.useState(!1),[l,p]=k.useState(""),[u,g]=k.useState(!1);k.useEffect(()=>{if(!e)return;const f=t.current,v=zt(()=>a(Vt(f)));return()=>{v(),Pt(f)}},[e]),k.useEffect(()=>{if(!e||!o||!u)return;let f=!0,v=null;const T=async()=>{if(document.visibilityState==="visible"){const U=await Kt();f&&p(U)}f&&(v=setTimeout(T,yt))};return v=setTimeout(T,yt),()=>{f=!1,clearTimeout(v)}},[e,o,u]);const b=k.useCallback(async()=>{e&&await $t(t.current)},[e]),m=k.useCallback(f=>{p(""),g(f)},[]);return{slot:t,here:o,live:l,show:b,watch:m}}function Sn({win:e}){return s.jsxs("div",{style:{marginTop:12},children:[s.jsx("div",{style:{fontFamily:ue,fontSize:10.5,letterSpacing:1.2,color:r.bronze,marginBottom:4},children:"YOUR WINDOW (PRESS ▶ RUN, THEN USE IT HERE)"}),s.jsxs("div",{style:{border:`1.5px solid ${r.borderStrong}`,borderRadius:10,overflowX:"auto",overflowY:"hidden",background:"#eee",maxWidth:Ut+3,height:e.here?Ht+16:"auto"},children:[!e.here&&s.jsx("div",{style:{padding:"16px 14px",fontSize:13.5,color:r.slate},children:"🪟 Your window opens here. The first window takes several seconds."}),s.jsx("div",{ref:e.slot,"data-java-window":!0})]})]})}function Qn({title:e,width:t=300,height:o,children:a,caption:l,style:p}){return s.jsxs("figure",{style:{margin:0,maxWidth:"100%"},children:[s.jsxs("div",{style:{width:t,maxWidth:"100%",border:"1px solid #555",background:"#eee",boxShadow:"0 3px 10px rgba(22,41,74,.18)",fontFamily:"Arial, Helvetica, sans-serif",color:"#222"},children:[s.jsxs("div",{style:{background:"#5B9BD5",color:"#fff",fontSize:13,padding:"3px 6px",display:"flex",justifyContent:"space-between"},children:[s.jsx("span",{children:e}),s.jsx("span",{"aria-hidden":"true",children:"□ ×"})]}),s.jsx("div",{style:{height:o,position:"relative",overflow:"hidden",...p},children:a})]}),l&&s.jsx("figcaption",{style:{fontSize:12.5,color:r.muted,marginTop:4},children:l})]})}const kn={background:"linear-gradient(#fff, #C9DBEE)",border:"1px solid #7A8A99",fontSize:13,fontWeight:700,color:"#333",padding:"4px 14px",fontFamily:"Arial, Helvetica, sans-serif",textAlign:"center"},Zn=({children:e,style:t,...o})=>s.jsx("div",{style:{...kn,...t},...o,children:e});function Ct({style:e}){return s.jsx("div",{style:{fontSize:13.5,fontWeight:700,color:r.green,...e},children:"✓ Your program is saved."})}function En({prog:e,passed:t,where:o="lesson"}){if(!e.available)return null;if(t)return e.accountSolved?s.jsx(Ct,{style:{marginTop:10}}):null;const{code:a,saved:l,status:p,starter:u}=e,g=p==="saving"?"Saving…":p==="error"?"Could not save just now. Your work is still on this computer: please try again in a minute.":p==="expired"?"Your sign-in has expired. Sign in again, then press Resume later.":l&&l.code===a?Jt(l.at):l||a!==u?"Changes not saved yet":"",b=p==="error"||p==="expired";return s.jsxs("div",{style:{marginTop:12,display:"flex",gap:12,alignItems:"flex-start",flexWrap:"wrap",background:ne(r.blue,"0C"),border:`1px solid ${ne(r.blue,"33")}`,borderRadius:10,padding:"10px 12px"},children:[s.jsx("button",{onClick:e.resume,disabled:p==="saving",style:{flex:"0 0 auto",padding:"9px 16px",borderRadius:8,border:`1.5px solid ${r.blue}`,background:r.card,color:r.blue,fontWeight:700,fontSize:14,cursor:p==="saving"?"wait":"pointer",fontFamily:"inherit"},children:"🔖 Resume later"}),s.jsxs("div",{style:{flex:"1 1 240px",minWidth:0},children:[s.jsxs("div",{style:{fontSize:13,color:r.slate,lineHeight:1.55},children:["Out of time, or stuck on an error? Resume later keeps this unfinished program in your account, just as it is now. Open this ",o," again on any computer, look for the error, and carry on from where you stopped."]}),g&&s.jsx("div",{role:"status",style:{marginTop:4,fontSize:12.5,fontWeight:700,color:b?r.red:p==="saving"?r.muted:l&&l.code===a?r.green:r.bronze},children:g})]})]})}const jn=e=>{var t;return((t=e==null?void 0:e.error)==null?void 0:t.type)==="NeedsInput"?{...e,error:null,waiting:!0}:e},Tn=(e,t)=>({...e,stdout:((e==null?void 0:e.stdout)||"")+t+`
`,waiting:!1,pending:!0});function On({onSubmit:e}){const[t,o]=k.useState(""),a=k.useRef(null);return k.useEffect(()=>{var l;(l=a.current)==null||l.focus()},[]),s.jsx("input",{ref:a,value:t,onChange:l=>o(l.target.value),spellCheck:!1,autoComplete:"off","aria-label":"Type the input your program asks for, then press Enter",onKeyDown:l=>{l.key==="Enter"&&(l.preventDefault(),e(t))},style:{fontFamily:Q,fontVariantLigatures:"none",fontSize:13.5,lineHeight:1.55,color:r.termText,caretColor:r.termText,background:"rgba(255,255,255,.08)",border:"none",borderBottom:"1px dashed #8EA0BF",outline:"none",padding:"0 4px",margin:0,width:"min(100%, 28ch)",verticalAlign:"baseline"}})}function Cn(){return s.jsx("div",{style:{color:"#8EA0BF",fontFamily:Q,fontSize:12,marginTop:6},children:"⌨ Your program is waiting for input: type it above and press Enter."})}async function In(e){try{return await navigator.clipboard.writeText(e),!0}catch{}try{const t=document.createElement("textarea");t.value=e,t.setAttribute("readonly",""),t.style.position="fixed",t.style.opacity="0",document.body.appendChild(t),t.select();const o=document.execCommand("copy");return t.remove(),o}catch{return!1}}const Ln=/^Unit(\d+|CT\d+|TK)_\d+$/,Bn=500;function Dn({unitId:e,exam:t,spec:o,teacher:a}){if(t||!Ln.test(e||"")||/^xm/.test(o.id))return!1;const l=Et();return l==="on"||l==="off"&&!!a}function Ie(e){var t;return e==null||typeof e=="boolean"?"":typeof e=="string"||typeof e=="number"?String(e):Array.isArray(e)?e.map(Ie).join(""):Ie((t=e.props)==null?void 0:t.children)}const we=(e,t)=>(e=String(e??""),e.length>t?e.slice(0,t)+`
[cut]`:e),An="a rule about how the program is written is not met yet; the student can read it under the program";function Fn({spec:e,unitId:t,code:o,lastRun:a,verdict:l,changed:p}){var m,f;const u=e.kind==="predict",g=(m=e.tests)==null?void 0:m[0],b=a==null?void 0:a.error;return{unitId:t,exId:e.id,kind:e.kind,title:e.title,task:we(Ie(e.task).replace(/\s+/g," ").trim(),1500),code:we(o,6e3),...u?{program:we(e.code,6e3)}:{},...(f=e.typeLines)!=null&&f.length?{typeLines:e.typeLines}:{},...!u&&(g==null?void 0:g.expect)!==void 0&&!g.hidden?{expected:we(Tt(g.expect),1e3)}:{},...!u&&(a!=null&&a.stdout)?{output:we(a.stdout,1e3)}:{},...b?{error:we(b.type==="CompileError"?(a.compileErrors||[]).slice(0,5).map(v=>`line ${v.line}: ${v.msg}`).join(`
`):`${b.type}${b.line?` at line ${b.line}`:""}`,1e3)}:{},...l&&!l.ok?{failed:we(l.items.filter(v=>!v.ok).map(v=>`${v.label}: ${v.label==="Rule"?An:v.msg||""}`).join(`
`),1e3)}:{},changed:!!p}}const _e={BUSY:"The tutor is busy with other students. Please try again in a minute.",LIMIT:"You have used all your tutor questions for today. The hints under the task are still there, and you get new questions tomorrow.",FULL:"The tutor has answered all the questions it can for today. The hints under the task are still there. Please try again tomorrow.",OFF:"The tutor is switched off just now. The hints under the task are still there.",SESSION:"Your sign-in has expired. Sign in again to ask the tutor.",DOWN:"The tutor cannot answer just now. Please try again later. Everything else works as usual."};let It=null;const Ye=new Set;function xt(e){It=e,Ye.forEach(t=>t())}const Rn=()=>k.useSyncExternalStore(e=>(Ye.add(e),()=>Ye.delete(e)),()=>It),ve=e=>String(e||"").replace(/\s+/g,"");function Nn(e,t,o){const a=ve(t.solution);if(/\n/.test(String(t.solution||"").trim())&&ve(e).includes(a)&&!ve(o).includes(a))return!0;const l=String(t.solution||"").split(`
`).map(g=>g.trim()).filter(Boolean);if(t.kind==="predict"){const g=`${t.code}
${o}
${Ie(t.task)}`,b=(m,f)=>new RegExp(`(^|[^\\w.-])${f.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}(?![\\w]|\\.\\d)`).test(m);return l.some(m=>b(e,m)&&!b(g,m))}const p=ve(e),u=ve(o)+ve(Ie(t.task));return l.map(ve).some(g=>g.length>=8&&p.includes(g)&&!u.includes(g))}const Mn="That reply would have given too much away, so I held it back. Which line are you working on, and what do you think each part of that line does?";async function Wn({question:e,context:t,history:o,spec:a,code:l}){const p=qe();if(!p)return{ok:!1,why:"SESSION"};const{unitId:u,exId:g,...b}=t,m=await Ft(p,{unitId:u,exId:g,question:e,context:b,history:o});if(!m||!m.success||!m.reply){const f=m&&_e[m.code]?m.code:"DOWN";return f==="LIMIT"&&xt(0),{ok:!1,why:f}}return typeof m.left=="number"&&xt(m.left),{ok:!0,reply:Nn(m.reply,a,l)?Mn:m.reply}}const zn=e=>e.split(/`([^`\n]+)`/).map((t,o)=>o%2?s.jsx("code",{style:{fontFamily:Q,fontVariantLigatures:"none",fontSize:"0.94em"},children:t},o):t);function Pn({getContext:e,passed:t}){const[o,a]=k.useState(!1),[l,p]=k.useState([]),[u,g]=k.useState(""),[b,m]=k.useState(!1),f=Rn(),v=k.useRef(null),T=k.useRef(null),U=k.useRef(!0);if(k.useEffect(()=>(U.current=!0,()=>{U.current=!1}),[]),k.useEffect(()=>{var I;o&&((I=v.current)==null||I.focus({preventScroll:!0}))},[o]),k.useEffect(()=>{T.current&&(T.current.scrollTop=T.current.scrollHeight)},[l,b,o]),t&&!l.length)return null;const D=async()=>{const I=u.trim();if(!I||b)return;g(""),m(!0),p(d=>[...d,{me:!0,text:I}]);let z;try{z=await Wn({question:I,...e(),history:l.filter(d=>!d.trouble).slice(-4).map(({me:d,text:j})=>({me:!!d,text:j}))})}catch{z={ok:!1,why:"DOWN"}}if(U.current){if(m(!1),z.ok){p(d=>[...d,{text:z.reply}]);return}p(d=>[...d.slice(0,-1),{trouble:!0,text:_e[z.why]||_e.DOWN}]),g(d=>d||I)}};if(!o)return s.jsx("button",{"data-tutor-open":!0,onClick:()=>a(!0),style:{marginTop:12,padding:"9px 16px",borderRadius:8,border:`1.5px solid ${r.purple}`,background:r.card,color:r.purple,fontWeight:700,fontSize:14,cursor:"pointer",fontFamily:"inherit"},children:"💬 Ask the tutor"});const B=!!u.trim()&&!b;return s.jsxs("section",{"data-tutor":!0,"aria-label":"Ask the tutor",style:{marginTop:12,background:ne(r.purple,"0C"),border:`1px solid ${ne(r.purple,"55")}`,borderRadius:10,padding:"10px 12px"},children:[s.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10,flexWrap:"wrap"},children:[s.jsx("strong",{style:{fontSize:14.5,color:r.purple},children:"💬 Ask the tutor"}),Et()==="off"&&s.jsx(Rt,{}),s.jsx("span",{style:{marginLeft:"auto",fontSize:12.5,color:r.slate},children:f===null?"":`${f} question${f===1?"":"s"} left today`}),s.jsx("button",{onClick:()=>a(!1),"aria-label":"Close the tutor",style:{border:"none",background:"none",color:r.slate,fontSize:18,lineHeight:1,cursor:"pointer",padding:4},children:"×"})]}),s.jsx("div",{style:{fontSize:12.5,color:r.slate,lineHeight:1.5,margin:"2px 0 8px"},children:"It gives hints, not answers, and it can be wrong. Your question and your code go to an AI service, without your name. Your teacher can see your questions and the replies."}),s.jsxs("div",{ref:T,role:"log","aria-live":"polite",style:{maxHeight:"min(320px, calc(var(--fh-vh, 1vh) * 50))",overflowY:"auto"},children:[l.map((I,z)=>s.jsx("div",{style:{display:"flex",justifyContent:I.me?"flex-end":"flex-start",marginBottom:8},children:s.jsx("div",{style:{maxWidth:"88%",padding:"8px 12px",borderRadius:10,fontSize:14,lineHeight:1.6,whiteSpace:"pre-wrap",overflowWrap:"anywhere",color:I.trouble?r.orange:r.text,background:I.me?ne(r.purple,"1C"):r.card,border:`1px solid ${I.trouble?ne(r.orange,"66"):I.me?"transparent":r.border}`},children:I.me?I.text:zn(I.text)})},z)),b&&s.jsx("div",{style:{fontSize:13,color:r.slate,marginBottom:8},children:"The tutor is thinking…"})]}),s.jsxs("div",{style:{display:"flex",gap:8,alignItems:"flex-end"},children:[s.jsx("textarea",{ref:v,value:u,onChange:I=>g(I.target.value),maxLength:Bn,rows:2,"aria-label":"Your question to the tutor",placeholder:"What are you stuck on?",onKeyDown:I=>{I.key==="Enter"&&!I.shiftKey&&!I.nativeEvent.isComposing&&(I.preventDefault(),D())},style:{flex:1,minWidth:0,resize:"vertical",padding:"8px 10px",borderRadius:8,border:`1px solid ${r.borderStrong}`,background:r.card,color:r.text,fontFamily:"inherit",fontSize:16,lineHeight:1.45}}),s.jsx("button",{onClick:D,disabled:!B,style:{padding:"10px 18px",borderRadius:8,border:"none",background:B?r.purple:r.borderStrong,color:"#fff",fontWeight:700,fontSize:14,cursor:B?"pointer":"not-allowed",fontFamily:"inherit"},children:"Ask"})]})]})}const Ue={type:{label:"TYPE IT",color:r.blue,verb:"Type this program yourself, then run it."},typeGaps:{label:"TYPE IT",color:r.blue,verb:"Type the missing ✎ lines yourself, then run it."},write:{label:"WRITE IT",color:r.green,verb:"Write the program from scratch."},fix:{label:"FIX IT",color:r.red,verb:"This code is broken. Run it, read the error, fix it."},complete:{label:"COMPLETE IT",color:r.purple,verb:"Fill in the missing part."},modify:{label:"MODIFY IT",color:r.orange,verb:"Change the working program to do something new."},make:{label:"MAKE IT",color:r.amber,verb:"Your own program, start to finish."},predict:{label:"TRACE IT",color:r.teal,verb:"Don't run it — read it the way Java would, then type exactly what it prints."}};function $n({run:e,onInput:t,live:o}){var a,l,p,u;return e?s.jsxs(s.Fragment,{children:[(e.stdout||e.waiting)&&s.jsxs("pre",{style:{margin:0,fontFamily:Q,fontSize:13.5,lineHeight:1.55,whiteSpace:"pre-wrap",color:r.termText},children:[e.stdout,e.waiting&&t&&s.jsx(On,{onSubmit:t})]}),e.waiting&&t&&s.jsx(Cn,{}),o&&s.jsx("pre",{"data-live":!0,style:{margin:0,fontFamily:Q,fontSize:13.5,lineHeight:1.55,whiteSpace:"pre-wrap",color:r.termText},children:o}),!e.stdout&&!o&&e.gui&&!e.waiting&&!e.error&&s.jsx("div",{style:{color:"#8EA0BF",fontFamily:Q,fontSize:13},children:"(nothing printed: look at your window below)"}),!e.stdout&&!e.gui&&!e.waiting&&!e.error&&!((a=e.images)!=null&&a.length)&&!((l=e.html)!=null&&l.length)&&s.jsx("div",{style:{color:"#8EA0BF",fontFamily:Q,fontSize:13},children:"(the program ran but printed nothing)"}),(p=e.images)==null?void 0:p.map((g,b)=>s.jsx("img",{alt:`plot ${b+1}`,src:`data:image/png;base64,${g}`,style:{maxWidth:"100%",background:"#fff",borderRadius:6,marginTop:8}},b)),(u=e.html)==null?void 0:u.map((g,b)=>s.jsx("iframe",{title:`interactive chart ${b+1}`,srcDoc:g,sandbox:"allow-scripts",style:{width:"100%",height:420,border:0,background:"#fff",borderRadius:6,marginTop:8}},`h${b}`)),e.error&&s.jsx("pre",{style:{margin:e.stdout?"8px 0 0":0,fontFamily:Q,fontSize:13,whiteSpace:"pre-wrap",color:r.termErr},children:e.error.type==="CompileError"?e.compileErrors.map(g=>`${e.className}.java:${g.line}: error: ${g.msg}`).join(`
`):e.trace||`Exception in thread "main" ${e.error.type}${e.error.line?` (line ${e.error.line})`:""}`})]}):s.jsx("div",{style:{color:"#8EA0BF",fontFamily:Q,fontSize:13},children:"Output appears here when you press ▶ Run."})}function wt({c:e}){return s.jsxs("div",{style:{background:ne(r.red,"10"),border:`1px solid ${ne(r.red,"44")}`,borderRadius:10,padding:"12px 14px"},children:[s.jsxs("div",{style:{color:r.red,fontWeight:700,fontSize:14,marginBottom:4},children:["🩺 ",e.title]}),e.src&&s.jsxs("div",{style:{fontFamily:Q,fontSize:13,background:r.card,border:`1px solid ${r.border}`,borderRadius:6,padding:"4px 8px",margin:"6px 0",color:r.text},children:[s.jsxs("span",{style:{color:r.muted},children:["line ",e.line,": "]}),e.src]}),s.jsx("div",{style:{color:r.slate,fontSize:13.5,lineHeight:1.6},children:e.body}),e.tip&&s.jsxs("div",{style:{color:r.text,fontSize:13.5,marginTop:6},children:["👉 ",e.tip]})]})}const Hn=6e4,Un=10;let Lt=Date.now(),vt=null;typeof window<"u"&&["keydown","pointerdown","pointermove","wheel","touchstart","scroll"].forEach(e=>window.addEventListener(e,()=>{Lt=Date.now()},{passive:!0,capture:!0}));const St=()=>({secs:0,checks:0,runs:0,errors:[],lastFail:"",hints:0,solution:!1}),Vn=e=>String(e??"").replace(/\s+/g," ").trim().slice(0,120);function Kn({code:e,lines:t}){const o=new Set(t);return e.split(`
`).map((a,l)=>s.jsxs("div",{style:o.has(l+1)?{background:ne(r.amber,"2E"),boxShadow:`inset 3px 0 0 ${r.amber}`,margin:"0 -12px",padding:"0 12px",fontWeight:600}:void 0,children:[a||" ",o.has(l+1)&&s.jsx("span",{style:{color:r.bronze,fontWeight:400},children:"   ✎"})]},l))}function ei({spec:e,solved:t=!1,onPass:o,onReport:a,storageKey:l,unitId:p,exam:u}){var Qe,Ze,et,tt,nt,it,ot,st,rt,at;const g=(e.kind==="type"&&((Qe=e.typeLines)!=null&&Qe.length)?Ue.typeGaps:Ue[e.kind])||Ue.write,b=k.useMemo(()=>en(e),[e]),m=Xt({unitId:u?"":p||"lesson",progId:e.id,starter:b,solved:t,oldKey:`fh-code:${l||e.id}`}),{code:f,setCode:v}=u||m,[T,U]=k.useState("idle"),[D,B]=k.useState(null),[I,z]=k.useState(""),[d,j]=k.useState(null),[S,E]=k.useState(null),[y,n]=k.useState(0),[i,h]=k.useState((u==null?void 0:u.hints)||0),[c,x]=k.useState(!1),w=Nt();Mt();const[F,W]=k.useState(""),P=async()=>{const C=await In(R);W(C?"Copied ✓":"Copy did not work: select the code and press Ctrl+C"),setTimeout(()=>W(""),2500)},[A,K]=k.useState(t),_=!!e.served,[Z,O]=k.useState({hints:(u==null?void 0:u.said)||[],solution:"",state:null,message:""}),[L,$]=k.useState(""),[H,ee]=k.useState(!1),M=k.useRef([]),ie=k.useRef(null),re=k.useRef(0),Te=k.useRef({}),oe=k.useRef(St()),ge=k.useRef(t),be=k.useRef(a);be.current=a,k.useEffect(()=>{var C;oe.current.hints=Math.max(oe.current.hints,i),(C=u==null?void 0:u.onHints)==null||C.call(u,i,Z.hints)},[i]),k.useEffect(()=>{c&&(oe.current.solution=!0)},[c]),k.useEffect(()=>{const C=setInterval(()=>{!ge.current&&vt===Te.current&&document.visibilityState==="visible"&&Date.now()-Lt<Hn&&(oe.current.secs+=1)},1e3),V=()=>{var De;const se=oe.current;ge.current||se.secs<Un&&!se.checks&&!se.runs||((De=be.current)==null||De.call(be,{...se,errors:[...new Set(se.errors)].slice(0,8),solved:!1}),oe.current={...St(),hints:se.hints,solution:se.solution})},q=()=>{document.visibilityState==="hidden"&&V()};return document.addEventListener("visibilitychange",q),window.addEventListener("pagehide",V),()=>{clearInterval(C),document.removeEventListener("visibilitychange",q),window.removeEventListener("pagehide",V),V()}},[]);const Se=()=>{vt=Te.current};k.useEffect(()=>(_t(),Yt(U)),[]),k.useEffect(()=>{K(C=>C||t),t&&(ge.current=!0)},[t]);const he=e.tests||[],Oe=((Ze=he[0])==null?void 0:Ze.inputs)||[],me=_?e.hintCount||0:(e.hints||[]).length,N=_?Z.hints:e.hints||[],R=_?Z.solution:e.solution,te=y>=Math.max(2,me+1),ce=!u&&(_?w||!!((et=Z.state)!=null&&et.solution):e.solution&&(w||te)),G=async C=>{if(C>me)return;if(!_||Z.hints[C-1]){h(q=>Math.max(q,C));return}if(H)return;ee(!0);const V=await xn(p,e.id,C,u==null?void 0:u.attempt);if(ee(!1),V.trouble){$(V.trouble);return}$(""),O(q=>{const se=q.hints.slice();return se[C-1]=V.text,{...q,hints:se}}),h(q=>Math.max(q,C))},ke=async()=>{if(_&&!Z.solution){if(H)return;ee(!0);const C=await wn(p,e.id);if(ee(!1),C.trouble){$(C.trouble);return}$(""),O(V=>({...V,solution:C.text}))}x(!0)},Y=e.kind==="predict",fe=!!e.gui&&!Y,ye=vn(fe),Bt=async C=>{if(e.setup&&await Ve(e.setup.code,{timeoutMs:6e3}),!fe)return Ve(f,{inputs:C,timeoutMs:e.timeoutMs||4e3,onPhase:z});ye.watch(!1),await ye.show();const V=await Gt(f,{inputs:C,timeoutMs:e.timeoutMs||2e4,onPhase:z,gui:fe});return ye.watch(!0),{...V,gui:fe}},Ae=k.useRef([]),Fe=async C=>{if(D)return;const V=typeof C=="string";Ae.current=V?[...Ae.current,C]:[],B("run"),E(null),ie.current=f,V?j(se=>Tn(se,C)):(re.current++,oe.current.runs++);const q=jn(await Bt(Ae.current));q.error&&(M.current.push(q.error.type),oe.current.errors.push(q.error.type)),j(q),B(null),z("")},Je=async()=>{if(D)return;B("check"),re.current++,ie.current=f,fe&&(ye.watch(!1),await ye.show()),$("");const C=_?await yn(p,e,f,{onPhase:z,onWait:()=>z("waiting"),attempt:u==null?void 0:u.attempt}):await qt(e,f,{onPhase:z});if(C.trouble){C.first&&j(C.first),E(null),$(C.trouble),B(null),z("");return}const{ok:V,items:q,coach:se,first:De,errors:lt}=C;if(_&&O(ae=>({...ae,state:C.state,message:C.message||""})),M.current.push(...lt),oe.current.errors.push(...lt),j(De),E({ok:V,items:q,coach:se}),B(null),z(""),V){if(!A){K(!0),ge.current=!0;const ae=oe.current,xe=o==null?void 0:o({attempts:ae.checks+1,runs:ae.runs,errors:[...new Set(ae.errors)].slice(0,8),secs:ae.secs,hints:ae.hints,solution:ae.solution},f,_&&C.state?{recorded:!0,programSaved:C.savedAt}:void 0),ct=f;u||Promise.resolve(xe).then(dt=>m.markSolved(ct,dt&&dt.programSaved),()=>m.markSolved(ct))}}else{oe.current.checks++;const ae=q.find(xe=>!xe.ok);ae&&(oe.current.lastFail=Vn(ae.label+(ae.msg?": "+ae.msg:""))),n(xe=>xe+1),_?y>i&&G(i+1):h(xe=>Math.min(me,Math.max(xe,y)))}},Xe=k.useMemo(()=>d!=null&&d.error&&!S?jt(d.error,f):null,[d,S]),Re=(C,V="#fff",q=!1)=>({padding:"10px 18px",borderRadius:8,border:"none",background:q?r.borderStrong:C,color:V,fontWeight:700,fontSize:14,cursor:q?"not-allowed":"pointer",fontFamily:"inherit"});return s.jsx("div",{onPointerDownCapture:Se,onKeyDownCapture:Se,onFocusCapture:Se,style:{background:r.card,border:`1.5px solid ${A?ne(r.green,"66"):r.border}`,borderRadius:14,padding:18,marginTop:18,boxShadow:"0 1px 0 rgba(22,41,74,.04)"},children:s.jsxs("div",{className:"fh-ex",children:[s.jsxs("div",{children:[s.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,marginBottom:8,flexWrap:"wrap"},children:[s.jsx("span",{style:{fontFamily:ue,fontSize:11,letterSpacing:1.2,fontWeight:700,color:"#fff",background:g.color,padding:"3px 8px",borderRadius:5},children:g.label}),A&&s.jsx("span",{style:{fontSize:12,fontWeight:700,color:r.green},children:"✓ Solved"})]}),s.jsx("div",{style:{fontSize:17,fontWeight:700,color:r.text,marginBottom:6},children:e.title}),s.jsx("div",{style:{fontSize:13,color:r.muted,marginBottom:10},children:g.verb}),s.jsx("div",{style:{fontSize:14.5,color:r.slate,lineHeight:1.65},children:e.task}),(e.show||Y)&&s.jsxs("div",{style:{marginTop:12},children:[s.jsx("div",{style:{fontFamily:ue,fontSize:10.5,letterSpacing:1.2,color:r.bronze,marginBottom:4},children:Y?`TRACE THIS PROGRAM${(tt=e.inputs)!=null&&tt.length?` — THE USER TYPES ${e.inputs.map(C=>`"${C}"`).join(", ")}`:""}`:e.showLabel||((nt=e.typeLines)!=null&&nt.length?"TYPE THE ✎ LINES — DON'T COPY":"TYPE THIS — DON'T COPY")}),s.jsx("pre",{style:{margin:0,fontFamily:Q,fontSize:14,lineHeight:1.6,background:r.surface,border:`1px dashed ${r.borderStrong}`,borderRadius:8,padding:"10px 12px",color:r.text,userSelect:"none",whiteSpace:"pre-wrap",overflowWrap:"anywhere",fontVariantLigatures:"none"},children:Y?e.code:(it=e.typeLines)!=null&&it.length?s.jsx(Kn,{code:e.show,lines:e.typeLines}):e.show})]}),e.picture&&s.jsxs("div",{style:{marginTop:12},children:[s.jsx("div",{style:{fontFamily:ue,fontSize:10.5,letterSpacing:1.2,color:r.bronze,marginBottom:4},children:"WHAT YOUR WINDOW SHOULD LOOK LIKE"}),e.picture]}),((ot=he[0])==null?void 0:ot.expect)!==void 0&&!((st=he[0])!=null&&st.hidden)&&s.jsxs("div",{style:{marginTop:12},children:[s.jsxs("div",{style:{fontFamily:ue,fontSize:10.5,letterSpacing:1.2,color:r.bronze,marginBottom:4},children:[he[0].look?"WHAT THE CHECKER SHOULD SEE":"EXPECTED OUTPUT",Oe.length?` (when the user types ${Oe.map(C=>`"${C}"`).join(", ")})`:""]}),s.jsx("pre",{style:{margin:0,fontFamily:Q,fontVariantLigatures:"none",fontSize:13.5,lineHeight:1.55,background:r.termBg,color:r.termText,borderRadius:8,padding:"10px 12px",whiteSpace:"pre-wrap"},children:Tt(he[0].expect)||" "})]}),((rt=he[0])==null?void 0:rt.expect)===void 0&&e.expectNote&&s.jsxs("div",{style:{marginTop:12},children:[s.jsx("div",{style:{fontFamily:ue,fontSize:10.5,letterSpacing:1.2,color:r.bronze,marginBottom:4},children:e.expectNote.label||"EXPECTED OUTPUT (ONE POSSIBLE ORDER: THREADS TAKE TURNS AS THE SCHEDULER DECIDES)"}),s.jsx("pre",{style:{margin:0,fontFamily:Q,fontVariantLigatures:"none",fontSize:13.5,lineHeight:1.55,background:r.termBg,color:r.termText,borderRadius:8,padding:"10px 12px",whiteSpace:"pre-wrap"},children:e.expectNote.sample}),e.expectNote.note&&s.jsx("div",{style:{fontSize:13,color:r.slate,marginTop:4},children:e.expectNote.note})]}),me>0&&s.jsxs("div",{style:{marginTop:14},children:[N.slice(0,i).map((C,V)=>s.jsxs("div",{style:{background:ne(r.amber,"1A"),border:`1px solid ${ne(r.amber,"66")}`,borderRadius:8,padding:"8px 12px",fontSize:13.5,color:r.text,marginBottom:6,lineHeight:1.55},children:["💡 ",s.jsxs("strong",{children:["Hint ",V+1,":"]})," ",C]},V)),i<me&&s.jsx("button",{onClick:()=>G(i+1),disabled:H||y===0&&re.current===0,style:{background:"none",border:"none",color:y===0&&re.current===0?r.muted:r.bronze,fontWeight:700,fontSize:13,cursor:"pointer",padding:0,fontFamily:"inherit"},children:y===0&&re.current===0?"💡 Hints unlock after your first try":`💡 I'm stuck — show hint ${i+1}`})]}),ce&&!A&&s.jsx("div",{style:{marginTop:10},children:c?s.jsxs("div",{children:[w&&s.jsx(ht,{style:{marginTop:4}}),s.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap",margin:"6px 0 4px"},children:[s.jsx("div",{style:{fontFamily:ue,fontSize:10.5,letterSpacing:1.2,color:r.bronze},children:Y?"WHAT JAVA PRINTS — FIND WHERE YOUR TRACE WENT WRONG, THEN TYPE IT":"ONE CORRECT SOLUTION — STUDY IT, THEN TYPE IT"}),w&&s.jsx("button",{onClick:P,"data-copy-solution":!0,style:{marginLeft:"auto",padding:"4px 10px",borderRadius:7,border:`1.5px solid ${r.green}`,background:r.green,color:"#fff",fontWeight:700,fontSize:12,cursor:"pointer",fontFamily:"inherit"},children:"📋 Copy"})]}),F&&s.jsx("div",{role:"status",style:{fontSize:12.5,fontWeight:700,color:F.startsWith("Copied")?r.green:r.red,marginBottom:4},children:F}),s.jsx("pre",{"data-solution":!0,style:{margin:0,fontFamily:Q,fontVariantLigatures:"none",fontSize:13.5,lineHeight:1.6,background:r.surface,border:`1px dashed ${r.borderStrong}`,borderRadius:8,padding:"10px 12px",userSelect:w?"text":"none",cursor:w?"text":"default",whiteSpace:"pre-wrap",overflowWrap:"anywhere",color:r.text},children:R})]}):s.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap"},children:[s.jsx("button",{onClick:ke,disabled:H,style:{background:"none",border:"none",color:r.slate,fontSize:13,cursor:"pointer",textDecoration:"underline",padding:0,fontFamily:"inherit"},children:w&&!te?"Show solution":"Still stuck? Show one correct solution (you'll still type it)"}),w&&s.jsx(ht,{})]})})]}),s.jsxs("div",{style:{minWidth:0},children:[Y&&s.jsx("div",{style:{fontFamily:ue,fontSize:10.5,letterSpacing:1.2,color:r.bronze,marginBottom:4},children:"YOUR PREDICTION — TYPE THE OUTPUT, LINE BY LINE"}),s.jsx(un,{value:f,onChange:v,onRun:Y?Je:()=>Fe(),allowPaste:e.allowPaste||w,minLines:e.minLines||(Y?4:6),members:!Y&&fn({unitId:p,exam:!!u,teacher:w})}),s.jsxs("div",{style:{display:"flex",gap:8,marginTop:10,flexWrap:"wrap",alignItems:"center"},children:[!Y&&s.jsx("button",{onClick:()=>Fe(),disabled:!!D||T==="failed",style:Re(r.navy,"#fff",!!D),children:D==="run"?"Running…":"▶ Run"}),s.jsx("button",{onClick:Je,disabled:!!D||T==="failed",style:Re(r.green,"#fff",!!D),children:D==="check"?"Checking…":Y?"✓ Check my prediction":"✓ Check my answer"}),(e.starter!==void 0||((at=e.typeLines)==null?void 0:at.length))&&f!==b&&s.jsx("button",{onClick:()=>{v(b),j(null),E(null)},style:{...Re("transparent",r.slate),border:`1px solid ${r.border}`,fontWeight:600},children:"↺ Reset"}),s.jsxs("span",{style:{fontSize:12,color:r.muted,marginLeft:"auto"},children:[T==="loading"&&!D&&"⏳ Starting Java (the first visit takes about 30 s)…",D&&T!=="ready"&&"⏳ Waiting for Java to start…",D==="check"&&I==="comparing"&&"⏳ Comparing with the answer…",D==="check"&&I==="waiting"&&"⏳ The checker is busy. Trying again by itself…",D&&T==="ready"&&fe&&I!=="comparing"&&I!=="waiting"&&"⏳ Windows take a few seconds (longer the first time)…",T==="failed"&&s.jsx("span",{style:{color:r.red},children:"Java couldn't start — check your internet and reload."})]})]}),s.jsxs("div",{style:{marginTop:10,background:r.termBg,borderRadius:10,padding:"10px 14px",minHeight:70,maxHeight:340,overflow:"auto"},children:[s.jsx("div",{style:{fontFamily:ue,fontSize:10,letterSpacing:1.4,color:"#8EA0BF",marginBottom:6},children:Y?"JAVA'S OUTPUT":d!=null&&d.looked?"WHAT THE CHECKER SAW":"OUTPUT"}),Y&&!d?s.jsx("div",{style:{color:"#8EA0BF",fontFamily:Q,fontSize:13},children:"Java's real output appears here once your prediction is right."}):s.jsx($n,{run:d,onInput:Y?null:Fe,live:fe?ye.live:""})]}),fe&&s.jsx(Sn,{win:ye}),L&&s.jsx("div",{role:"status","data-trouble":!0,style:{marginTop:10,background:ne(r.orange,"14"),border:`1px solid ${ne(r.orange,"66")}`,borderRadius:10,padding:"10px 14px",fontSize:13.5,color:r.text,lineHeight:1.55},children:L}),Xe&&s.jsx("div",{style:{marginTop:10},children:s.jsx(wt,{c:Xe})}),S&&s.jsx("div",{style:{marginTop:10},children:S.ok?s.jsxs("div",{style:{background:ne(r.green,"14"),border:`1.5px solid ${r.green}`,borderRadius:10,padding:"12px 14px",color:r.green,fontWeight:700,fontSize:14.5},children:["🎉 Correct! ",e.success||Z.message||(Y?"Your trace matches Java exactly.":"Every test passed."),m.available&&m.accountSolved&&s.jsx(Ct,{style:{marginTop:6}})]}):s.jsxs(s.Fragment,{children:[S.coach&&s.jsx(wt,{c:S.coach}),s.jsx("div",{style:{marginTop:S.coach?8:0,background:r.surface,border:`1px solid ${r.border}`,borderRadius:10,padding:"10px 14px"},children:S.items.map((C,V)=>s.jsxs("div",{style:{fontSize:13.5,color:C.ok?r.green:r.red,padding:"3px 0",lineHeight:1.55},children:[C.ok?"✓":"✗"," ",s.jsx("strong",{children:C.label}),C.msg?s.jsxs("span",{style:{color:r.slate},children:[" — ",C.msg]}):""]},V))})]})}),Dn({unitId:p,exam:u,spec:e,teacher:w})&&s.jsx(Pn,{passed:A,getContext:()=>({spec:e,code:f,context:Fn({spec:e,unitId:p,code:f,lastRun:d,verdict:S,changed:ie.current!==null&&ie.current!==f})})}),!u&&!(A&&(S!=null&&S.ok))&&s.jsx(En,{prog:m,passed:A})]})]})})}export{Q as C,Qn as F,ue as M,En as R,Ct as S,r as T,Sn as W,un as a,jn as b,yn as c,On as d,Cn as e,In as f,ei as g,Zn as h,Gn as i,Xn as j,Jn as k,fn as m,xn as s,ne as t,vn as u,Tn as w};
