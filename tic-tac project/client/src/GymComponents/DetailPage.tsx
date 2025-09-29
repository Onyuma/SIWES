import { NavLink, Outlet, useLoaderData, useLocation } from "react-router";
import { Book } from "./Book";
import { fetchVanId } from "../services/apis";
import { requireAuth } from "../services/requireAuth";

export async function loader({ params, request }) {
  await requireAuth(request);
  return fetchVanId(params.id);
}
const DetailPage = () => {
  const item = useLoaderData().vans;

  const location = useLocation();
  const search = location.state?.search || "";

  return (
    <>
      <NavLink to={`../?${search}`} relative="path">
        Back to List
      </NavLink>
      <NavLink
        to="."
        className={({ isActive }) => (isActive ? "text-white" : undefined)}
        end
      >
        Name
      </NavLink>
      <NavLink
        to="status"
        className={({ isActive }) => (isActive ? "text-white" : undefined)}
        end
      >
        Status
      </NavLink>
      <NavLink
        to="price"
        className={({ isActive }) => (isActive ? "text-white" : undefined)}
        end
      >
        Price
      </NavLink>
      <div className="border-2 h-fit text-8xl text-amber-50 mt-7 p-5">
        {item ? (
          <div className="flex flex-row">
            <Book
              id={item.id}
              imageUrl={item.imageUrl}
              name={item.name}
              type={item.type}
              status={item.status}
              onPayment={() => null}
            />
            <Outlet context={item} />
          </div>
        ) : (
          <p>Loading....</p>
        )}
      </div>
      ;
    </>
  );
};

export default DetailPage;
