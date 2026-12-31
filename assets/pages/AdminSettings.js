class View extends Page {
constructor(p) {
super(p);
this.state = {msg: '', d: '', e: 'salbouq@iu.edu.sa', h: 'Tuesday, 10:00 AM to 12:00 PM', r: 'Room 303, College of Computer and Information Systems', on: true};
}
values() {
const s = this.state, set = k => e => this.setState({[k]: e.target.value, msg: ''});
return {...s, off: !s.on, setOn: () => this.setState({on: true, msg: ''}), setOff: () => this.setState({on: false, msg: ''}), setD: set('d'), setE: set('e'), setH: set('h'), setR: set('r'), save: e => { e.preventDefault(); this.setState({msg: 'Settings saved'}); }};
}
}

View.start();
