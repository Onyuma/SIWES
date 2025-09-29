import { createContext, useState } from "react";
import TransactionCard from "../../ui/TransactionCard";

export const TransactionContext = createContext({
  transactionStatus: "fail",
  showTransactionCard: false,
  startTransactionCard: (status) => {},
  stopTransactionCard: () => {},
});

export default function TransactionContextProvider({ children }) {
  const [showTransactionCard, setShowTransactionCard] = useState(false);
  const [status, setStatus] = useState("fail");
  function startTransactionCard(status) {
    setShowTransactionCard(true);
  }
  function stopTransactionCard() {
    setShowTransactionCard(false);
  }
  const value = {
    transactionStatus: status,
    showTransactionCard: showTransactionCard,
    startTransactionCard: startTransactionCard,
    stopTransactionCard: stopTransactionCard,
  };

  return (
    <TransactionContext.Provider value={value}>
      {children}
      {showTransactionCard && <TransactionCard />}
    </TransactionContext.Provider>
  );
}
