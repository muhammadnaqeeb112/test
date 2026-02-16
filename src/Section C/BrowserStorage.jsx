export function saveUser() {
  const user = { name: "Ali", age: 25 };
  localStorage.setItem("user", user);
}
export function getUser() {
  return JSON.parse(localStorage.getItem("user"));  //must parse objects
}