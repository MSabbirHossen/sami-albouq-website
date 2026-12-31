class View extends Page {
constructor(p) {
super(p);
this.state = {msg: '', o: -1, r: [['Lab-3.pdf, old version', 'File in chapter 3, 24 days left'], ['Welcome to the course', 'Announcement, 11 days left'], ['Integer division', 'Practice question in chapter 1, 3 days left']]};
}
values() {
const s = this.state, set = k => e => this.setState({[k]: e.target.value, msg: ''});
return {...s, rows: s.r.map((x, i) => ({t: x[0], s: x[1], back: () => this.setState({msg: x[0] + ' restored', r: s.r.filter((_, n) => n !== i)}), ask: () => this.setState({o: i, msg: ''})})), empty: !s.r.length, open: s.o >= 0, name: s.o >= 0 ? s.r[s.o][0] : '', no: () => this.setState({o: -1}), yes: () => this.setState({o: -1, msg: s.r[s.o][0] + ' deleted for good', r: s.r.filter((_, n) => n !== s.o)})};
}
}

View.start();
