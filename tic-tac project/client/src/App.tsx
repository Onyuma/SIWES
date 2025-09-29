import {
  RouterProvider,
  Route,
  createBrowserRouter,
  createRoutesFromElements,
  Form,
  useNavigation,
} from "react-router";
import DetailPage, { loader as detailLoader } from "./GymComponents/DetailPage";
import Layout from "./GymComponents/Layouts/Layout.js";
import Main from "./GymComponents/Main";
import AdminLayout from "./GymComponents/Layouts/AdminLayout.js";

// import "../server.js";
import Books, { loader as booksLoader } from "./GymComponents/Books.js";
import VanDetailLayout from "./GymComponents/Layouts/VanDetailLayout.js";
import HostItems, { loader as hostLoader } from "./GymComponents/HostItems.js";
import SmallDetail from "./GymComponents/MiniDetail/SmallDetail.js";
import PriceDetail from "./GymComponents/MiniDetail/PriceDetail.js";
import NotFound from "./GymComponents/MiniDetail/404.js";
import Error from "./GymComponents/MiniDetail/Error.js";
import LoginForm, {
  loader as loginLoader,
  action as loginAction,
} from "./GymComponents/Login.js";
import { createUser, userLogins } from "./services/apis.js";

// type RowProps = {
//   category: string;
// };
// function ProductCategoryRow({ category }: RowProps) {
//   return (
//     <tr>
//       <th colSpan={2}>{category}</th>
//     </tr>
//   );
// }
// type ProductProps = {
//   product: {
//     category: string;
//     price: string;
//     stocked: boolean;
//     name: string;
//   };
//   onPriceIncrease(name: string): void;
// };

// function ProductRow({ onPriceIncrease, product }: ProductProps) {
//   const name = product.stocked ? (
//     product.name
//   ) : (
//     <span style={{ color: "red" }}>{product.name}</span>
//   );

//   return (
//     <tr onClick={() => onPriceIncrease(product.name)}>
//       <td>{name}</td>
//       <td>{product.price}</td>
//     </tr>
//   );
// }

// type TableProps = {
//   product: {
//     category: string;
//     price: string;
//     stocked: boolean;
//     name: string;
//   }[];
//   filterText: string;
//   isStockOnly: boolean;
//   onPrice(name: string): void;
// };

// function ProductTable({
//   onPrice,
//   isStockOnly,
//   filterText,
//   product,
// }: TableProps) {
//   let row = [];
//   let lastCategory: string | null = null;

//   product.forEach((product) => {
//     if (product.name.toLowerCase().indexOf(filterText.toLowerCase()) === -1) {
//       return;
//     }
//     if (isStockOnly && !product.stocked) {
//       return;
//     }
//     if (lastCategory !== product.category) {
//       row.push(
//         <ProductCategoryRow
//           category={product.category}
//           key={product.category}
//         />
//       );
//     }
//     row.push(
//       <ProductRow
//         onPriceIncrease={onPrice}
//         product={product}
//         key={product.name}
//       />
//     );
//     lastCategory = product.category;
//   });

//   const output = row.length ? row : `${filterText} not found`;
//   return (
//     <table>
//       <thead>
//         <tr>
//           <th>Name</th>
//           <th>Price</th>
//         </tr>
//       </thead>
//       <tbody>{output}</tbody>
//     </table>
//   );
// }

// type SearchProps = {
//   filterText: string;
//   isStockOnly: boolean;
//   onStock(value: boolean): void;
//   onInputChange(value: string): void;
// };
// function SearchBar({
//   isStockOnly,
//   filterText,
//   onInputChange,
//   onStock,
// }: SearchProps) {
//   return (
//     <form>
//       <input
//         type="text"
//         placeholder="Search..."
//         value={filterText}
//         onChange={(e) => {
//           onInputChange(e.target.value);
//         }}
//         name="item"
//       />
//       <label>
//         <input
//           type="checkbox"
//           checked={isStockOnly}
//           onChange={(e) => {
//             onStock(e.target.checked);
//           }}
//         />{" "}
//         Only show products in stock
//       </label>
//     </form>
//   );
// }

// function ProductSearchable() {
//   const [filterText, setFilterText] = useState("ba");
//   const [isStockOnly, setIsStock] = useState(false);
//   const [products, setProducts] = useState<
//     {
//       category: string;
//       price: string;
//       stocked: boolean;
//       name: string;
//     }[]
//   >([]);

//   function handlePriceIncrease(name: string) {
//     const newItem = products.map((item) => {
//       if (item.name == name) {
//         return {
//           ...item,
//           stocked: !item.stocked,
//         };
//       }
//       return item;
//     });
//     setProducts(newItem);
//   }
//   useEffect(() => {
//     fetch("./src/TestComponents/api/data.json")
//       .then((e) => {
//         return e.json();
//       })
//       .then((e) => {
//         setProducts(e);
//         console.log(e[0]);
//       })
//       .catch((e) => {
//         console.log(e);
//       });
//   }, []);

//   const [count, setCount] = useState(10);

//   function handleClick() {
//     setCount((old) => {
//       if (old > 0) {
//         return old - 1;
//       }
//       return count;
//     });
//   }
//   return products ? (
//     <div>
//       <button onClick={handleClick}>Button Clicked {count}</button>
//       <SearchBar
//         isStockOnly={isStockOnly}
//         filterText={filterText}
//         onInputChange={setFilterText}
//         onStock={setIsStock}
//       />
//       <ProductTable
//         onPrice={handlePriceIncrease}
//         product={products}
//         isStockOnly={isStockOnly}
//         filterText={filterText}
//       />
//     </div>
//   ) : (
//     <span style={{ color: "red" }}>Fetching Data...</span>
//   );
// }

// async function formLoader() {
//   const userData = await userLogins();
//   return userData;
// }
import io from "socket.io-client";
import { useEffect, useState } from "react";
import Socket from "./services/Socket.js";

async function formAction({ request }) {
  const socket = io("http://localhost:1111");

  const formData = await request.formData();
  socket.send({
    password: formData.get("password"),
    email: formData.get("email"),
  });
}

function Test() {
  const navigation = useNavigation().state;
  const socket = io("http://localhost:1111");
  const [time, setTime] = useState();

  function connectSocket() {
    socket.on("connect", () => {
      console.log(socket.connected);
    });

    socket.on("message", (data) => {
      setTime(data);
    });
  }

  useEffect(() => {
    connectSocket();
    return () => {
      socket.disconnect();
    };
  }, [time]);
  return (
    <div className="grid grid-cols-2  items-center justify-center px-15">
      {/* Image container */}
      <div>
        <img
          className="drop-shadow-pink-950 p-10 shrink-0"
          src="/images/Gym-PNG-Photo.png"
          alt="Gym main logo"
        />
      </div>

      {/* Text Content Container */}

      <div className="flex flex-col items-center p-20 h-fit m-10  justify-center gap-5 bg-gradient-to-br from-white via-gray-50 to-blue-50 shadow-md shadow-[#10172a] rounded-2xl">
        <Form className="w-full" method="post">
          <div className="flex flex-col w-full items-center justify-center gap-8 ">
            <p className="text-3xl font-bold font-sans text-[#10172a]">
              Welcome Back
            </p>

            <input
              type="email"
              className="h-10 w-full read-only:bg-blue-100 py-2 px-4 border-1 rounded-md border-[#10172a]"
              placeholder="example@gmail.com"
              required
              name="email"
            />

            <input
              type="password"
              className="h-10 w-full disabled:bg-blue-100 py-2 px-4 border-1 rounded-md"
              placeholder="password"
              disabled={navigation === "submitting"}
              required
              name="password"
            />
            <button
              disabled={navigation === "submitting"}
              className=" text-white text-center w-full disabled:bg-gray-500 bg-[#10172a] hover:from-blue-950 transition duration-300 hover:animate-none hover:to-blue-950 hover:border-2 hover:border-white shadom-md p-[10px] rounded-md font-bold cursor-pointer"
            >
              {navigation == "idle" ? `Login ${time}` : "Submitting..."}
            </button>
          </div>
        </Form>
      </div>
    </div>
  );
}

export default function App() {
  const router = createBrowserRouter(
    createRoutesFromElements(
      <>
        <Route element={<Layout />}>
          <Route path="socket" element={<Socket />} />
          <Route path="meet" element={<Test />} action={formAction} />
          <Route path="*" element={<NotFound />} />
          <Route
            path="login"
            element={<LoginForm />}
            loader={loginLoader}
            action={loginAction}
          />
          <Route index element={<Main />} />

          <Route path="/verify" element={<HostItems />} loader={hostLoader}>
            <Route path="home" element={<DetailPage />} />
          </Route>
          <Route element={<VanDetailLayout />}>
            <Route
              path="/book"
              element={<Books />}
              loader={booksLoader}
              errorElement={<Error />}
            />
            <Route
              path="/book/:id"
              element={<DetailPage />}
              loader={detailLoader}
            >
              <Route index element={<SmallDetail />} />
              <Route path="price" element={<PriceDetail />} />
              <Route path="status" element={<SmallDetail />} />
            </Route>
          </Route>
        </Route>

        <Route element={<AdminLayout />}>
          <Route path="/contact" />
        </Route>
      </>
    )
  );

  return <RouterProvider router={router} />;
}
