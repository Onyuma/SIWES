import { createContext, useReducer, useMemo, useContext } from "react";
const ExpensesContext = createContext({
  expenses: [],
  deleteExpense: (id) => {},
  createExpense: ({ description, amount, date }) => {},
  updateExpense: (id, { description, amount, date }) => {},
});

export function useExpense() {
  return useContext(ExpensesContext);
}

const initialExpenses = [
  {
    description: "A penultimate student",
    amount: 45.56,
    date: new Date("2025-10-13"),
  },
];

function expensesReducer(expenses, action) {
  switch (action.type) {
    case "delete": {
      return expenses.filter((expense) => expense.id !== action.id);
    }
    case "create": {
      const id = new Date().toString();
      return [...expenses, { id, ...action.task }];
    }
    case "update": {
      return expenses.map((expense) => {
        if (expense.id === action.id) {
          return { ...action.task };
        }
        return expense;
      });
    }
  }
}
export default function ExpensesContextProvider({ children }) {
  const [expenses, dispatch] = useReducer(expensesReducer, initialExpenses);

  function deleteExpense(id) {
    dispatch({
      type: "delete",
      id,
    });
  }
  function createExpense({ description, amount, date }) {
    dispatch({
      type: "create",
      task: { description, amount, date },
    });
  }
  function updateExpense(id, { description, amount, date }) {
    dispatch({
      type: "update",
      id,
      task: { description, amount, date },
    });
  }

  const value = useMemo(
    () => ({
      expenses,
      createExpense,
      deleteExpense,
      updateExpense,
    }),
    [expenses]
  );

  return (
    <ExpensesContext.Provider value={value}>
      {children}
    </ExpensesContext.Provider>
  );
}
