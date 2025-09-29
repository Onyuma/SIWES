interface UserProp {
  otherID: string;
  userID: string;
}
const ConnectedUser = ({ otherID, userID }: UserProp) => {
  return (
    <div>
      {
        <div
          style={{
            padding: "3px",
            backgroundColor: "green",
            color: "white",
            justifyContent: "center",
            alignItems: "center",
            flexDirection: "column",
          }}
        >
          <p>
            {" "}
            {"Connected User :"} {otherID}
          </p>
        </div>
      }
      <div
        style={{
          padding: "1px",
          backgroundColor: "gray",
          color: "white",
          justifyContent: "center",
          alignItems: "center",
          flexDirection: "column",
        }}
      >
        <p>
          {"Your ID: "} {userID}
        </p>
      </div>
    </div>
  );
};

export default ConnectedUser;
