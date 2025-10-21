const Pizza = require('./Pizza');

class PizzaBuilder {
  constructor() {
    this._size = null;
    this._crust = null;
    this._toppings = [];
    this._extraCheese = false;
  }

  setSize(size) {
    this._size = size;
    return this; // Enable chaining
  }

  setCrust(crust) {
    this._crust = crust;
    return this;
  }

  addTopping(topping) {
    this._toppings.push(topping);
    return this;
  }

  addExtraCheese() {
    this._extraCheese = true;
    return this;
  }

  build() {
    return new Pizza(this._size, this._crust, this._toppings, this._extraCheese);
  }
}

module.exports = PizzaBuilder;
