// {
//   id: "1",
//   imageUrl: "https://assets.scrimba.com/advanced-react/react-router/reliable-red.png",
//   name: "Modest Explorer",
//   price: 80,
//   type: "lexury"
// }

import { NavLink, Outlet, useLoaderData, useSearchParams } from "react-router";
import { Book, type BookProps } from "./Book";
import { fetchVans } from "../services/apis";
import { useState } from "react";

// eslint-disable-next-line react-refresh/only-export-components
export async function loader({ request }) {
  // await requireAuth(request);
  return await fetchVans();
}

const Books = () => {
  const [errorMessage] = useState<{
    status: string;
    statusText: string;
  }>();
  const [searchParas] = useSearchParams();
  const books: BookProps[] = useLoaderData();

  const filteredBooks = searchParas.get("type")
    ? books.filter(
        (item) => item.status == searchParas.get("type")?.replaceAll('"', "")
      )
    : books;

  const bookResult = filteredBooks.map((book) => (
    <NavLink
      className={({ isActive }) => (isActive ? "blur-sm" : undefined)}
      to={`/book/${book.id}`}
      state={{ search: searchParas.toString() }}
    >
      <Book
        id={book.id}
        imageUrl={book.imageUrl}
        name={book.name}
        type={book.type}
        key={book.id}
        status={book.status}
        onPayment={() => null}
      />
    </NavLink>
  ));

  function genSearchParaString(key: string, value: string | null): string {
    const searchPara = new URLSearchParams(searchParas);
    if (value === null) {
      searchPara.delete(key);
    } else {
      searchPara.set(key, value!);
    }
    return `?${searchPara.toString()}`;
  }

  if (errorMessage) {
    return (
      <div className="flex flex-col w-dvw h-dvh  justify-center items-center">
        <h1 className="text-white font-extrabold  text-8xl">
          {errorMessage.status}
        </h1>
        <h2 className="text-amber-200 font-extrabold text-4xl">
          {errorMessage.statusText}
        </h2>
      </div>
    );
  }
  return (
    <>
      <div className="flex flex-row items-center justify-center gap-2.5 m-3 p-3">
        {searchParas.get("type") ? (
          <NavLink
            to={genSearchParaString("type", null)}
            relative="path"
            className={`${searchParas.get("type") === null ? "text-white" : null} `}
          >
            All
          </NavLink>
        ) : null}
        <NavLink
          to={genSearchParaString("type", "paid")}
          className={`${searchParas.get("type") === "paid" ? "text-white" : null} `}
        >
          Paid
        </NavLink>
        <NavLink
          to={genSearchParaString("type", "failed")}
          className={`${searchParas.get("type") === "failed" ? "text-white" : null} `}
        >
          Failed
        </NavLink>
        <NavLink
          to={genSearchParaString("type", "pending")}
          end
          className={`${searchParas.get("type") === "pending" ? "text-white" : null} `}
        >
          Pending
        </NavLink>
      </div>
      <div className="flex items-center justify-center gap-4 flex-wrap">
        {filteredBooks.length ? bookResult : <h2>Empty List</h2>}
      </div>
      <Outlet />
    </>
  );
};

export default Books;
