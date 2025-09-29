// import { useReducer } from "react";

// export default function Second() {
//   const [task, dispatch] = useReducer(myReducer, "Onyuma John");
//   const [clear, dispatchClear] = useReducer(clearReducer, false);

//   function handleTyping(e: ChangeEvent) {
//     dispatch({
//       type: "add",
//       value: e.target.value,
//       bool: clear,
//     });
//   }
//   return (
//     <>
//       <form>
//         <input
//           type="text"
//           value={task}
//           onChange={(e) => handleTyping(e)}
//           disabled={clear}
//         />
//         <input
//           type="checkbox"
//           onChange={() =>
//             dispatchClear({
//               type: "clear",
//               val: task,
//             })
//           }
//         />
//       </form>
//     </>
//   );
// }

// function clearReducer(init: boolean, obj: { type: string; val: string }) {
//   switch (obj.type) {
//     case "clear":
//       return !init;
//     default:
//       return false;
//   }
// }

// // function myReducer(
// //   initState: string,
// //   actObject: { type: string; value: string; bool: boolean }
// // ) {
// //   switch (actObject.type) {
// //     case "add": {
// //       if (actObject.value.length > 10) {
// //         actObject.bool = true;
// //       }
// //       return actObject.value;

// //     default:
// //       throw new Error("Error occurred");
// //   }
// // }

// // function handleAddTask(text) {
// //   setTasks([
// //     ...tasks,
// //     {
// //       id: nextId++,
// //       text: text,
// //       done: false,
// //     },
// //   ]);
// // }
