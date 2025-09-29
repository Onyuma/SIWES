import { createContext, useState, useContext } from "react";
import LoaderIndicator from "../../utils/LoaderIndicator";

export const LoaderContext = createContext({
  showLoader: false,
  startLoader: () => {},
  stopLoader: () => {},
});

export default function LoaderContextProvider({ children }) {
  const context = useContext(LoaderContext);
  const [showLoader, setShowLoader] = useState(context.showLoader);
  function startLoader() {
    setShowLoader(true);
  }

  function stopLoader() {
    setShowLoader(false);
  }

  const value = {
    showLoader: showLoader,
    startLoader: startLoader,
    stopLoader: stopLoader,
  };
  return (
    <LoaderContext.Provider value={value}>
      {children}
      {showLoader && <LoaderIndicator />}
    </LoaderContext.Provider>
  );
}
