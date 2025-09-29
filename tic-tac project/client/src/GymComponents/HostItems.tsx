import { Book, type BookProps } from "./Book";
import { Await, NavLink, Outlet, useLoaderData } from "react-router";
import { fetchHostVans } from "../services/apis";
import { requireAuth } from "../services/requireAuth";
import { Suspense } from "react";

// eslint-disable-next-line react-refresh/only-export-components
export async function loader({ request }) {
  await requireAuth(request);
  const userId = localStorage.getItem("userId");
  return { deferredVan: fetchHostVans(userId!) };
}
const HostItems = () => {
  const { deferredVan } = useLoaderData();

  function vansSuspenseFunc(items) {
    return (
      <>
        <div className="grid grid-cols-3 gap-6 mx-3">
          {items.vans.map((item: BookProps) => (
            <Book
              id={item.id}
              name={item.name}
              imageUrl={item.imageUrl}
              type={item.type}
              key={item.id}
              status={item.status}
              onPayment={() => null}
            />
          ))}

          <Outlet />
        </div>
      </>
    );
  }
  return (
    <>
      <NavLink to="home">Host</NavLink>
      <Suspense
        fallback={
          <div className="flex items-center justify-center h-dvh">
            <h1 className="text-white text-2xl font-bold animate-pulse">
              Loading....
            </h1>
          </div>
        }
      >
        <Await resolve={deferredVan}>{vansSuspenseFunc}</Await>
      </Suspense>
    </>
  );
};

export default HostItems;
