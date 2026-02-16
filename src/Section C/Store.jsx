class Store {
  count = 0;
  increment() {
    this.count++;
  }
}
const store = new Store();
export default store