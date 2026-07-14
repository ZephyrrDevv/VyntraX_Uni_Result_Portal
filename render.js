import { resultDom } from "./dom.js";

export function renderResult(student) {
  const studentResult = student.courses
    .map((course) => {
      return ` <div class="table_row">
        <div class="code">${course.code}</div>
        <div class="course">${course.title}</div>
        <div class="unit">${course.units}</div>
        <div class="score">${course.score ?? "Pending"}</div>
        <div class="grade">
          <span class="badge">${course.grade}</span>
        </div>
      </div>`;
    })
    .join("");

  resultDom.tableBody.innerHTML = studentResult;

  const totalUnit = student.courses.reduce((total, course) => {
    return total + course.units;
  }, 0);

  const unitPassed = student.courses.reduce((total, course) => {
    if (course.grade === "F" || course.grade === "Pending") {
      return total;
    }
    return total + course.units;
  }, 0);

  const gradePoint = { A: 5, B: 4, C: 3, D: 2, F: 0 };

  let cgpaValue = student.courses.reduce((total, course) => {
    return total + (gradePoint[course.grade] ?? 0) * course.units;
  }, 0);

  let finalCgpa = cgpaValue / totalUnit;

  let standing = "";

  if (finalCgpa >= 4.5) {
    standing = "First Class";
  } else if (finalCgpa >= 3.5) {
    standing = "Second Class Upper";
  } else if (finalCgpa >= 2.4) {
    standing = "Second Class Lower";
  } else if (finalCgpa >= 1.5) {
    standing = "Third Class";
  } else {
    standing = "Fail";
  }

  resultDom.studentName.textContent = student.name;
  resultDom.matricDisplay.textContent = student.matricNo;
  resultDom.departmentDisplay.textContent = student.department;
  resultDom.levelDisplay.textContent = student.level;
  resultDom.cgpa.textContent = finalCgpa.toFixed(2);
  resultDom.unitsRegistered.textContent = totalUnit;
  resultDom.unitsPassed.textContent = unitPassed;
  resultDom.standing.textContent = standing;
}
