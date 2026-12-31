class View extends Page {
constructor(p) {
super(p);
this.state = {o: 0};
}
values() {
const s = this.state, set = k => e => this.setState({[k]: e.target.value, msg: ''});
const D = [[1, "Java output and math operations", "6 questions", [["1", "The basic calculator output"], ["2", "Drawing a square border"], ["3", "Shopping receipt logic"], ["4", "Building the \"IU\" initials"], ["5", "Remainder analysis"], ["6", "The growing triangle"]]], [2, "Variables and data", "30 questions", [["1–6", "Validity Check"], ["7", "The Initial Balance"], ["8–12", "Scenario Mapping"], ["13", "Incrementing Scores"], ["14–18", "Multi-step Math"], ["19–24", "Shorthand Conversion"], ["25–30", "Will it Compile?"]]], [2, "Unary operators", "4 questions", [["1", "The Pre-Increment Update"], ["2", "The Post-Increment Delay"], ["3", "Compound Expression Evaluation"], ["4", "Decrement Logic in Loops"]]], [3, "Logic and control flow", "8 scenarios", [["1", "Voting Age Check"], ["6", "The Movie Night Choice"], ["7", "Safe Airplane Takeoff"], ["8", "Tom's Burger Budget"], ["9", "The Magic Number Game"], ["10", "Passing the Class"], ["11", "Machine Sync Test"], ["12", "The Comfort Thermostat"]], "Scenarios 2 to 5 are missing"]];
return {...s, sets: D.map((x, i) => ({c: x[0], t: x[1], n: x[2], note: x[4] || '', open: s.o === i, toggle: () => this.setState({o: s.o === i ? -1 : i}), q: x[3].map(y => ({l: y[0], n: y[1]}))}))};
}
}

View.start();
