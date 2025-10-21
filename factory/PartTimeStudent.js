const Student = require('./Student');

class PartTimeStudent extends Student {
  constructor(name, age, hoursPerWeek) {
    super(name, age);
    this.hoursPerWeek = hoursPerWeek;
  }

  getInfo() {
    return `${super.getInfo()}, Hours/Week: ${
      this.hoursPerWeek
    }, Type: Part-time`;
  }
}

module.exports = PartTimeStudent;
