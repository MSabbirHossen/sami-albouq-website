class View extends Page {
constructor(p) {
super(p);
this.state = {name: 'Programming Fundamentals', code: 'CCS 3271', d: 'Problem solving in Java: selections, loops, methods and arrays.', ins: 'Dr. Sami Saad Albouq', v: 0, msg: ''};
}
values() {
const s = this.state, set = k => e => this.setState({[k]: e.target.value, msg: ''});
return {...s, setName: set('name'), setCode: set('code'), setD: set('d'), setIns: set('ins'), v0: s.v === 0, v1: s.v === 1, v2: s.v === 2, on0: () => this.setState({v: 0, msg: ''}), on1: () => this.setState({v: 1, msg: ''}), on2: () => this.setState({v: 2, msg: ''}), save: e => { e.preventDefault(); this.setState({msg: 'Course saved'}); }};
}
}

View.start();
