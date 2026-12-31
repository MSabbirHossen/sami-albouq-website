class View extends Page {
values() {
const P = 'courses/programming/practice/java-basics/';
const C = [
{a:1,b:2,s:'Intro to Java',t:'Introduction to Computers, Programs, and Java',f:[['Slides','PDF, 708 KB','https://www.dropbox.com/scl/fi/y472kwd33s70f5wenxcmg/chapter-1.pdf?rlkey=11zjfutrts45np1vb7cjlg91j&dl=0'],['Lab 0','PDF, 113 KB','https://www.dropbox.com/scl/fi/yrswcu2odv23toks8vu1q/Lab-0.pdf?rlkey=45lp9712z12nt5a8y037ny8ag&dl=0'],['Lab 1','PDF, 96 KB','https://www.dropbox.com/scl/fi/6wczhwtyuwwuqlr2qzlob/Lab-1-1.pdf?rlkey=f2mobe9erx6bszcgknn1nujwe&dl=0'],['Lab 2','PDF, 120 KB','https://www.dropbox.com/scl/fi/fg0ew21ds75q6tyscg7vl/Lab-1-2.pdf?rlkey=1gfvav4h2w25c3y6tgcozexic&dl=0'],['Practice','6 questions',P]]},
{a:3,b:4,s:'Elementary programming',t:'Elementary Programming',d:'Assignment 1',f:[['Slides, part 1','PDF, 718 KB','https://www.dropbox.com/scl/fi/tict0uxnuv3l0zgtx9m2r/chapter-2_1.pdf?rlkey=c861jpz5v7jn5b2t5ozi6h4jv&dl=0'],['Slides, part 2','PDF, 976 KB','https://www.dropbox.com/scl/fi/vhk4flyqy4thxrlulgdim/chapter-2-2.pdf?rlkey=qcoieyqjl6k9u6hp2j7y1oimn&dl=0'],['Lab 1','PDF, 116 KB','https://www.dropbox.com/scl/fi/bi592ltke5kn62q4kaud0/Lab-2_1.pdf?rlkey=dno3fnb323ble3z9f9yn8gu62&dl=0'],['Practice 1','30 questions','courses/programming/practice/variables/'],['Practice 2','4 questions','courses/programming/practice/operators/']]},
{a:5,b:6,s:'Selections',t:'Selections',f:[['Slides','PDF, 338 KB','https://www.dropbox.com/scl/fi/hvmcm23qpwsyh8ch9vqpu/chapter-3.pdf?rlkey=o8ke13b1gt7z6235nxg7789cq&dl=0'],['Lab 1','PDF, 143 KB','https://www.dropbox.com/scl/fi/frr86ndq7k6x8r8q2gll1/Lab-3.pdf?rlkey=vf55kbljj7rmrjkc5owcgsse3&dl=0'],['Practice','8 scenarios','courses/programming/practice/logic/']]},
{a:7,b:8,s:'Math, characters, strings',t:'Mathematical Functions, Characters, and Strings',d:'Midterm exam',f:[['Slides','PDF, 1.2 MB','https://www.dropbox.com/scl/fi/pyorpcffbq0y73ktwob1k/chapter-4.pdf?rlkey=0ld1iln55u42u28dtkwuso6cd&dl=0'],['Lab 1','PDF, 100 KB','https://www.dropbox.com/scl/fi/x9fui09hc6ugbz9f3bf1r/Lab-4.pdf?rlkey=3pvj1zhxp5fzkx6ksa28ha8sq&dl=0']]},
{a:9,b:10,s:'Loops',t:'Loops',d:'Assignment 2',f:[['Slides','PDF, 365 KB','https://www.dropbox.com/scl/fi/jo5li26ej06ixpsyi8f6o/chapter-5.pdf?rlkey=foizby4fcq895b9mnm0vwfz1v&dl=0'],['Lab 1','PDF, 99 KB','https://www.dropbox.com/scl/fi/2lvs74iigi3qou6td6h0d/Lab-5.pdf?rlkey=ckqih5qpswh41n1orsf7y57yd&dl=0']]},
{a:11,b:12,s:'Methods',t:'Methods',d:'Assignment 3',f:[['Slides','PowerPoint, 1.1 MB','https://www.dropbox.com/scl/fi/g6919psgz3c4c8n5lhnuh/Chapter-6-1.ppt?rlkey=hsgvnrunsodeya2854k4sts1f&dl=0'],['Lab 1','PDF, 70 KB','https://www.dropbox.com/scl/fi/b7ho0etefer0c4hbm0t6h/Lab-6.pdf?rlkey=uutr3w2sf9vviu2vqiyu0mpd1&dl=0']]},
{a:13,b:14,s:'Arrays',t:'Single-Dimensional Arrays',d:'Assignment 4',f:[['Slides','PDF, 315 KB','https://www.dropbox.com/scl/fi/ar1nxw0v4r6x9w74jjvnc/chapter-7.pdf?rlkey=rk2gok7sb4lp6dfd0pgi95l0a&dl=0'],['Lab 1','PDF, 92 KB','https://www.dropbox.com/scl/fi/8oamfcfbqt2rxng5jac59/Lab-7.pdf?rlkey=iybl774lil55tiga9nx5jyyaf&dl=0']]},
{a:15,b:15,s:'Multi-dimensional arrays',t:'Multidimensional Arrays',f:[],e:'Slides and Lab 1 will be added before week 15.'},
{a:16,b:16,s:'Review',t:'Review for the Final Exam',d:'Final exam',f:[],e:'Use the slides and practice from chapters 1 to 8.'}
];
const w = Number(this.props.thisWeek ?? 5);
const now = C.findIndex(c => w >= c.a && w <= c.b);
const i = this.state?.i ?? now;
const wk = x => x.a === x.b ? '' + x.a : x.a + '–' + x.b;
const due = c => !c.d ? '' : c.d.startsWith('Assignment') ? c.d + ' is due by the end of week ' + c.b : c.d + (c.a === c.b ? ' this week' : ' in these weeks');
return {
away: i !== now ? 'visible' : 'hidden',
heroes: C.map((c, n) => ({vis: n === i ? 'visible' : 'hidden', op: n === i ? 1 : 0, tr: n === i ? 'opacity .24s ease-out .1s, visibility 0s .1s' : 'opacity .1s ease-in, visibility 0s .1s', title: c.t, due: due(c), empty: c.e || '', when: (n === now ? 'this is week ' + w : (c.a === c.b ? 'week ' : 'weeks ') + wk(c)),
files: c.f.map(f => ({name: f[0], meta: f[1], href: f[2]}))})),
reset: () => this.setState({i: now}),
chapters: C.map((x, n) => ({weeks: wk(x), short: x.s, flag: x.d || '', on: n === i, grow: x.a === x.b ? 1 : 1.3, basis: '104px', bg: n === i ? '#0B4F3F' : '#FFFFFF', fg: n === i ? '#FFFFFF' : '#12241E', pick: () => this.setState({i: n})}))
};
}
}

View.start({"thisWeek": 5});
