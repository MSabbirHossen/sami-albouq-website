class View extends Page {
constructor(p) {
super(p);
this.state = {name: 'Programming Fundamentals', bad: 'salbouq', v: 0};
}
values() {
const s = this.state, set = k => e => this.setState({[k]: e.target.value, msg: ''});
return {...s, setName: set('name'), setBad: set('bad'), v0: s.v === 0, v1: s.v === 1, on0: () => this.setState({v: 0}), on1: () => this.setState({v: 1})};
}
}

View.start();
