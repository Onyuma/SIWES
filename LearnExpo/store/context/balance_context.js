import { act, createContext, useContext, useMemo, useReducer } from "react";

const BalanceContext = createContext({
  balance: 0.0,
  deposit: (amount) => {},
  withdraw: (amount) => {},
  accountStatus: "",
  activateAccount: () => {},
  deactivateAccount: () => {},
});

export const useBalance = () => useContext(BalanceContext);
function balanceReducer(balance, action) {
  switch (action.type) {
    case "deposit": {
      return balance + action.amount;
    }
    case "withdraw": {
      return balance - action.amount;
    }
  }
}

function accountReducer(status, action) {
  switch (action.type) {
    case "activate": {
      return "Active";
    }
    case "deactivate": {
      return "Block";
    }
    default: {
      return "Normal";
    }
  }
}
export default function BalanceContextProvider({ children }) {
  const [balance, dispatch] = useReducer(balanceReducer, 20.0);
  const [accountStatus, statusDispatch] = useReducer(accountReducer, "Normal");
  function deposit(amount) {
    dispatch({
      type: "deposit",
      amount,
    });
  }
  function withdraw(amount) {
    dispatch({
      type: "withdraw",
      amount,
    });
  }
  function activateAccount() {
    statusDispatch({
      type: "activate",
    });
  }
  function deactivateAccount() {
    statusDispatch({
      type: "deactivate",
    });
  }
  const value = useMemo(
    () => ({
      balance,
      deposit,
      withdraw,
      accountStatus,
      activateAccount,
      deactivateAccount,
    }),
    [balance, accountStatus]
  );
  return (
    <BalanceContext.Provider value={value}>{children}</BalanceContext.Provider>
  );
}
