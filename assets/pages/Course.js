class View extends Page {
values() {
const P = 'practice/java-basics/', s = this.state || {};
const C = [
['Introduction to Computers, Programs, and Java','Weeks 1–2',[['Slides','PDF, 708 KB','https://www.dropbox.com/scl/fi/y472kwd33s70f5wenxcmg/chapter-1.pdf?rlkey=11zjfutrts45np1vb7cjlg91j&dl=0'],['Lab 0','PDF, 113 KB','https://www.dropbox.com/scl/fi/yrswcu2odv23toks8vu1q/Lab-0.pdf?rlkey=45lp9712z12nt5a8y037ny8ag&dl=0'],['Lab 1','PDF, 96 KB','https://www.dropbox.com/scl/fi/6wczhwtyuwwuqlr2qzlob/Lab-1-1.pdf?rlkey=f2mobe9erx6bszcgknn1nujwe&dl=0'],['Lab 2','PDF, 120 KB','https://www.dropbox.com/scl/fi/fg0ew21ds75q6tyscg7vl/Lab-1-2.pdf?rlkey=1gfvav4h2w25c3y6tgcozexic&dl=0'],['Practice','6 questions',P]]],
['Elementary Programming','Weeks 3–4',[['Slides, part 1','PDF, 718 KB','https://www.dropbox.com/scl/fi/tict0uxnuv3l0zgtx9m2r/chapter-2_1.pdf?rlkey=c861jpz5v7jn5b2t5ozi6h4jv&dl=0'],['Slides, part 2','PDF, 976 KB','https://www.dropbox.com/scl/fi/vhk4flyqy4thxrlulgdim/chapter-2-2.pdf?rlkey=qcoieyqjl6k9u6hp2j7y1oimn&dl=0'],['Lab 1','PDF, 116 KB','https://www.dropbox.com/scl/fi/bi592ltke5kn62q4kaud0/Lab-2_1.pdf?rlkey=dno3fnb323ble3z9f9yn8gu62&dl=0'],['Practice 1','30 questions','practice/variables/'],['Practice 2','4 questions','practice/operators/']]],
['Selections','Weeks 5–6',[['Slides','PDF, 338 KB','https://www.dropbox.com/scl/fi/hvmcm23qpwsyh8ch9vqpu/chapter-3.pdf?rlkey=o8ke13b1gt7z6235nxg7789cq&dl=0'],['Lab 1','PDF, 143 KB','https://www.dropbox.com/scl/fi/frr86ndq7k6x8r8q2gll1/Lab-3.pdf?rlkey=vf55kbljj7rmrjkc5owcgsse3&dl=0'],['Practice','8 scenarios','practice/logic/']]],
['Mathematical Functions, Characters, and Strings','Weeks 7–8',[['Slides','PDF, 1.2 MB','https://www.dropbox.com/scl/fi/pyorpcffbq0y73ktwob1k/chapter-4.pdf?rlkey=0ld1iln55u42u28dtkwuso6cd&dl=0'],['Lab 1','PDF, 100 KB','https://www.dropbox.com/scl/fi/x9fui09hc6ugbz9f3bf1r/Lab-4.pdf?rlkey=3pvj1zhxp5fzkx6ksa28ha8sq&dl=0']]],
['Loops','Weeks 9–10',[['Slides','PDF, 365 KB','https://www.dropbox.com/scl/fi/jo5li26ej06ixpsyi8f6o/chapter-5.pdf?rlkey=foizby4fcq895b9mnm0vwfz1v&dl=0'],['Lab 1','PDF, 99 KB','https://www.dropbox.com/scl/fi/2lvs74iigi3qou6td6h0d/Lab-5.pdf?rlkey=ckqih5qpswh41n1orsf7y57yd&dl=0']]],
['Methods','Weeks 11–12',[['Slides','PowerPoint, 1.1 MB','https://www.dropbox.com/scl/fi/g6919psgz3c4c8n5lhnuh/Chapter-6-1.ppt?rlkey=hsgvnrunsodeya2854k4sts1f&dl=0'],['Lab 1','PDF, 70 KB','https://www.dropbox.com/scl/fi/b7ho0etefer0c4hbm0t6h/Lab-6.pdf?rlkey=uutr3w2sf9vviu2vqiyu0mpd1&dl=0']]],
['Single-Dimensional Arrays','Weeks 13–14',[['Slides','PDF, 315 KB','https://www.dropbox.com/scl/fi/ar1nxw0v4r6x9w74jjvnc/chapter-7.pdf?rlkey=rk2gok7sb4lp6dfd0pgi95l0a&dl=0'],['Lab 1','PDF, 92 KB','https://www.dropbox.com/scl/fi/8oamfcfbqt2rxng5jac59/Lab-7.pdf?rlkey=iybl774lil55tiga9nx5jyyaf&dl=0']]],
['Multidimensional Arrays','Week 15',[]]];
const full = s.full ?? 'Sami Albouq', chap = s.chap || '2';
const nm = full.trim().split(/\s+/).filter(Boolean).map(x => x[0].toUpperCase() + x.slice(1)).join('') || 'FirstLast';
return {
full, chap, folder: 'ch0' + chap + '_' + nm,
setFull: e => this.setState({full: e.target.value}), setChap: e => this.setState({chap: e.target.value}),
chapters: C.map((c, i) => ({page: 'chapters/' + (i + 1) + '/', n: i + 1, title: c[0], weeks: c[1], empty: c[2].length ? '' : 'Slides and Lab 1 will be added before week 15.', files: c[2].map(f => ({name: f[0], meta: f[1], href: f[2]}))}))
};
}
}

View.start();
