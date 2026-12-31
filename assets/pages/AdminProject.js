class View extends Page {
constructor(p) {
super(p);
this.state = {msg: '', t: "Grocery store payment system", o: "Write a Java program that lets a user add items to a cart, calculate totals and process payments. Keep everything in a single class, and do not use object-oriented features.", f: "Add items to cart: Name, price and quantity\nView cart: Every item with its total cost\nRemove items: By the user's input\nCalculate total: With a fixed tax rate, such as 5%\nProcess payment: Show the balance or the amount still due\nClear cart: Remove all items\nDisplay menu: Every option, including Exit", m: "main\naddItem\nviewCart\nremoveItem\ncalculateTotal\nprocessPayment\nclearCart\ndisplayMenu", b: "Check that prices, quantities and payments reject invalid input. Store items in arrays or an ArrayList, and test each method on its own first."};
}
values() {
const s = this.state, set = k => e => this.setState({[k]: e.target.value, msg: ''});
return {...s, setT: set('t'), setO: set('o'), setF: set('f'), setM: set('m'), setB: set('b'), save: e => { e.preventDefault(); this.setState({msg: 'Project saved'}); }};
}
}

View.start();
