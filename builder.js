class PizzaBuilder {
  constructor() {
    // Private pizza object
    this._pizza = {
      size: null,
      crust: null,
      toppings: [],
      extraCheese: false,
    };
  }

  setSize(size) {
    this._pizza.size = size;
    return this;
  }

  setCrust(crust) {
    this._pizza.crust = crust;
    return this;
  }

  addTopping(topping) {
    this._pizza.toppings.push(topping);
    return this;
  }

  addExtraCheese() {
    this._pizza.extraCheese = true;
    return this;
  }

  build() {
    return { ...this._pizza };
  }
}

// Usage
const myPizza = new PizzaBuilder()
  .setSize('Large')
  .setCrust('Thin')
  .addTopping('Pepperoni')
  .addTopping('Mushrooms')
  .addExtraCheese()
  .build();

console.log(myPizza);
