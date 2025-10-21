const Student = require('./Student');

class UndergraduateStudent extends Student {
  constructor(name, age, major) {
    super(name, age);
    this.major = major;
  }

  getInfo() {
    return `${super.getInfo()}, Major: ${this.major}, Type: Undergraduate`;
  }
}

module.exports = UndergraduateStudent;
