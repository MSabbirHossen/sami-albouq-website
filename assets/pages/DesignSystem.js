class View extends Page {
values() {
const o = !!this.state?.o;
return {open: o, label: o ? "Close" : "Try it", flip: () => this.setState({o: !o})};
}
}

View.start();
