-- The content of the design proposal, taken from the old site on 30 December 2026.

INSERT INTO course (id, position, name, code, description, instructor, status) VALUES
  ('programming', 1, 'Programming Fundamentals', 'CCS 3271', 'Problem solving in Java: selections, loops, methods and arrays.', 'Dr. Sami Saad Albouq', 'open'),
  ('web', 2, 'Web Application Development', '', '', 'Dr. Sami Saad Albouq', 'soon');

INSERT INTO chapter (id, position, title, short) VALUES
  (1, 1, 'Introduction to Computers, Programs, and Java', 'Intro to Java'),
  (2, 2, 'Elementary Programming', 'Elementary programming'),
  (3, 3, 'Selections', 'Selections'),
  (4, 4, 'Mathematical Functions, Characters, and Strings', 'Math, characters, strings'),
  (5, 5, 'Loops', 'Loops'),
  (6, 6, 'Methods', 'Methods'),
  (7, 7, 'Single-Dimensional Arrays', 'Arrays'),
  (8, 8, 'Multidimensional Arrays', 'Multi-dimensional arrays');

INSERT INTO schedule_row (id, position, from_week, to_week, topic, due, chapter_id) VALUES
  (1, 1, 1, 2, 'Introduction to Computers, Programs, and Java', '', 1),
  (2, 2, 3, 4, 'Elementary Programming', 'Assignment 1 due', 2),
  (3, 3, 5, 6, 'Selections', '', 3),
  (4, 4, 7, 8, 'Mathematical Functions, Characters, and Strings', 'Midterm exam', 4),
  (5, 5, 9, 10, 'Loops', 'Assignment 2 due', 5),
  (6, 6, 11, 12, 'Methods', 'Assignment 3 due', 6),
  (7, 7, 13, 14, 'Single-Dimensional Arrays', 'Assignment 4 due', 7),
  (8, 8, 15, 15, 'Multidimensional Arrays', '', 8),
  (9, 9, 16, 16, 'Review for the final exam', 'Final exam', NULL);

INSERT INTO file (id, chapter_id, type, name, file_name, size, url, visible, created_at) VALUES
  ('ch1-slides', 1, 'slides', 'Slides', 'chapter-1.pdf', 724992, 'https://www.dropbox.com/scl/fi/y472kwd33s70f5wenxcmg/chapter-1.pdf?rlkey=11zjfutrts45np1vb7cjlg91j&dl=0', 1, 1),
  ('ch1-lab-0', 1, 'lab', 'Lab 0', 'Lab-0.pdf', 115712, 'https://www.dropbox.com/scl/fi/yrswcu2odv23toks8vu1q/Lab-0.pdf?rlkey=45lp9712z12nt5a8y037ny8ag&dl=0', 1, 2),
  ('ch1-lab-1', 1, 'lab', 'Lab 1', 'Lab-1-1.pdf', 98304, 'https://www.dropbox.com/scl/fi/6wczhwtyuwwuqlr2qzlob/Lab-1-1.pdf?rlkey=f2mobe9erx6bszcgknn1nujwe&dl=0', 1, 3),
  ('ch1-lab-2', 1, 'lab', 'Lab 2', 'Lab-1-2.pdf', 122880, 'https://www.dropbox.com/scl/fi/fg0ew21ds75q6tyscg7vl/Lab-1-2.pdf?rlkey=1gfvav4h2w25c3y6tgcozexic&dl=0', 1, 4),
  ('ch2-slides-part-1', 2, 'slides', 'Slides, part 1', 'chapter-2_1.pdf', 735232, 'https://www.dropbox.com/scl/fi/tict0uxnuv3l0zgtx9m2r/chapter-2_1.pdf?rlkey=c861jpz5v7jn5b2t5ozi6h4jv&dl=0', 1, 5),
  ('ch2-slides-part-2', 2, 'slides', 'Slides, part 2', 'chapter-2-2.pdf', 999424, 'https://www.dropbox.com/scl/fi/vhk4flyqy4thxrlulgdim/chapter-2-2.pdf?rlkey=qcoieyqjl6k9u6hp2j7y1oimn&dl=0', 1, 6),
  ('ch2-lab-1', 2, 'lab', 'Lab 1', 'Lab-2_1.pdf', 118784, 'https://www.dropbox.com/scl/fi/bi592ltke5kn62q4kaud0/Lab-2_1.pdf?rlkey=dno3fnb323ble3z9f9yn8gu62&dl=0', 1, 7),
  ('ch3-slides', 3, 'slides', 'Slides', 'chapter-3.pdf', 346112, 'https://www.dropbox.com/scl/fi/hvmcm23qpwsyh8ch9vqpu/chapter-3.pdf?rlkey=o8ke13b1gt7z6235nxg7789cq&dl=0', 1, 8),
  ('ch3-lab-1', 3, 'lab', 'Lab 1', 'Lab-3.pdf', 146432, 'https://www.dropbox.com/scl/fi/frr86ndq7k6x8r8q2gll1/Lab-3.pdf?rlkey=vf55kbljj7rmrjkc5owcgsse3&dl=0', 1, 9),
  ('ch4-slides', 4, 'slides', 'Slides', 'chapter-4.pdf', 1258291, 'https://www.dropbox.com/scl/fi/pyorpcffbq0y73ktwob1k/chapter-4.pdf?rlkey=0ld1iln55u42u28dtkwuso6cd&dl=0', 1, 10),
  ('ch4-lab-1', 4, 'lab', 'Lab 1', 'Lab-4.pdf', 102400, 'https://www.dropbox.com/scl/fi/x9fui09hc6ugbz9f3bf1r/Lab-4.pdf?rlkey=3pvj1zhxp5fzkx6ksa28ha8sq&dl=0', 1, 11),
  ('ch5-slides', 5, 'slides', 'Slides', 'chapter-5.pdf', 373760, 'https://www.dropbox.com/scl/fi/jo5li26ej06ixpsyi8f6o/chapter-5.pdf?rlkey=foizby4fcq895b9mnm0vwfz1v&dl=0', 1, 12),
  ('ch5-lab-1', 5, 'lab', 'Lab 1', 'Lab-5.pdf', 101376, 'https://www.dropbox.com/scl/fi/2lvs74iigi3qou6td6h0d/Lab-5.pdf?rlkey=ckqih5qpswh41n1orsf7y57yd&dl=0', 1, 13),
  ('ch6-slides', 6, 'slides', 'Slides', 'Chapter-6-1.ppt', 1153434, 'https://www.dropbox.com/scl/fi/g6919psgz3c4c8n5lhnuh/Chapter-6-1.ppt?rlkey=hsgvnrunsodeya2854k4sts1f&dl=0', 1, 14),
  ('ch6-lab-1', 6, 'lab', 'Lab 1', 'Lab-6.pdf', 71680, 'https://www.dropbox.com/scl/fi/b7ho0etefer0c4hbm0t6h/Lab-6.pdf?rlkey=uutr3w2sf9vviu2vqiyu0mpd1&dl=0', 1, 15),
  ('ch7-slides', 7, 'slides', 'Slides', 'chapter-7.pdf', 322560, 'https://www.dropbox.com/scl/fi/ar1nxw0v4r6x9w74jjvnc/chapter-7.pdf?rlkey=rk2gok7sb4lp6dfd0pgi95l0a&dl=0', 1, 16),
  ('ch7-lab-1', 7, 'lab', 'Lab 1', 'Lab-7.pdf', 94208, 'https://www.dropbox.com/scl/fi/8oamfcfbqt2rxng5jac59/Lab-7.pdf?rlkey=iybl774lil55tiga9nx5jyyaf&dl=0', 1, 17),
  ('sample-folder', NULL, 'sample', 'Sample folder', 'ch01_SamiAlbouq-2.zip', 0, 'https://www.dropbox.com/scl/fi/9m74bej4q000ofgwq3zu7/ch01_SamiAlbouq-2.zip?rlkey=xm33d2oeza2dsfuvclt6p3nnh&st=6eg0uvkd&dl=0', 1, 18);

INSERT INTO practice_set (id, chapter_id, title, unit, note, created_at) VALUES
  ('java-basics', 1, 'Java output and math operations', 'question', '', 1),
  ('variables', 2, 'Variables and data', 'question', '', 2),
  ('operators', 2, 'Unary operators', 'question', '', 3),
  ('logic', 3, 'Logic and control flow', 'scenario', 'Scenarios 2 to 5 are missing', 4);

INSERT INTO question (id, set_id, position, label, title, ask, output, code, steps, published) VALUES
  (1, 'java-basics', 1, '1', 'The basic calculator output', 'Print the result of 15 + 30. The output must look like a math equation on a single line.', 'The sum of 15 and 30 is: 45', 'System.out.println("The sum of 15 and 30 is: " + (15 + 30));', 'Step | Action | Result
1 | Calculate (15 + 30) | 45
2 | Combine text with number | "The sum... is: 45"
3 | Final output | Prints and moves to the next line', 1),
  (2, 'java-basics', 2, '2', 'Drawing a square border', 'Use print and println to draw a 3 by 3 square of asterisks. The middle should be empty.', '***
* *
***', 'System.out.println("***");
System.out.print("*");
System.out.print(" ");
System.out.println("*");
System.out.println("***");', 'Line | Method used | Effect
Top | println | Prints 3 stars and moves down
Middle | print | Keeps the cursor on the same line to build the hollow part
Bottom | println | Finishes the shape', 1),
  (3, 'java-basics', 3, '3', 'Shopping receipt logic', 'You bought 3 apples for $2 each and a chocolate bar for $5. Write a single line of code to print the total cost.', 'Total: $11', 'System.out.println("Total: $" + (3 * 2 + 5));', 'Operation | Rule | Calculation
Multiplication | Order of operations | 3 * 2 = 6
Addition | Final sum | 6 + 5 = 11', 1),
  (4, 'java-basics', 4, '4', 'Building the "IU" initials', 'Use multiple println statements to create the letters I and U stacked vertically.', '  I
  I
U   U
UUU', 'System.out.println("  I");
System.out.println("  I");
System.out.println("U   U");
System.out.println("UUU");', 'Concept | Detail | Where
Spacing | Leading spaces center the I over the U | Lines 1 and 2
Vertical order | Each println starts a new row | Every line', 1),
  (5, 'java-basics', 5, '5', 'Remainder analysis', 'Print the result of 17 divided by 5, and the remainder. Use two separate print statements.', 'Quotient: 3
Remainder: 2', 'System.out.println("Quotient: " + (17 / 5));
System.out.println("Remainder: " + (17 % 5));', 'Operator | Function | Result
/ (division) | Gives the whole number | 3
% (modulo) | Gives what is left over | 2', 1),
  (6, 'java-basics', 6, '6', 'The growing triangle', 'Create a right-angled triangle with the # symbol. Use only three println statements.', '#
##
###', 'System.out.println("#");
System.out.println("##");
System.out.println("###");', 'Row | Count | Execution
1 | 1 character | Prints # and moves down
2 | 2 characters | Prints ## and moves down
3 | 3 characters | Shape complete', 1),
  (7, 'variables', 1, '1–6', 'Validity Check', 'Identify if the following names are Valid or Invalid in Java:
1. 2ndPlace, 2. _subTotal, 3. finalAmount, 4. class, 5. $tax_rate, 6. user age.', '', '', 'Identifier | Status | Reason
2ndPlace | Invalid | Cannot start with a digit.
_subTotal | Valid | Can start with underscore.
finalAmount | Valid | Standard camelCase.
class | Invalid | "class" is a reserved keyword.
$tax_rate | Valid | $ and underscores are allowed.
user age | Invalid | Spaces are strictly forbidden.', 1),
  (8, 'variables', 2, '7', 'The Initial Balance', 'Declare an integer for a bank balance and assign it 500 in a single line. Then, declare a double for interest rate but do not assign it a value yet.', '', 'int balance = 500;
double interestRate;', '', 1),
  (9, 'variables', 3, '8–12', 'Scenario Mapping', 'Write the declaration and assignment for: 8. A student''s initial ''A'', 9. The price of a $12.99 pizza, 10. A switch for ''isLightOn'', 11. The population of 7 billion, 12. Your current grade (95.5).', '', 'char gradeChar = ''A'';
double pizzaPrice = 12.99;
boolean isLightOn = true;
long population = 7000000000L;
float myGrade = 95.5f;', '', 1),
  (10, 'variables', 4, '13', 'Incrementing Scores', 'If int score = 10;, write code to update the score by adding 5 to its current value without using shorthand yet.', '', 'score = score + 5;', '', 1),
  (11, 'variables', 5, '14–18', 'Multi-step Math', 'Start with int x = 10, y = 20;.
14. Calculate the average of x and y in a new variable.
15. Double the value of x.
16. Find the remainder of y divided by 3.
17. Subtract x from y.
18. Multiply x by y and print the result.', '', 'double avg = (x + y) / 2.0;
x = x * 2;
int rem = y % 3;
y = y - x;
System.out.println(x * y);', '', 1),
  (12, 'variables', 6, '19–24', 'Shorthand Conversion', 'Convert these long forms to shorthand: 19. a = a + 10, 20. b = b * 2, 21. c = c / 5, 22. d = d - 1, 23. e = e % 2, 24. f = f + g.', '', 'a += 10;
b *= 2;
c /= 5;
d -= 1; // or d--;
e %= 2;
f += g;', '', 1),
  (13, 'variables', 7, '25–30', 'Will it Compile?', 'Decide if these will compile (Yes/No). If No, provide the fix:
25. double d = 10;
26. int i = 10.5;
27. float f = 5.5;
28. long L = 100; int i = L;
29. int i = (int)15.9;
30. short s = 5; int i = s;', '', '', 'Code | Compiles? | Reason/Fix
double d = 10; | Yes | Int fits into Double (Widening).
int i = 10.5; | No | Fix: int i = (int)10.5;
float f = 5.5; | No | Fix: 5.5f or (float)5.5
int i = L; | No | Long is bigger than Int. Fix: (int)L
int i = (int)15.9; | Yes | Manual casting allows this (i becomes 15).
int i = s; | Yes | Short fits into Int.', 1),
  (14, 'operators', 1, '1', 'The Pre-Increment Update', 'Write a code snippet that increments an integer x = 5 using a pre-fix operator inside a print statement. Explain why the output reflects the change immediately.', '', 'int x = 5;
System.out.println(++x);', 'Step | Operation | Memory State (x) | Expression Result
1 | Increment (Pre-fix) | 6 | --
2 | Evaluation | 6 | 6
3 | Output | 6 | Prints: 6', 1),
  (15, 'operators', 2, '2', 'The Post-Increment Delay', 'Predict the output of x++ where x = 10. Explain the "Use then Change" rule.', '', 'int x = 10;
System.out.println(x++);
System.out.println(x);', 'Line | Action | Memory State (x) | Result Printed
1 | Original value used | 10 | 10
2 | Update after use | 11 | --
3 | Second print | 11 | 11', 1),
  (16, 'operators', 3, '3', 'Compound Expression Evaluation', 'Calculate the final result of the following expression:
int a = 1; int result = ++a + a++;', '', 'int a = 1;
int result = ++a + a++;
System.out.println("Result: " + result);
System.out.println("Final a: " + a);', 'Part | Operator Type | Value Used | New Value of ''a''
++a | Prefix | 2 | 2
a++ | Postfix | 2 | 3
Total | Addition | 4 | 3', 1),
  (17, 'operators', 4, '4', 'Decrement Logic in Loops', 'If a variable count = 3, what is the value of res after executing:
int res = --count + count--;', '', 'int count = 3;
int res = --count + count--;', 'Operator | Logic | Value Contribution | Memory Update
--count | Prefix Dec | 2 | count = 2
count-- | Postfix Dec | 2 | count = 1
Total | Sum | 4 | --', 1),
  (18, 'logic', 1, '1', 'Voting Age Check', 'Mia is 17 years old. To vote, a person must be 18 or older. We need an "if" statement to check her age.', '', 'int age = 17;
if (age >= 18) {
    System.out.println("You can vote!");
} else {
    System.out.println("You are too young to vote.");
}', 'Variable | Math Logic | Result
age = 17 | Is 17 greater than or equal to 18? | False', 1),
  (19, 'logic', 2, '6', 'The Movie Night Choice', 'Emma is deciding if she should watch a movie. She has two rules. She will watch it if:
1. It is her favorite genre (Code 1) AND it is less than 120 minutes long.
OR
2. The movie has a very high rating (8 or higher).
Today''s movie is Genre Code 1, lasts 115 minutes, but has a rating of 7.', '', 'int code = 1;
int runtime = 115;
int rating = 7;

if ((code == 1 && runtime < 120) || rating >= 8) {
    System.out.println("Emma will watch this movie.");
} else {
    System.out.println("Emma will skip this one.");
}', 'Part | Logic | Result
Rule 1 (Genre & Time) | (1 == 1) AND (115 < 120) | True
Rule 2 (Rating) | Is 7 greater than or equal to 8? | False
Final Decision | (True OR False) | True (Emma watches)', 1),
  (20, 'logic', 3, '7', 'Safe Airplane Takeoff', 'A pilot needs to know if it is safe to take off. Safety rules:
1. Wind must be under 30 knots AND visibility must be over 3 miles.
OR
2. There is an emergency (emergency = true).
Current weather: Wind is 25 knots, Visibility is 2.5 miles, and there is no emergency.', '', 'int wind = 25;
double visibility = 2.5;
boolean emergency = false;

if ((wind < 30 && visibility > 3) || emergency) {
    System.out.println("Takeoff cleared.");
} else {
    System.out.println("Stay on the ground.");
}', 'Part | Logic | Result
Weather Check | (25 < 30) AND (2.5 > 3) | False (Visibility too low)
Emergency Check | Is emergency true? | False
Final Decision | (False OR False) | False (No Takeoff)', 1),
  (21, 'logic', 4, '8', 'Tom''s Burger Budget', 'Tom wants a burger. He will buy it if:
1. He is hungry AND has at least $10.
OR
2. It is lunchtime AND the daily special is on.
Tom''s status: Hungry = true, Money = $8.50, Lunchtime = true, Special = false.', '', 'boolean hungry = true;
double money = 8.50;
boolean isLunch = true;
boolean isSpecial = false;

if ((hungry && money >= 10) || (isLunch && isSpecial)) {
    System.out.println("Tom buys a burger.");
} else {
    System.out.println("Tom eats at home.");
}', 'Part | Logic | Result
Money Check | (Hungry) AND (8.50 >= 10) | False (Not enough money)
Special Check | (Lunch) AND (Special is false) | False (No special today)
Final Decision | (False OR False) | False (No burger)', 1),
  (22, 'logic', 5, '9', 'The Magic Number Game', 'A computer game flags "Magic Numbers." A number is Magic if:
1. It can be divided by 3 with no remainder.
AND
2. (It can be divided by 5 OR it is larger than 50).
Let''s check the number 45.', '', 'int number = 45;

if (number % 3 == 0 && (number % 5 == 0 || number > 50)) {
    System.out.println("Magic Number detected!");
}', 'Part | Logic | Result
Divisible by 3? | 45 % 3 == 0 | True
Bonus Rule | (45 % 5 == 0) OR (45 > 50) | True (Divisible by 5)
Final Decision | (True AND True) | True (It is Magic)', 1),
  (23, 'logic', 6, '10', 'Passing the Class', 'A student passes the class if:
1. Their average score is 60 or more AND their final exam score is over 50.
OR
2. They did extra credit work (extraCredit = true).
Student Data: Average is 58, Final Exam is 65, Extra Credit is true.', '', 'int average = 58;
int finalExam = 65;
boolean extraCredit = true;

if ((average >= 60 && finalExam > 50) || extraCredit) {
    System.out.println("Student passed.");
} else {
    System.out.println("Student failed.");
}', 'Part | Logic | Result
Scores Check | (58 >= 60) AND (65 > 50) | False (Average too low)
Extra Credit | Is extraCredit true? | True
Final Decision | (False OR True) | True (They Pass!)', 1),
  (24, 'logic', 7, '11', 'Machine Sync Test', 'A machine is in "Sync" if the cycle number is a multiple of 4 AND a multiple of 6.
Check if cycle number 24 is in Sync.', '', 'int cycle = 24;

if (cycle % 4 == 0 && cycle % 6 == 0) {
    System.out.println("Machine is in sync.");
}', 'Check | Math | Result
Multiple of 4? | 24 / 4 = 6 (No remainder) | True
Multiple of 6? | 24 / 6 = 4 (No remainder) | True
Final Decision | (True AND True) | True (Synchronized)', 1),
  (25, 'logic', 8, '12', 'The Comfort Thermostat', 'A smart home says a room is "Comfortable" if:
1. The temperature is between 18 and 25 degrees inclusive.
OR
2. The humidity is very low (under 40%).
Current state: Temperature is 26, Humidity is 35%.', '', 'int temp = 26;
int humidity = 35;

if ((temp >= 18 && temp <= 25) || humidity < 40) {
    System.out.println("The room is comfortable.");
} else {
    System.out.println("Adjustment needed.");
}', 'Part | Logic | Result
Temp Range | Is 26 between 18 and 25? | False
Humidity Check | Is 35 < 40? | True
Final Decision | (False OR True) | True (Comfortable)', 1);

INSERT INTO document (key, value) VALUES
  ('settings', '{"weekOne":null,"email":"salbouq@iu.edu.sa","officeHours":"Tuesday, 10:00 AM to 12:00 PM","room":"Room 303, College of Computer and Information Systems","open":true}');

INSERT INTO document (key, value) VALUES
  ('evaluation', '[{"title":"Code","points":[{"name":"Understanding of requirements","meaning":"Every feature the lab asks for is there and works."},{"name":"Structure and organization","meaning":"Proper indentation and meaningful variable and method names."},{"name":"Logic and algorithm","meaning":"An efficient solution that handles edge cases and errors."},{"name":"Comments and documentation","meaning":"Comments on complex parts and a short overview of what the code does."},{"name":"Modularity","meaning":"Methods used where they fit, with no repeated code."}]},{"title":"Testing and debugging","points":[{"name":"Test cases, if needed","meaning":"Normal and edge cases are both covered."},{"name":"Debugging, if needed","meaning":"Bugs are found and fixed with the right tools."},{"name":"Input validation, if needed","meaning":"Wrong input is handled without a crash."},{"name":"Output presentation","meaning":"Output is clear and well formatted."}]},{"title":"Extra effort","points":[{"name":"Efficiency","meaning":"The code is optimized for performance."},{"name":"Creativity","meaning":"Features beyond the basic requirements."}]}]');

INSERT INTO document (key, value) VALUES
  ('project', '{"title":"Grocery store payment system","build":"Write a Java program that lets a user add items to a cart, calculate totals and process payments. Keep everything in a single class, and do not use object-oriented features.","features":"Add items to cart: Name, price and quantity\nView cart: Every item with its total cost\nRemove items: By the user''s input\nCalculate total: With a fixed tax rate, such as 5%\nProcess payment: Show the balance or the amount still due\nClear cart: Remove all items\nDisplay menu: Every option, including Exit","methods":"main\naddItem\nviewCart\nremoveItem\ncalculateTotal\nprocessPayment\nclearCart\ndisplayMenu","before":"Check that prices, quantities and payments reject invalid input. Store items in arrays or an ArrayList, and test each method on its own first."}');

INSERT INTO document (key, value) VALUES
  ('syllabus', '{"weights":{"final":40,"midterm":20,"homework":15,"labs":10,"labProject":10,"quizzes":5},"rules":"More than 25% absence means no final exam.\nLate homework is not accepted.\nNo make-up quizzes or midterms, except for hospitalization or detention.\nExams are closed book and in class.\nCheating or plagiarism results in an F.","outcomes":"Discuss fundamental programming concepts and languages\nApply elementary programming constructs\nDevelop algorithms using control structures\nAnalyze and implement loops\nWrite and use methods\nPerform file input and output\nDesign and use arrays\nImplement structured programs","textbook":"Y. Daniel Liang, Intro to Java Programming, Comprehensive Version, 10th edition, Pearson 2014","before":"CSS-3100 Computing Fundamentals"}');

INSERT INTO document (key, value) VALUES
  ('graduation', '[{"intro":"Produce a rigorous requirements analysis and a detailed architectural design. Project 2 is built on this work.","weeks":[{"task":"Understand project requirements and assessment criteria.","submit":"Review guidelines","evaluation":false},{"task":"Select a topic and choose a software engineering model.","submit":"Project proposal","evaluation":false},{"task":"Define the problem clearly and explain its significance.","submit":"Chapter 1 draft","evaluation":false},{"task":"Search for 8 to 12 academic and technical references.","submit":"List of references","evaluation":false},{"task":"Analyze related work and background materials.","submit":"Chapter 2 draft","evaluation":false},{"task":"Identify stakeholders and gather system requirements.","submit":"Requirements specification","evaluation":false},{"task":"Finalize chapters 1 and 2 for the midterm evaluation.","submit":"Chapters 1 and 2, midterm slides","evaluation":true},{"task":"Revise early chapters based on supervisor feedback.","submit":"Revised report draft","evaluation":false},{"task":"Design the high-level system architecture.","submit":"Architecture diagram","evaluation":false},{"task":"Develop detailed UML class and sequence diagrams.","submit":"UML design set","evaluation":false},{"task":"Write technical justifications for design decisions.","submit":"Chapter 4 draft","evaluation":false},{"task":"Verify consistency between requirements and design.","submit":"Traceability matrix","evaluation":false},{"task":"Finalize report chapters and formatting.","submit":"Complete draft","evaluation":false},{"task":"Review the full analysis and design report.","submit":"Final project report","evaluation":false},{"task":"Formal defense of the project scope.","submit":"Final slides and report","evaluation":true}],"report":[{"title":"Chapter 1: Introduction","contents":"Context, problem statement, goal and objectives"},{"title":"Chapter 2: Literature review","contents":"Background, earlier systems and their gaps"},{"title":"Chapter 3: Requirements","contents":"Stakeholders, functional and non-functional requirements"},{"title":"Chapter 4: Detailed design","contents":"Architecture, UML and database diagrams, justified decisions"},{"title":"Chapter 5: Conclusion","contents":"Results, limitations and future work"}]},{"intro":"Implement the system from the requirements and design you completed in Project 1.","weeks":[{"task":"Re-evaluate Project 1 requirements and design specifications.","submit":"Refined implementation plan","evaluation":false},{"task":"Set up the technical environment and core architecture.","submit":"Progress report 1","evaluation":false},{"task":"Start the high-priority requirements.","submit":"System component draft 1","evaluation":false},{"task":"Continue features from the functional requirements.","submit":"System component draft 2","evaluation":false},{"task":"Turn data models and diagrams into working modules.","submit":"Implementation log 1","evaluation":false},{"task":"Integrate the first modules and verify them.","submit":"Integration progress update","evaluation":false},{"task":"Midterm review: show that the system meets requirements.","submit":"Midterm presentation and report","evaluation":true},{"task":"Refine the implementation based on midterm feedback.","submit":"Revised implementation work","evaluation":false},{"task":"Build secondary requirements and user interaction flows.","submit":"Progress report 2","evaluation":false},{"task":"Finalize all analyzed requirements.","submit":"Complete system draft","evaluation":false},{"task":"Document the implementation process.","submit":"Chapter 5 first draft","evaluation":false},{"task":"Validate that the solution meets Project 1 goals.","submit":"Verification and validation report","evaluation":false},{"task":"Finalize the graduation report and results.","submit":"Full report draft","evaluation":false},{"task":"Polish the system and report formatting.","submit":"Final project submission","evaluation":false},{"task":"Defend and demonstrate the finished solution.","submit":"Final demo and thesis defense","evaluation":true}],"report":[{"title":"Chapters 1 to 4: Revision","contents":"Update the introduction, literature review and design diagrams to match the final system"},{"title":"Chapter 5: Implementation","contents":"Modules, screenshots, code, challenges and test results"},{"title":"Chapter 6: Conclusion","contents":"Completed work, lessons learned and future work"}]}]');

INSERT INTO document (key, value) VALUES
  ('about', '{"intro":"Associate Professor of Computer Science with leadership experience in digital transformation, quality, cybersecurity and crisis management, and a member of national Ministry of Education committees.","work":[{"year":"2023 to now","entry":"Associate Professor","place":"Islamic University of Madinah"},{"year":"2018–2023","entry":"Assistant Professor","place":"Islamic University of Madinah"},{"year":"2019–2022","entry":"Dean of Information Technology Deanship","place":"Islamic University of Madinah"},{"year":"2018–2020","entry":"Chief Information Security Officer","place":"Islamic University of Madinah"},{"year":"2018","entry":"Vice Dean of Information Technology","place":"Islamic University of Madinah"},{"year":"2011–2018","entry":"Graduate Teaching Assistant","place":"Oakland University, USA"},{"year":"2016","entry":"Lecturer, Computer Science","place":"Islamic University of Madinah"},{"year":"2015","entry":"Mentor, Undergraduate Computer Research","place":"Oakland University, USA"},{"year":"2009–2011","entry":"Information Technology Specialist","place":"Temple University, USA"}],"education":[{"year":"2018","entry":"PhD, Computer Science","place":"Oakland University, USA"},{"year":"2011","entry":"Master of Science, Computer Science","place":"Saint Joseph''s University, USA"},{"year":"2009","entry":"Bachelor of Science, Computer Science","place":"Temple University, USA"}],"papers":[{"year":"","entry":"Hussain, Muhammad, et al. \"Low-resource MobileBERT for emotion recognition in imbalanced text datasets mitigating challenges with limited resources.\" PloS one 20, no. 1 (2025): e0312867.","place":""},{"year":"","entry":"Syed, Toqeer Ali, et al. \"Integrating digital twins and artificial intelligence multi-modal transformers into water resource management: overview and advanced predictive framework.\" AI 5, no. 4 (2024): 1977-2017.","place":""},{"year":"","entry":"Alshanqiti, Abdullah, et al. \"A Transformer Seq2Seq Model with Fast Fourier Transform Layers for Rephrasing and Simplifying Complex Arabic Text.\" International Journal of Advanced Computer Science and Applications 14.2 (2023).","place":""},{"year":"","entry":"Alshanqiti, Abdullah, et al. \"Employing a Multilingual Transformer Model for Segmenting Unpunctuated Arabic Text.\" Applied Sciences 12.20 (2022): 10559.","place":""},{"year":"","entry":"Albouq, Sami S., et al. \"A Survey of Interoperability Challenges and Solutions for Dealing With Them in IoT Environment.\" IEEE Access (2022).","place":""},{"year":"","entry":"Alshanqiti, Abdullah, et al. \"Leveraging DistilBERT for Summarizing Arabic Text: An Extractive Dual-Stage Approach.\" IEEE Access 9 (2021).","place":""},{"year":"","entry":"Albouq, Sami Saad, et al. \"A Double Obfuscation Approach for Protecting the Privacy of IoT Location Based Applications.\" IEEE Access 8 (2020): 129415-129431.","place":""},{"year":"","entry":"Bahbouh, N. M., et al. \"A Cost Effective loT-based System for Monitoring Baby Incidents by Deaf Parents.\" 2019 International Conference on Advances in the Emerging Computing Technologies (AECT) (2020): 1-6). IEEE.","place":""},{"year":"","entry":"Abdeen, M. A., et al. \"A closer look at Arabic Text Classification.\" Int. J. Adv. Comput. Sci. Appl. 10(11), 677-688. (2019).","place":""},{"year":"","entry":"Albouq, Sami S., and Erik M. Fredericks. \"Detection and avoidance of wormhole attacks in connected vehicles.\" Proceedings of the 6th ACM Symposium on Development and Analysis of Intelligent Vehicular Networks and Applications. (2017). (Best paper award).","place":""}],"projects":[{"year":"2022","entry":"A web-based inventory management system","place":""},{"year":"2022","entry":"A web-based system for managing physical therapy","place":""},{"year":"2021","entry":"Dormitory management system for Islamic University","place":""},{"year":"2020","entry":"A web-based application for managing academic councils","place":""},{"year":"2019","entry":"An automated system for transferring students in Saudi Universities","place":""}],"training":[{"year":"2022","entry":"Certification Information Systems Security Professional (CISSP)","place":""},{"year":"2021","entry":"Chief Information Security Officer (CISO)","place":""},{"year":"2020","entry":"Quality Assurance and Institutional Accreditation","place":""},{"year":"2019","entry":"Coaching Skills for Leadership","place":""},{"year":"2019","entry":"ITIL Foundation","place":""},{"year":"2019","entry":"Cisco Certified Network Associate","place":""},{"year":"2019","entry":"Strategic Planning","place":""},{"year":"2018","entry":"Project Management Professional","place":""},{"year":"2018","entry":"Meeting management","place":""},{"year":"2018","entry":"Scholarly Achievement Award","place":""},{"year":"2018","entry":"Honor society of computing and information disciplines","place":""}],"committees":[{"year":"","entry":"Chair, Technical Committee for Developing the \"Akfaa\" Arabic Language Testing System - Islamic University.","place":""},{"year":"","entry":"Head, Executive Team for Technical and Information Quality Enhancement - Islamic University.","place":""},{"year":"","entry":"Chair, Pre-and Post-Qualification Committee for Competitors - Islamic University.","place":""},{"year":"","entry":"Chair, Technical Analysis Committee - Islamic University.","place":""},{"year":"","entry":"Member & Secretary, Higher Committee for E-Transactions - Islamic University.","place":""},{"year":"","entry":"Member & Secretary, Supervisory Committee for Cybersecurity - Islamic University.","place":""},{"year":"","entry":"Member, Higher Committee for Crisis & Emergency Management - Islamic University.","place":""},{"year":"","entry":"Member, Permanent Documents Committee - Islamic University.","place":""},{"year":"","entry":"Member, University Restructuring Committee - Islamic University.","place":""},{"year":"","entry":"Member, COVID-19 Crisis Management Team - Islamic University.","place":""},{"year":"","entry":"Member, Sixth Standard Accreditation Team - Islamic University.","place":""},{"year":"","entry":"Member, Committee for Restructuring Saudi Universities - Ministry of Education.","place":""},{"year":"","entry":"Member, Subcommittee for Cybersecurity - Ministry of Education.","place":""},{"year":"","entry":"Member, Supervisory Committee for Distance Learning - Islamic University.","place":""},{"year":"","entry":"Member, Financial Resource Enhancement Opportunities Team - Islamic University.","place":""},{"year":"","entry":"Member, University Council - Islamic University.","place":""},{"year":"","entry":"Member, Advisory Board - Islamic University.","place":""},{"year":"","entry":"Member, Technical Requirements Allocation Committee - Islamic University.","place":""},{"year":"","entry":"Member, Alumni Data Archiving Team - Islamic University.","place":""},{"year":"","entry":"Member, Policy Review & Fingerprint Exemption Team - Islamic University.","place":""},{"year":"","entry":"Member, Department Council of Computer Science - Islamic University.","place":""}]}');
