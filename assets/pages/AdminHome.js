class View extends Page {
values() {
const w = this.state?.w || 5, T = ['Intro to Java','Elementary Programming','Selections','Math, Characters, and Strings','Loops','Methods','Single-Dimensional Arrays'];
return {w, topic: w === 16 ? 'Review' : w === 15 ? 'Multidimensional Arrays' : T[Math.ceil(w / 2) - 1], prev: () => this.setState({w: Math.max(1, w - 1)}), next: () => this.setState({w: Math.min(16, w + 1)})};
}
}

View.start();
