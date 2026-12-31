class View extends Page {
constructor(p) {
super(p);
this.state = {msg: '', r: [["Introduction to Computers, Programs, and Java", "Weeks 1–2"], ["Elementary Programming", "Weeks 3–4"], ["Selections", "Weeks 5–6"], ["Mathematical Functions, Characters, and Strings", "Weeks 7–8"], ["Loops", "Weeks 9–10"], ["Methods", "Weeks 11–12"], ["Single-Dimensional Arrays", "Weeks 13–14"], ["Multidimensional Arrays", "Week 15"]]};
}
values() {
const s = this.state, set = k => e => this.setState({[k]: e.target.value, msg: ''});
const mv = (a, b) => { const r = s.r.slice(), t = r[a][0]; r[a] = [r[b][0], r[a][1]]; r[b] = [t, r[b][1]]; this.setState({r, msg: ''}); };
return {...s, rows: s.r.map((x, i) => ({n: i + 1, t: x[0], w: x[1], first: i === 0, last: i === s.r.length - 1, u: i === 0 ? 0.35 : 1, d: i === s.r.length - 1 ? 0.35 : 1, up: () => mv(i, i - 1), down: () => mv(i, i + 1), set: e => { const v = e.target.value; this.setState({msg: '', r: s.r.map((y, n) => n === i ? [v, y[1]] : y)}); }})), add: () => this.setState({msg: '', r: [...s.r, ['', 'No weeks yet']]}), save: e => { e.preventDefault(); this.setState({msg: 'Chapters saved'}); }};
}
}

View.start();
