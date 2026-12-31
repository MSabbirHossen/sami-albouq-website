class View extends Page {
constructor(p) {
super(p);
this.state = {a: '', b: '', err: '', ok: false};
}
values() {
const s = this.state, set = k => e => this.setState({[k]: e.target.value, msg: ''});
return {...s, setA: set('a'), setB: set('b'), save: e => { e.preventDefault(); const err = s.a.length < 12 ? 'Use at least 12 characters.' : s.a !== s.b ? 'The two passwords are different.' : ''; this.setState({err, ok: !err}); }};
}
}

View.start();
