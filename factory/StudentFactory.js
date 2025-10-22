const PartTimeStudent = require('./PartTimeStudent');
const FullTimeStudent = require('./FullTimeStudent');
const OnlineStudent = require('./OnlineStudent');

class StudentFactory {
  static createStudent(type, name, age, extra) {
    switch (type) {
      case 'fulltime':
        return new FullTimeStudent(name, age, extra); // extra = major
      case 'online':
        return new OnlineStudent(name, age, extra); // extra = platform
      case 'parttime':
        return new PartTimeStudent(name, age, extra); // extra = hoursPerWeek
      default:
        throw new Error('Invalid student type');
    }
  }
}

module.exports = StudentFactory;
