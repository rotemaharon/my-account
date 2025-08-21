export default class ActionsManager {
  constructor() {
    this.actions = JSON.parse(localStorage.getItem("actions")) || [];
    this.balance = 0;
    this.calcBalance();
  }

  saveLocalStorage() {
    localStorage.setItem("actions", JSON.stringify(this.actions));
  }

  addAction(action) {
    this.actions.push(action);
    this.calcBalance();
    this.saveLocalStorage();
  }

  deleteAction(id) {
    let indexToDelete = this.actions.findIndex((action) => action.id == id);
    this.actions.splice(indexToDelete, 1);
    this.calcBalance();
    this.saveLocalStorage();
  }

  updateAction(id, newAmount) {
    let indexToUpdate = this.actions.findIndex((action) => action.id == id);
    let actionToUpdate = this.actions[indexToUpdate];
    actionToUpdate.amount = newAmount;
    if (newAmount >= 0) {
      actionToUpdate.type = "income";
    } else {
      actionToUpdate.type = "expense";
    }
    this.calcBalance();
    this.saveLocalStorage();
  }

  calcBalance() {
    this.balance = this.actions.reduce(
      (total, action) => total + action.amount,
      0
    );
  }
}
