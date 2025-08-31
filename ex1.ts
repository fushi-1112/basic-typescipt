interface Employee {
  id: number;
  name: string;
  position: string;
  salary: number;
}
typescipt

const employees: Employee[] = [
  { id: 1, name: "001", position: "Developer", salary: 35000 },
  { id: 2, name: "002", position: "Designer", salary: 30000 },
  { id: 3, name: "003", position: "Manager", salary: 50000 }
];

function findEmployeeByName(name: string): Employee | undefined {
  return employees.find(emp => emp.name === name);
}
console.log("รายชื่อพนักงานทั้งหมด:");
employees.forEach(emp => {
  console.log(`ID: ${emp.id}, ชื่อ: ${emp.name}, ตำแหน่ง: ${emp.position}, เงินเดือน: ${emp.salary}`);
});

const searchName = "วิภา";
const result = findEmployeeByName(searchName);

console.log("\n🔍 ผลการค้นหา:");
if (result) {
  console.log(`พบ: ID ${result.id}, ${result.name}, ${result.position}, เงินเดือน ${result.salary}`);
} else {
  console.log(`ไม่พบพนักงานชื่อ ${searchName}`);
}
