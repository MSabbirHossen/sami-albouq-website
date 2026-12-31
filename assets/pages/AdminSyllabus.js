class View extends Page {
constructor(p) {
super(p);
this.state = {msg: '', w: [["Final exam",40],["Midterm exam",20],["Homework",15],["Lab assignments",10],["Lab project",10],["Quizzes",5]], rules: "More than 25% absence means no final exam.\nLate homework is not accepted.\nNo make-up quizzes or midterms, except for hospitalization or detention.\nExams are closed book and in class.\nCheating or plagiarism results in an F.", outc: "Discuss fundamental programming concepts and languages\nApply elementary programming constructs\nDevelop algorithms using control structures\nAnalyze and implement loops\nWrite and use methods\nPerform file input and output\nDesign and use arrays\nImplement structured programs", book: "Y. Daniel Liang, Intro to Java Programming, Comprehensive Version, 10th edition, Pearson 2014", pre: "CSS-3100 Computing Fundamentals"};
}
values() {
const s = this.state, set = k => e => this.setState({[k]: e.target.value, msg: ''});
const sum = s.w.reduce((a, x) => a + Number(x[1] || 0), 0);
return {...s, rows: s.w.map((x, i) => ({id: 'w' + i, t: x[0], v: x[1], set: e => { const v = e.target.value; this.setState({msg: '', w: s.w.map((y, n) => n === i ? [y[0], v] : y)}); }})), bg: sum === 100 ? '#D5E6DE' : '#F2B33D', total: sum === 100 ? 'Total 100%' : 'Total ' + sum + '%. Change the weights so they add up to 100% before saving.', setRules: set('rules'), setOutc: set('outc'), setBook: set('book'), setPre: set('pre'), save: e => { e.preventDefault(); if (sum === 100) this.setState({msg: 'Syllabus saved'}); }};
}
}

View.start();
