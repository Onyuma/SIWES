import NavBar from "./NavBar";
import Todo from "./Todo";
import "../App.css";
import "../index.css";
import Form from "./Form";
import NoData from "./NoData";
import { customAlphabet } from "nanoid";
import FilterButton from "./FilterButton";
import { useState, useRef, useEffect } from "react";
import FlipCard from "./FlipCard";
import "bootstrap/dist/css/bootstrap.css";
import "bootstrap/dist/js/bootstrap.js";
import Footer from "./Footer";
// interface Prop {
//   name: string;
// }

// function App({ name }: Prop) {
//   const [count, setCount] = useState(0);
//   console.log(name);

//   function updateCount() {
//     setCount((count) => count + 1);
//   }
//   const btn = <Button count={count} action={updateCount} />;
//   return (
//     <>
//       <div className="divClass">
//         <a href="https://vite.dev" target="_blank">
//           <img src={viteLogo} className="logo" alt="Vite logo" />
//         </a>
//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div>
//       <h1>Vite + React</h1>

//       <div className="divCard">
//         {btn}
//         <p>
//           Edit <code>src/App.tsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className="read-the-docs">
//         Click on the Vite and React logos to learn more
//       </p>
//     </>
//   );
// }

// export default App;

interface AppProps {
  DATA: { completed: boolean; id: string; name: string }[];
}
function usePrevious(value) {
  const ref = useRef();
  useEffect(() => {
    ref.current = value;
  });
  return ref.current;
}
const FILTER_MAP = {
  All: () => true,
  Completed: (task: { completed: boolean; id: string; name: string }) =>
    task.completed,
  Incompleted: (task: { completed: boolean; id: string; name: string }) =>
    !task.completed,
};

const FILTER_KEYS: string[] = Object.keys(FILTER_MAP);

function App({ DATA }: AppProps) {
  const [showEmptyBadge, setShowEmptyBadge] = useState(true);
  const [filter, setFilter] = useState("All");
  const [APIDATA, setDATA] = useState(DATA);

  const FILTERS = FILTER_KEYS.map((filter_key) => {
    return (
      <FilterButton
        name={filter_key}
        setFilter={(name) => setFilter(name)}
        isPressed={filter_key === filter}
        key={filter_key}
      />
    );
  });

  const ERRORBADGE = showEmptyBadge && (
    <NoData
      details="No data retrieved from API."
      title="Data Status:"
      onClose={handleClose}
    />
  );
  const DATALIST = APIDATA?.filter(FILTER_MAP[filter])?.map(
    ({ completed, id, name }, index) => (
      <Todo
        completed={completed}
        editTask={editTask}
        name={name}
        id={id}
        key={index}
        deleteTask={deleteTask}
        toggleTaskCompleted={toggleTaskCompleted}
      />
    )
  );
  const TODOS = DATALIST.length === 0 ? ERRORBADGE : DATALIST;

  function addTask(name: string) {
    const newTask = {
      completed: false,
      id: `u21cs${customAlphabet("1234", 4)()}`,
      name,
    };
    const updatedData = [...APIDATA, newTask];
    setDATA(updatedData);
  }

  function handleClose() {
    setShowEmptyBadge(false);
  }

  function toggleTaskCompleted(id: string) {
    const UPDATEDAPIDATA = APIDATA.map((data) => {
      if (data.id === id) {
        return {
          ...data,
          completed: !data.completed,
        };
      }
      return data;
    });

    setDATA(UPDATEDAPIDATA);
  }

  function deleteTask(id: string) {
    const NEWAPIDATA = APIDATA.filter((data) => data.id !== id);
    setDATA(NEWAPIDATA);
  }

  function handleSearch(search: string) {
    if (search.length !== 0) {
      setDATA(APIDATA.filter((data) => data.name === search));
    } else {
      setDATA(APIDATA.filter((e) => e));
    }
  }

  function editTask(id: string, newName: string) {
    const UPDATEDAPIDATA = APIDATA.map((task) => {
      if (task.id === id) {
        return {
          ...task,
          name: newName,
        };
      }
      return task;
    });

    setDATA(UPDATEDAPIDATA);
  }

  const listHeadingRef = useRef(null);
  const prevTaskLength = usePrevious(DATALIST.length);
  useEffect(() => {
    if (DATALIST.length < prevTaskLength) {
      listHeadingRef.current.focus();
    }
  }, [DATALIST.length, prevTaskLength]);

  return (
    <>
      <NavBar search={handleSearch} />

      <div className="todoapp stack-large">
        <h1>TodoMatic</h1>

        <Form addTask={addTask} />
        <div className="filters btn-group stack-exception">{FILTERS}</div>
        <FlipCard apiData={APIDATA} />

        <h2 id="list-heading" tabIndex={-1} ref={listHeadingRef}>
          {DATALIST.length} {DATALIST.length !== 1 ? "tasks" : "task"} remaining
        </h2>
        <ul
          role="list"
          className="todo-list stack-large stack-exception"
          aria-labelledby="list-heading"
        >
          {TODOS}
        </ul>
      </div>
      <Footer />
    </>
  );
}

export default App;
