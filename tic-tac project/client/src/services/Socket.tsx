import { useReducer } from "react";
import SocketInput from "./SocketInput";
import SocketButton from "./SocketButton";

const Socket = () => {
  // const socket = io("http://localhost:4000");
  // const [users, setUsers] = useState([]);
  // useEffect(() => {
  //   async function connectSocket() {
  //     socket.on("connect", () => {
  //       socket.on("products", (products) => {
  //         setUsers(products);
  //         console.log(products);
  //       });
  //     });
  //   }
  //   connectSocket();
  //   return () => {
  //     socket.disconnect();
  //   };
  // });

  // function handleInput(e) {
  //   const { name, value } = e.target;
  //   const currentObj = { [name]: value };
  //   setScores((prev) => ({ ...prev, ...currentObj }));
  // }

  // function handleSubmit() {
  //   socket.emit("scores", scores);
  // }

  const [state, dispatch] = useReducer(
    function (state, action) {
      switch (action.type) {
        case "SET_NAME":
          return {
            ...state,
            name: action.newName,
            isVerified: state.name.length !== 0 && state.score !== 0,
          };
        case "SET_SCORE":
          return {
            ...state,
            score: action.newScore,
            isVerified: state.name.length !== 0 && state.score !== 0,
          };
      }
    },
    {
      isVerified: false,
      name: "",
      score: 0,
    }
  );

  return (
    <div className="grid grid-cols-2 items-center  w-4xl h-fit bg-fuchsia-100 gap-3 p-8 justify-start">
      <div className="flex flex-col justify-center items-center gap-3">
        <h1 className="text-4xl font-light text-gray-400">
          Socket.io Tutorial
        </h1>
        {/* <h2 className="text-[18px] font-bold text-green-500">
          Total Number of Users: {users.length}
        </h2> */}
        <SocketInput
          placeHolder="Enter your name "
          value={state.name}
          name="name"
          handleInput={(e) =>
            dispatch({
              type: "SET_NAME",
              newName: e.target.value,
            })
          }
          type="text"
        />
        <SocketInput
          placeHolder="Enter your score"
          value={state.score}
          name="score"
          handleInput={(e) =>
            dispatch({
              type: "SET_SCORE",
              newScore: Number(e.target.value),
            })
          }
          type="number"
        />
        <SocketButton
          checkDisability={!state.isVerified}
          handleSubmit={() => console.log(state)}
        />
      </div>
    </div>
  );
};

export default Socket;
