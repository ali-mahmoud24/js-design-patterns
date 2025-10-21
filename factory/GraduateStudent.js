const Student = require('./Student');

class GraduateStudent extends Student {
  constructor(name, age, researchTopic) {
    super(name, age);
    this.researchTopic = researchTopic;
  }

  getInfo() {
    return `${super.getInfo()}, Research Topic: ${
      this.researchTopic
    }, Type: Graduate`;
  }
}

module.exports = GraduateStudent;
