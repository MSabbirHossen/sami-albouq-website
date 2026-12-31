class View extends Page {
values() {
const s = {title: 'Shopping receipt logic', ask: 'You bought 3 apples for $2 each and a chocolate bar for $5. Write a single line of code to print the total cost.', out: 'Total: $11', code: 'System.out.println("Total: $"\n    + (3 * 2 + 5));', why: 'Multiplication comes first: 3 * 2 = 6\nThen the final sum: 6 + 5 = 11', msg: '', ...(this.state || {})};
const set = k => e => this.setState({[k]: e.target.value, msg: ''});
return {...s, steps: s.why.split('\n').filter(Boolean), setTitle: set('title'), setAsk: set('ask'), setOut: set('out'), setCode: set('code'), setWhy: set('why'), draft: () => this.setState({msg: 'Draft saved'}), save: e => { e.preventDefault(); this.setState({msg: 'Question published'}); }};
}
}

View.start();
