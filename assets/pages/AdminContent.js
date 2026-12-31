class View extends Page {
constructor(p) {
super(p);
const f = (id, name, file, type, pub) => ({id, name, file, type, pub: pub !== false});
this.state = {open: 3, id: 'c3s', msg: '', ch: [
['Introduction to Computers, Programs, and Java', [f('c1s','Slides','chapter-1.pdf','Slides'), f('c1a','Lab 0','Lab-0.pdf','Lab'), f('c1b','Lab 1','Lab-1-1.pdf','Lab'), f('c1c','Lab 2','Lab-1-2.pdf','Lab')]],
['Elementary Programming', [f('c2s','Slides, part 1','chapter-2_1.pdf','Slides'), f('c2t','Slides, part 2','chapter-2-2.pdf','Slides'), f('c2a','Lab 1','Lab-2_1.pdf','Lab')]],
['Selections', [f('c3s','Slides','chapter-3.pdf','Slides'), f('c3a','Lab 1','Lab-3.pdf','Lab')]],
['Mathematical Functions, Characters, and Strings', [f('c4s','Slides','chapter-4.pdf','Slides'), f('c4a','Lab 1','Lab-4.pdf','Lab')]],
['Loops', [f('c5s','Slides','chapter-5.pdf','Slides'), f('c5a','Lab 1','Lab-5.pdf','Lab')]],
['Methods', [f('c6s','Slides','Chapter-6-1.ppt','Slides'), f('c6a','Lab 1','Lab-6.pdf','Lab')]],
['Single-Dimensional Arrays', [f('c7s','Slides','chapter-7.pdf','Slides'), f('c7a','Lab 1','Lab-7.pdf','Lab')]],
['Multidimensional Arrays', [f('c8s','Slides','No file yet','Slides',false), f('c8a','Lab 1','No file yet','Lab',false)]]]};
}
values() {
const s = this.state, all = s.ch.flatMap(c => c[1]), sel = all.find(x => x.id === s.id);
const upd = o => this.setState({msg: '', ch: s.ch.map(c => [c[0], c[1].map(x => x.id === s.id ? {...x, ...o} : x)])});
return {
sw: 'sw' + all.indexOf(sel) % 12, sel: {...sel, hid: !sel.pub}, msg: s.msg, cn: s.open || 1,
setName: e => upd({name: e.target.value}), setType: e => upd({type: e.target.value}), setFile: e => { const x = e.target.files && e.target.files[0]; if (x) upd({file: x.name}); },
publish: () => upd({pub: true}), hide: () => upd({pub: false}), save: e => { e.preventDefault(); this.setState({msg: 'Changes saved'}); },
add: () => { const n = (s.open || 1) - 1, id = 'n' + Date.now(); this.setState({open: n + 1, id, msg: '', ch: s.ch.map((c, i) => i === n ? [c[0], [...c[1], {id, name: 'New file', file: 'No file yet', type: 'Lab', pub: false}]] : c)}); },
chapters: s.ch.map((c, i) => ({n: i + 1, title: c[0], count: (n => n ? n + ' files' : 'No files')(c[1].filter(x => x.file !== 'No file yet').length), open: s.open === i + 1, toggle: () => this.setState({open: s.open === i + 1 ? 0 : i + 1}),
files: c[1].map(x => ({name: x.name || 'Untitled', on: x.id === s.id, bg: x.id === s.id ? '#D5E6DE' : '#FFFFFF', state: x.pub ? 'Visible' : 'Hidden', tag: x.pub ? 'transparent' : '#F2B33D', pick: () => this.setState({id: x.id, msg: ''})}))}))
};
}
}

View.start();
