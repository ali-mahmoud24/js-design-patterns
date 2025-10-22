class Student {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  getInfo() {
    return `Student: ${this.name}, Age: ${this.age}`;
  }
}

module.exports = Student;
