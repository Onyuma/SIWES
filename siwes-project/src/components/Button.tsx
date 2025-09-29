import type { ReactNode } from "react";

interface Prop {
  btnClass: "primary" | "secondary" | "danger";
  children?: ReactNode;
  count: string;
  handleClick: () => void;
}
function Button({ children, count, handleClick, btnClass }: Prop) {
  return (
    <button className={"btn btn-" + btnClass} onClick={handleClick}>
      {children} {count}
    </button>
  );
}

export default Button;
