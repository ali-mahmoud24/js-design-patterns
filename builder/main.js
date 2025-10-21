const PizzaBuilder = require('./PizzaBuilder');

const myPizza = new PizzaBuilder()
  .setSize('Large')
  .setCrust('Thin')
  .addTopping('Pepperoni')
  .addTopping('Mushrooms')
  .addExtraCheese()
  .build();

console.log(myPizza.getInfo());
