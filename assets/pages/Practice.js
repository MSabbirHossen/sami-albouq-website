class View extends Page {
values() {
const p = x => 'System.out.println(' + x + ');';
const Q = [
{n:'The basic calculator output',k:'Print the result of 15 + 30. The output must look like a math equation on a single line.',o:'The sum of 15 and 30 is: 45',c:p('"The sum of 15 and 30 is: " + (15 + 30)'),h:['Step','Action','Result'],t:[['1','Calculate (15 + 30)','45'],['2','Combine text with number','"The sum... is: 45"'],['3','Final output','Prints and moves to the next line']]},
{n:'Drawing a square border',k:'Use print and println to draw a 3 by 3 square of asterisks. The middle should be empty.',o:'***\\n* *\\n***',c:[p('"***"'),'System.out.print("*");','System.out.print(" ");',p('"*"'),p('"***"')].join('\\n'),h:['Line','Method used','Effect'],t:[['Top','println','Prints 3 stars and moves down'],['Middle','print','Keeps the cursor on the same line to build the hollow part'],['Bottom','println','Finishes the shape']]},
{n:'Shopping receipt logic',k:'You bought 3 apples for $2 each and a chocolate bar for $5. Write a single line of code to print the total cost.',o:'Total: $11',c:p('"Total: $" + (3 * 2 + 5)'),h:['Operation','Rule','Calculation'],t:[['Multiplication','Order of operations','3 * 2 = 6'],['Addition','Final sum','6 + 5 = 11']]},
{n:'Building the "IU" initials',k:'Use multiple println statements to create the letters I and U stacked vertically.',o:'  I\\n  I\\nU   U\\nUUU',c:[p('"  I"'),p('"  I"'),p('"U   U"'),p('"UUU"')].join('\\n'),h:['Concept','Detail','Where'],t:[['Spacing','Leading spaces center the I over the U','Lines 1 and 2'],['Vertical order','Each println starts a new row','Every line']]},
{n:'Remainder analysis',k:'Print the result of 17 divided by 5, and the remainder. Use two separate print statements.',o:'Quotient: 3\\nRemainder: 2',c:[p('"Quotient: " + (17 / 5)'),p('"Remainder: " + (17 % 5)')].join('\\n'),h:['Operator','Function','Result'],t:[['/ (division)','Gives the whole number','3'],['% (modulo)','Gives what is left over','2']]},
{n:'The growing triangle',k:'Create a right-angled triangle with the # symbol. Use only three println statements.',o:'#\\n##\\n###',c:[p('"#"'),p('"##"'),p('"###"')].join('\\n'),h:['Row','Count','Execution'],t:[['1','1 character','Prints # and moves down'],['2','2 characters','Prints ## and moves down'],['3','3 characters','Shape complete']]}
];
const s = this.state || {}, i = s.i || 0, q = Q[i], op = s.op || {2: false}, d = s.d || {};
const go = n => this.setState({i: n});
return {
sw: s.i == null ? "none" : "sw" + i % 12, name: q.n, ask: q.k, out: q.o, code: q.c, head: q.h, hasTrace: q.t.length > 0, traceTitle: q.c ? 'Why it works' : 'Answers', trace: q.t.map(r => ({a: r[0], rest: r.slice(1)})),
open: !!op[i], toggleText: op[i] ? 'Hide solution' : 'Show solution', toggle: () => this.setState({op: {...op, [i]: !op[i]}, sn: {...(s.sn || {}), [i]: true}}),
seen: Object.keys(s.sn || {}).length, draft: d[i] || '', setDraft: e => this.setState({d: {...d, [i]: e.target.value}}),
hasNext: i < Q.length - 1, next: () => go(i + 1),
list: Q.map((x, n) => ({n: x.l || n + 1, name: x.n, on: n === i, bg: n === i ? '#0B4F3F' : '#FFFFFF', fg: n === i ? '#FFFFFF' : '#12241E', pick: () => go(n)}))
};
}
}

View.start();
