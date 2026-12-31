class View extends Page {
values() {
const o = !!this.state?.o;
return {print: () => window.print(), open: o, label: o ? 'Hide committee work' : 'Show committee work (21)', toggle: () => this.setState({o: !o})};
}
}

View.start();
