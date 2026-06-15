import React, { useState } from "react";
import styles from "./style/ExpanseTracker.module.css";

const ExpenseTracker = () => {
  const [isVisible, setIsVisible] = useState(false);

const user = {
  name: "Roman",
};

console.log(user.toString );
  
  
  const handleAddTransaction = () => {};

  const handleDelete = (id) => {};

  return (
    <div className={styles["tracker-container"]}>
      <h2>Expense Tracker</h2>

      <div className={styles["header-container"]}>
        <div className={styles.balance}>
          <h3 data-testid="balance-amount">Balance: ₹0</h3>
        </div>

        <button
          className={styles["toggle-form-button"]}
          data-testid="toggle-form-button"
          onClick={() => setIsVisible(!isVisible)}
        >
          {isVisible ? "Close Form" : "Open Form"}
        </button>
      </div>

      {isVisible ? (
        <div>
          <div className={styles.form}>
            <input type="text" data-testid="title-input" placeholder="Title" />
            <input
              type="number"
              data-testid="amount-input"
              placeholder="Amount"
              min="0"
            />
            <select data-testid="type-select">
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
            <button data-testid="add-button" onClick={handleAddTransaction}>
              Add Transaction
            </button>
          </div>
          <div className={styles.summary}>
            <div data-testid="income-amount">Income: ₹0</div>
            <div data-testid="expenses-amount">Expense: ₹0</div>
          </div>
          <input
            type="text"
            data-testid="search-input"
            placeholder="Search..."
            className={styles.search}
          />
        </div>
      ) : (
        <div>
          <div className={styles.summary}>
            <div data-testid="income-amount">Income: ₹0</div>
            <div data-testid="expenses-amount">Expense: ₹0</div>
          </div>
          <input
            type="text"
            data-testid="search-input"
            placeholder="Search..."
            className={styles.search}
          />
        </div>
      )}
    </div>
  );
};

export default ExpenseTracker;
