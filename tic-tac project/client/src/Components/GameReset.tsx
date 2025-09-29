interface ResetProps {
  onClick(): void;
}
export default function ResetButton({ onClick }: ResetProps) {
  return <button onClick={onClick}>Reset Game</button>;
}
