class View extends Page {
constructor(p) {
super(p);
this.state = {msg: '', g: [["Code", [["Understanding of requirements", "Every feature the lab asks for is there and works."], ["Structure and organization", "Proper indentation and meaningful variable and method names."], ["Logic and algorithm", "An efficient solution that handles edge cases and errors."], ["Comments and documentation", "Comments on complex parts and a short overview of what the code does."], ["Modularity", "Methods used where they fit, with no repeated code."]]], ["Testing and debugging", [["Test cases, if needed", "Normal and edge cases are both covered."], ["Debugging, if needed", "Bugs are found and fixed with the right tools."], ["Input validation, if needed", "Wrong input is handled without a crash."], ["Output presentation", "Output is clear and well formatted."]]], ["Extra effort", [["Efficiency", "The code is optimized for performance."], ["Creativity", "Features beyond the basic requirements."]]]]};
}
values() {
const s = this.state, set = k => e => this.setState({[k]: e.target.value, msg: ''});
const up = (i, r) => this.setState({msg: '', g: s.g.map((x, n) => n === i ? [x[0], r] : x)});
return {...s, groups: s.g.map((g, i) => ({t: g[0], add: () => up(i, [...g[1], ['', '']]), r: g[1].map((x, n) => ({a: x[0], b: x[1], setA: e => { const v = e.target.value; up(i, g[1].map((y, m) => m === n ? [v, y[1]] : y)); }, setB: e => { const v = e.target.value; up(i, g[1].map((y, m) => m === n ? [y[0], v] : y)); }, rm: () => up(i, g[1].filter((_, m) => m !== n))}))})), save: e => { e.preventDefault(); this.setState({msg: 'Evaluation saved'}); }};
}
}

View.start();
