const Student = require('./Student');

class FullTimeStudent extends Student {
  constructor(name, age, major) {
    super(name, age);
    this.major = major;
  }

  getInfo() {
    return `${super.getInfo()} | Major: ${this.major} | Type: Full-Time`;
  }
}

module.exports = FullTimeStudent;
