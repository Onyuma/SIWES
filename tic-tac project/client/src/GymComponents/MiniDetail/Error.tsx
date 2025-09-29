import { useRouteError } from "react-router";

const Error = () => {
  const error: { status: string; statusText: string } = useRouteError();

  return (
    <div className="flex flex-col w-dvw h-dvh  justify-center items-center">
      <h1 className="text-white font-extrabold  text-8xl">{error.status}</h1>
      <h2 className="text-amber-200 font-extrabold text-4xl">
        {error.statusText}
      </h2>
    </div>
  );
};

export default Error;
