import React from "react";

function ExpenseItem({ expense, onDelete }) {
  return (
    <li>
      {expense.title} - ${expense.amount.toFixed(2)}
      <button
        onClick={() => onDelete(expense.id)}
        style={{ marginLeft: '10px' }}
      >
        ❌
      </button>
    </li>
  );
}

export default ExpenseItem;
