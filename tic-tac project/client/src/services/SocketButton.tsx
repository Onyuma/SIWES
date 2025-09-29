interface BtnProps {
  checkDisability: boolean;
  handleSubmit(): void;
}
const SocketButton = ({ checkDisability, handleSubmit }: BtnProps) => {
  return (
    <button
      disabled={checkDisability}
      onClick={handleSubmit}
      className="bg-blue-500 disabled:bg-gray-400 w-fit text-white p-3"
    >
      Submit Score{" "}
    </button>
  );
};

export default SocketButton;
