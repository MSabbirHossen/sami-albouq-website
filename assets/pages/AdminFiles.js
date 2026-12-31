class View extends Page {
constructor(p) {
super(p);
this.state = {q: ''};
}
values() {
const s = this.state, set = k => e => this.setState({[k]: e.target.value, msg: ''});
const R = [["chapter-1.pdf", "Slides", 1, "PDF, 708 KB"], ["Lab-0.pdf", "Lab 0", 1, "PDF, 113 KB"], ["Lab-1-1.pdf", "Lab 1", 1, "PDF, 96 KB"], ["Lab-1-2.pdf", "Lab 2", 1, "PDF, 120 KB"], ["chapter-2_1.pdf", "Slides, part 1", 2, "PDF, 718 KB"], ["chapter-2-2.pdf", "Slides, part 2", 2, "PDF, 976 KB"], ["Lab-2_1.pdf", "Lab 1", 2, "PDF, 116 KB"], ["chapter-3.pdf", "Slides", 3, "PDF, 338 KB"], ["Lab-3.pdf", "Lab 1", 3, "PDF, 143 KB"], ["chapter-4.pdf", "Slides", 4, "PDF, 1.2 MB"], ["Lab-4.pdf", "Lab 1", 4, "PDF, 100 KB"], ["chapter-5.pdf", "Slides", 5, "PDF, 365 KB"], ["Lab-5.pdf", "Lab 1", 5, "PDF, 99 KB"], ["Chapter-6-1.ppt", "Slides", 6, "PowerPoint, 1.1 MB"], ["Lab-6.pdf", "Lab 1", 6, "PDF, 70 KB"], ["chapter-7.pdf", "Slides", 7, "PDF, 315 KB"], ["Lab-7.pdf", "Lab 1", 7, "PDF, 92 KB"], ["ch01_SamiAlbouq-2.zip", "Sample folder", 0, "ZIP"]].filter(x => (x.join(' ') + ' chapter ' + x[2]).toLowerCase().includes(s.q.trim().toLowerCase()));
return {...s, setQ: set('q'), rows: R.map(x => ({f: x[0], w: x[2] ? 'Chapter ' + x[2] + ', ' + x[1] : 'Submitting labs, ' + x[1], s: x[3], al: 'Edit ' + x[0]})), n: R.length === 1 ? '1 file' : R.length + ' files'};
}
}

View.start();
