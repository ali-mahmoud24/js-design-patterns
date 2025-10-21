class Pizza {
  constructor(size, crust, toppings, extraCheese) {
    this.size = size;
    this.crust = crust;
    this.toppings = toppings;
    this.extraCheese = extraCheese;
  }

  getInfo() {
    return {
      size: this.size,
      crust: this.crust,
      toppings: this.toppings,
      extraCheese: this.extraCheese,
    };
  }
}

module.exports = Pizza;
