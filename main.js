import { loginDom } from "./dom.js";
import { studentData } from "./data.js";
import { showResult } from "./pageToggle.js";
import { showLogin } from "./pageToggle.js";
import { renderResult } from "./render.js";

async function mainLogic() {
  const typedMatric = loginDom.matric.value.trim();
  const typedPassword = loginDom.password.value.trim();
  const typedDepartment = loginDom.department.value.trim();

  if (!typedMatric || !typedPassword || !typedDepartment) {
    loginDom.errorMsg.textContent = "Please fill in all fields";
    return;
  }

  function fakeFech() {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const result = studentData.find((student) => {
          return (
            typedMatric === student.matricNo &&
            typedPassword === student.password &&
            typedDepartment === student.department
          );
        });

        if (result) {
          resolve(result);
        } else {
          reject("No record found");
        }
      }, 3000);
    });
  }

  try {
    loginDom.errorMsg.textContent = "Checking your details...";
    const result = await fakeFech();
    showResult();
    renderResult(result);
  } catch (error) {
    loginDom.errorMsg.textContent = "Invalid Login Credentials! Try Again";
  }
}

loginDom.checkBtn.addEventListener("click", mainLogic);
loginDom.logoutBtn.addEventListener("click", showLogin);
