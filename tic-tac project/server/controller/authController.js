const file = require("fs");
const path = require("path");


const getCurrentUsers = (req, res) => {
  return file.readFile(
    path.join(__dirname, "..", "db", "users.txt"),
    { encoding: "utf8" },
    (err, data) => {
      const currentUsers = data
        .split("\n")
        .filter((users) => users !== "")
        .map((item) => JSON.parse(item));
      res.send(currentUsers);
    }
  );
};

const getDefaultFile = (req, res) => {
  // const {email, password} = req.body;
  // res.sendDate = false;
  // if((email.toLowerCase()) === user.email && password === user.password) {
  return res.render(path.resolve(__dirname, "..", "client", "index.html"));

  // const url = new URL('http://'+ req.url).searchParams.get('status');
  // url === 'success' && res.redirect('/apis/user')
};

const createUsers = (req, res) => {
  const { email, password } = req.body;
  console.log(req.body);

  const writeStream = file.writeFile(
    path.join(__dirname, "..", "db", "users.txt"),
    JSON.stringify(req.body) + "\n",
    { flag: "a" },
    (err) => {
      if (err) {
        res.send({
          err,
        });
      } else {
        res.send({
          status: "success",
        });
      }
    }
  );
};

const queryVans = (req, res) => {
  res.json([
    {
      id: "1",
      name: "Modest Explorer",
      price: 80,
      imageUrl: "/images/gym-logo.png",
      type: "lexury",
      hostId: 123,
      status: "paid",
    },
    {
      id: "2",
      name: "Firefox",
      price: 80,
      imageUrl: "/images/Gym-PNG-Photo.png",
      type: "lexury",
      hostId: 100,
      status: "pending",
    },
    {
      id: "3",
      name: "PayPal",
      price: 80,
      imageUrl: "/images/message-icon.png",
      type: "lexury",
      hostId: 123,
      status: "paid",
    },
    {
      id: "4",
      name: "Modest Explorer",
      price: 80,
      imageUrl: "/images/Yoga.png",
      type: "lexury",
      hostId: 100,
      status: "pending",
    },
    {
      id: "5",
      name: "Modest Explorer",
      price: 80,
      imageUrl:
        "https://assets.scrimba.com/advanced-react/react-router/reliable-red.png",
      type: "lexury",
      hostId: 123,
      status: "failed",
    },
    {
      id: "6",
      name: "Onyuma John",
      price: 80,
      imageUrl: "/images/Yoga.png",
      type: "lexury",
      hostId: 100,
      status: "paid",
    },
    {
      id: "7",
      name: "Okpe Paul",
      price: 80,
      imageUrl: "/images/Yoga.png",
      type: "lexury",
      hostId: 100,
      status: "failed",
    },
  ]);
};

module.exports = {
  createUsers,
  getCurrentUsers,
  getDefaultFile,
  queryVans,
};
