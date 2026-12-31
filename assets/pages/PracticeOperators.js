class View extends Page {
values() {
const Q = [{"l": "1", "n": "The Pre-Increment Update", "k": "Write a code snippet that increments an integer x = 5 using a pre-fix operator inside a print statement. Explain why the output reflects the change immediately.", "o": "", "c": "int x = 5;\nSystem.out.println(++x);", "h": ["Step", "Operation", "Memory State (x)", "Expression Result"], "t": [["1", "Increment (Pre-fix)", "6", "--"], ["2", "Evaluation", "6", "6"], ["3", "Output", "6", "Prints: 6"]]}, {"l": "2", "n": "The Post-Increment Delay", "k": "Predict the output of x++ where x = 10. Explain the \"Use then Change\" rule.", "o": "", "c": "int x = 10;\nSystem.out.println(x++);\nSystem.out.println(x);", "h": ["Line", "Action", "Memory State (x)", "Result Printed"], "t": [["1", "Original value used", "10", "10"], ["2", "Update after use", "11", "--"], ["3", "Second print", "11", "11"]]}, {"l": "3", "n": "Compound Expression Evaluation", "k": "Calculate the final result of the following expression:\nint a = 1; int result = ++a + a++;", "o": "", "c": "int a = 1;\nint result = ++a + a++;\nSystem.out.println(\"Result: \" + result);\nSystem.out.println(\"Final a: \" + a);", "h": ["Part", "Operator Type", "Value Used", "New Value of 'a'"], "t": [["++a", "Prefix", "2", "2"], ["a++", "Postfix", "2", "3"], ["Total", "Addition", "4", "3"]]}, {"l": "4", "n": "Decrement Logic in Loops", "k": "If a variable count = 3, what is the value of res after executing:\nint res = --count + count--;", "o": "", "c": "int count = 3;\nint res = --count + count--;", "h": ["Operator", "Logic", "Value Contribution", "Memory Update"], "t": [["--count", "Prefix Dec", "2", "count = 2"], ["count--", "Postfix Dec", "2", "count = 1"], ["Total", "Sum", "4", "--"]]}];
const s = this.state || {}, i = s.i ?? 2, q = Q[i], op = s.op || {2: true}, d = s.d || {};
const go = n => this.setState({i: n});
return {
sw: s.i == null ? "none" : "sw" + i % 12, name: q.n, ask: q.k, out: q.o, code: q.c, head: q.h, hasTrace: q.t.length > 0, traceTitle: q.c ? 'Why it works' : 'Answers', trace: q.t.map(r => ({a: r[0], rest: r.slice(1)})),
open: !!op[i], toggleText: op[i] ? 'Hide solution' : 'Show solution', toggle: () => this.setState({op: {...op, [i]: !op[i]}, sn: {...(s.sn || {2: true}), [i]: true}}),
seen: Object.keys(s.sn || {2: true}).length, draft: d[i] || '', setDraft: e => this.setState({d: {...d, [i]: e.target.value}}),
hasNext: i < Q.length - 1, next: () => go(i + 1),
list: Q.map((x, n) => ({n: x.l || n + 1, name: x.n, on: n === i, bg: n === i ? '#0B4F3F' : '#FFFFFF', fg: n === i ? '#FFFFFF' : '#12241E', pick: () => go(n)}))
};
}
}

View.start();
