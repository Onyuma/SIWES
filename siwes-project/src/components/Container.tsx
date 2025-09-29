import React, { type ReactNode } from "react";
interface Prop {
  children: ReactNode;
}
const Container = ({ children }: Prop) => {
  return (
    <>
      <div
        className="alert alert-warning alert-dismissible fade show"
        role="alert"
      >
        <strong>{children}</strong>
      </div>
    </>
  );
};

export default Container;
