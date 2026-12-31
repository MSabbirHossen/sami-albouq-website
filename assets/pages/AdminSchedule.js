class View extends Page {
constructor(p) {
super(p);
this.state = {msg: '', r: [['1–2','Introduction to Computers, Programs, and Java',''],['3–4','Elementary Programming','Assignment 1 due'],['5–6','Selections',''],['7–8','Mathematical Functions, Characters, and Strings','Midterm exam'],['9–10','Loops','Assignment 2 due'],['11–12','Methods','Assignment 3 due'],['13–14','Single-Dimensional Arrays','Assignment 4 due'],['15','Multidimensional Arrays',''],['16','Review for the final exam','Final exam']]};
}
values() {
const s = this.state;
const set = (i, k) => e => { const v = e.target.value; this.setState({msg: '', r: s.r.map((x, n) => n === i ? x.map((y, j) => j === k ? v : y) : x)}); };
return {msg: s.msg, save: e => { e.preventDefault(); this.setState({msg: 'Schedule saved'}); }, add: () => this.setState({msg: '', r: [...s.r, ['', '', '']]}),
rows: s.r.map((x, i) => ({w: x[0], t: x[1], d: x[2], bg: x[2] ? '#FBE3B3' : '#FFFFFF', setW: set(i, 0), setT: set(i, 1), setD: set(i, 2)}))};
}
}

View.start();
