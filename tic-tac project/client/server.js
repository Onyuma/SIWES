import { createServer, Model, Response } from "miragejs";

createServer({
  models: {
    vans: Model,
    users: Model,
  },
  seeds(server) {
    server.create("van", {
      id: "1",
      name: "Modest Explorer",
      price: 80,
      imageUrl: "/images/gym-logo.png",
      type: "lexury",
      hostId: 123,
      status: "paid",
    });

    server.create("van", {
      id: "2",
      name: "Firefox",
      price: 80,
      imageUrl: "/images/Gym-PNG-Photo.png",
      type: "lexury",
      hostId: 100,
      status: "pending",
    });

    server.create("van", {
      id: "3",
      name: "PayPal",
      price: 80,
      imageUrl: "/images/message-icon.png",
      type: "lexury",
      hostId: 123,
      status: "paid",
    });

    server.create("van", {
      id: "4",
      name: "Modest Explorer",
      price: 80,
      imageUrl: "/images/Yoga.png",
      type: "lexury",
      hostId: 100,
      status: "pending",
    });

    server.create("van", {
      id: "5",
      name: "Modest Explorer",
      price: 80,
      imageUrl:
        "https://assets.scrimba.com/advanced-react/react-router/reliable-red.png",
      type: "lexury",
      hostId: 123,
      status: "failed",
    });

    server.create("van", {
      id: "6",
      name: "Onyuma John",
      price: 80,
      imageUrl: "/images/Yoga.png",
      type: "lexury",
      hostId: 100,
      status: "paid",
    });

    server.create("van", {
      id: "7",
      name: "Okpe Paul",
      price: 80,
      imageUrl: "/images/Yoga.png",
      type: "lexury",
      hostId: 100,
      status: "failed",
    });

    server.create("user", {
      id: "123",
      email: "johnonyumaudu@gmail.com",
      password: "Onyuma@2019",
      name: "Onyuma John",
    });

    server.create("user", {
      id: "100",
      email: "agadahosanna@gmail.com",
      password: "hosanna",
      name: "Agada Hosanna",
    });
  },

  routes() {
    this.namespace = "api";
    this.passthrough("localhost:3000/***");
    this.shutdown();
    this.get("/vans", (schema) => {
      return schema.vans.all();
      // return new Response(400, { eror: "Onyuma John" }, "Error fetching data");
    });

    this.get("/vans/:id", (schema, request) => {
      const reqID = request.params.id;

      return schema.vans.find(reqID);
    });

    this.post("/host/vans", (schema, request) => {
      const id = JSON.parse(request.requestBody);

      return schema.where("vans", { hostId: Number(id) });
    });

    this.post("/login", (schema, request) => {
      const { email, password } = JSON.parse(request.requestBody);
      const foundUser = schema.findBy("users", { email, password });

      if (!foundUser) {
        return new Response(401, {}, { message: "No user found" });
      }
      foundUser.password = undefined;
      return new Response(200, { user: foundUser, token: "User" });
      // return {
      //   user: foundUser,
      //   token: "User Token",
      // };
    });
  },
});
