class View extends Page {
constructor(p) {
super(p);
this.state = {msg: '', r: [{f: 'chapter-8.pdf', s: 'Uploaded, 640 KB', ch: '8', ty: 'Slides'}, {f: 'Lab-8.pdf', s: 'Uploading, 64%', p: 64, ch: '8', ty: 'Lab'}, {f: 'lecture-recording.zip', s: 'Not uploaded. The file is 212 MB and the limit is 25 MB.', bad: true, ch: '8', ty: 'Lab'}]};
}
values() {
const s = this.state, set = k => e => this.setState({[k]: e.target.value, msg: ''});
const up = (i, o) => this.setState({msg: '', r: s.r.map((x, n) => n === i ? {...x, ...o} : x)});
return {...s, rows: s.r.map((x, i) => ({...x, c: x.bad ? '#A3261B' : '#44574F', pw: (x.p || 0) + '%', setCh: e => up(i, {ch: e.target.value}), setTy: e => up(i, {ty: e.target.value}), rm: () => this.setState({msg: '', r: s.r.filter((_, n) => n !== i)})})), pick: e => this.setState({msg: '', r: [...s.r, ...[...(e.target.files || [])].map(f => ({f: f.name, s: 'Ready to upload', ch: '8', ty: 'Slides'}))]}), pub: () => this.setState({msg: 'Students can see the uploaded files'}), hid: () => this.setState({msg: 'Uploaded files are hidden'})};
}
}

View.start();
