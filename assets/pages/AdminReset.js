class View extends Page {
constructor(p) {
super(p);
this.state = {email: '', err: '', sent: false};
}
values() {
const s = this.state, set = k => e => this.setState({[k]: e.target.value, msg: ''});
return {...s, asking: !s.sent, setEmail: set('email'), save: e => { e.preventDefault(); const ok = s.email.includes('@'); this.setState({sent: ok, err: ok ? '' : 'Enter the email you use for this site.'}); }};
}
}

View.start();
