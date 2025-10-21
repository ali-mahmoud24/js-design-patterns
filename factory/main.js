const StudentFactory = require('./StudentFactory');

const students = [
  StudentFactory.createStudent('undergraduate', 'Ali', 23, 'Computer Science'),
  StudentFactory.createStudent('graduate', 'Dina', 22, 'Political Research'),
  StudentFactory.createStudent('parttime', 'Yossef', 30, 20),
];

students.forEach((student) => console.log(student.getInfo()));
