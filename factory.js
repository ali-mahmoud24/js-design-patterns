// Base Student class
class Student {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  getInfo() {
    return `Name: ${this.name}, Age: ${this.age}`;
  }
}

// Different types of Students
class UndergraduateStudent extends Student {
  constructor(name, age, major) {
    super(name, age);
    this.major = major;
  }

  getInfo() {
    return `${super.getInfo()}, Major: ${this.major}, Type: Undergraduate`;
  }
}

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

// Student Factory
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

// Usage
const students = [
  StudentFactory.createStudent('undergraduate', 'Ali', 23, 'Computer Science'),
  StudentFactory.createStudent('graduate', 'Dina', 22, 'Political Research'),
  StudentFactory.createStudent('parttime', 'Yossef', 30, 20),
];

students.forEach((student) => console.log(student.getInfo()));
