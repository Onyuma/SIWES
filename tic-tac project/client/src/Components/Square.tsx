type SquareProps = {
  onClick(): void;
  value: string;
};

export default function Square({ onClick, value }: SquareProps) {
  return (
    <div className="square" onClick={onClick}>
      {value}
    </div>
  );
}
