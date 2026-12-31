class View extends Page {
constructor(p) {
super(p);
this.state = {email: 'demo@example.com', pw: 'demo', err: '', ok: false};
}
values() {
const s = this.state, set = k => e => this.setState({[k]: e.target.value, msg: ''});
return {...s, setEmail: set('email'), setPw: set('pw'), save: e => { e.preventDefault(); const ok = s.email.includes('@') && !!s.pw; this.setState({ok, err: ok ? '' : !s.email.includes('@') ? 'Enter the email you use for this site.' : 'Enter your password.'}); }};
}
}

View.start();
