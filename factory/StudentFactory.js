// StudentFactory.js
const UndergraduateStudent = require('./UndergraduateStudent');
const GraduateStudent = require('./GraduateStudent');
const PartTimeStudent = require('./PartTimeStudent');

class StudentFactory {
  static createStudent(type, name, age, extra) {
    switch (type) {
      case 'undergraduate':
        return new UndergraduateStudent(name, age, extra); // extra = major
      case 'graduate':
        return new GraduateStudent(name, age, extra); // extra = researchTopic
      case 'parttime':
        return new PartTimeStudent(name, age, extra); // extra = hoursPerWeek
      default:
        throw new Error('Invalid student type');
    }
  }
}

module.exports = StudentFactory;
