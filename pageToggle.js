import { loginDom, screens } from "./dom.js";

export function showResult() {
  screens.loginScreen.style.display = "none";
  screens.resultScreen.style.display = "block";
}

export function showLogin() {
  screens.resultScreen.style.display = "none";
  screens.loginScreen.style.display = "grid";
  loginDom.errorMsg.textContent = "";
  loginDom.matric.value = "";
  loginDom.password.value = "";
  loginDom.department.value = "--Select your Department--";
}
