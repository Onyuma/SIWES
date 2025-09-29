interface InputProps {
  handleInput(e): void;
  name: string;
  placeHolder: string;
  value: string | number;
  type: string;
}

const SocketInput = ({
  handleInput,
  name,
  placeHolder,
  type,
  value,
}: InputProps) => {
  return (
    <input
      type={type}
      value={value}
      className="border-2 w-[300px] p-2 "
      name={name}
      onChange={(e) => handleInput(e)}
      placeholder={placeHolder}
    />
  );
};

export default SocketInput;
