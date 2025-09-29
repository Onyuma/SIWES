import { useContext, type ReactNode } from "react";
import { LevelContext } from "./LevelContext";

interface SectionProps {
  children: ReactNode;
}
export default function Section({ children }: SectionProps) {
  const level = useContext(LevelContext);

  return (
    <section>
      <LevelContext value={{ size: level.size + 1, color: level.color }}>
        {children}
      </LevelContext>
    </section>
  );
}
