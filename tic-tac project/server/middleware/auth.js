const file = require("fs");
const path = require("path");
module.exports = function auth(req, res, next) {
  file.readFile(
    path.join(__dirname, "..", "db", "users.txt"),
    { encoding: "utf8" },
    (err, user) => {
      const currentUsers = user
        .split("\n")
        .filter((users) => users !== "")
        .map((item) => JSON.parse(item));
      const checkUsers = currentUsers.includes(req.body);
      const user1 = [
        { email: "johnonyumaudu@gmail.com", password: "Onyuma@2019" },
      ];

      console.log(user1.includes(req.body));

      if (checkUsers) {
        res.status(402).end({
          status: 402,
          reason: "User already exist",
        });
      } else {
        next();
      }
    }
  );
};
