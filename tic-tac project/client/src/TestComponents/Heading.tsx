import { useContext, type ReactNode } from "react";
import { LevelContext } from "./LevelContext";

interface HeadProps {
  children: ReactNode;
}
export default function Heading({ children }: HeadProps) {
  const { size, color } = useContext(LevelContext);
  switch (size) {
    case 1:
      return <h1 style={{ color: color[size] }}>{children}</h1>;

    case 2:
      return <h2 style={{ color: color[size] }}>{children}</h2>;

    case 3:
      return <h3 style={{ color: color[size] }}>{children}</h3>;

    case 4:
      return <h4>{children}</h4>;

    case 5:
      return <h5>{children}</h5>;

    default:
      throw new Error(`Unknown ${size}`);
  }
}
