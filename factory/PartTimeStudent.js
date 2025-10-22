const Student = require('./Student');

class PartTimeStudent extends Student {
  constructor(name, age, hoursPerWeek) {
    super(name, age);
    this.hoursPerWeek = hoursPerWeek;
  }

  getInfo() {
    return `${super.getInfo()} | Works ${
      this.hoursPerWeek
    } hrs/week | Type: Part-Time`;
  }
}

module.exports = PartTimeStudent;
