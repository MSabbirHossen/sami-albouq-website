class View extends Page {
constructor(p) {
super(p);
this.state = {msg: '', t: 'Midterm exam in weeks 7 and 8', m: 'The exam is closed book and in class. There is no make-up midterm except for hospitalization or detention.', l: 'Schedule', later: false, wk: 5};
}
values() {
const s = this.state, set = k => e => this.setState({[k]: e.target.value, msg: ''});
return {...s, open: 'Open ' + s.l.toLowerCase(), now: !s.later, setNow: () => this.setState({later: false, msg: ''}), setLater: () => this.setState({later: true, msg: ''}), setT: set('t'), setM: set('m'), setL: set('l'), setWk: set('wk'), btn: s.later ? 'Schedule announcement' : 'Post announcement', draft: () => this.setState({msg: 'Draft saved'}), save: e => { e.preventDefault(); this.setState({msg: s.later ? 'Scheduled for week ' + s.wk : 'Announcement posted'}); }};
}
}

View.start();
