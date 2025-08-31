// ---------------------------
// Class Course
// ---------------------------
class Course {
  subjectName: string;
  grade: number;

  constructor(subjectName: string, grade: number) {
    this.subjectName = subjectName;
    this.grade = grade;
  }
}

// ---------------------------
// Class Student
// ---------------------------
class Student {
  studentID: number;
  name: string;
  courses: Course[];

  constructor(studentID: number, name: string, courses: Course[] = []) {
    this.studentID = studentID;
    this.name = name;
    this.courses = courses;
  }

  // Method: เพิ่มรายวิชาใหม่
  addCourse(subjectName: string, grade: number): void {
    this.courses.push(new Course(subjectName, grade));
  }

  // Method: คำนวณเกรดเฉลี่ย
  getAverage(): number {
    if (this.courses.length === 0) return 0;
    const total = this.courses.reduce((sum, c) => sum + c.grade, 0);
    return total / this.courses.length;
  }

  // Method: แสดงข้อมูลนักศึกษา
  printInfo(): void {
    console.log(`👩‍🎓 รหัส: ${this.studentID}, ชื่อ: ${this.name}`);
    this.courses.forEach((c, idx) => {
      console.log(`   วิชา ${idx + 1}: ${c.subjectName}, เกรด: ${c.grade}`);
    });
    console.log(`   📊 เกรดเฉลี่ย: ${this.getAverage().toFixed(2)}\n`);
  }
}

// ---------------------------
// การทำงานหลัก
// ---------------------------

// กำหนดนักศึกษา 3 คน แต่ละคนมี 4 รายวิชา
const students: Student[] = [
  new Student(1, "สมชาย", [
    new Course("Math", 3.5),
    new Course("English", 3.0),
    new Course("Science", 4.0),
    new Course("History", 2.5),
  ]),
  new Student(2, "วิภา", [
    new Course("Math", 4.0),
    new Course("English", 3.5),
    new Course("Science", 3.0),
    new Course("History", 3.5),
  ]),
  new Student(3, "อนันต์", [
    new Course("Math", 2.5),
    new Course("English", 2.0),
    new Course("Science", 3.0),
    new Course("History", 2.5),
  ]),
];

// แสดงผลข้อมูลนักศึกษาทุกคน
console.log("📋 ข้อมูลนักศึกษาก่อนเพิ่มรายวิชา");
students.forEach(s => s.printInfo());

// เพิ่มรายวิชาใหม่ให้แต่ละคน
students[0].addCourse("Programming", 4.0);
students[1].addCourse("Programming", 3.5);
students[2].addCourse("Programming", 2.5);

// แสดงผลข้อมูลอีกครั้ง
console.log("📋 ข้อมูลนักศึกษาหลังเพิ่มรายวิชา");
students.forEach(s => s.printInfo());
