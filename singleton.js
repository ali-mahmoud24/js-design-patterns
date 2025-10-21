class Counter {
  // Private static instance variable
  static #instance = null;

  constructor() {
    if (Counter.#instance) {
      return Counter.#instance; // Return existing instance
    }

    this.count = 0; // Initialize counter
    Counter.#instance = this; // Store the singleton instance
  }

  increment() {
    this.count++;
    console.log(`Count: ${this.count}`);
  }

  decrement() {
    if (this.count > 0) this.count--;
    console.log(`Count: ${this.count}`);
  }

  getCount() {
    return this.count;
  }

  static getInstance() {
    if (!Counter.#instance) {
      Counter.#instance = new Counter();
    }
    return Counter.#instance;
  }
}

// Usage
const counter1 = Counter.getInstance();
counter1.increment(); // Count: 1

const counter2 = Counter.getInstance();
counter2.increment(); // Count: 2

console.log(counter1 === counter2); // true (same instance)

counter1.decrement(); // Count: 1
console.log(counter2.getCount()); // 1
