import React, { Usable } from "react";
export default function DynamicPage({
  params,
}: {
  params: Usable<{ slug: string }>;
}) {
  const slug = React.use(params).slug;
  console.log("Test");
  return (
    <main className="flex flex-col justify-center items-center h-lvh text-amber-200">
      <h1>Dynamic Page...</h1>
      <h2>{slug}</h2>
    </main>
  );
}
