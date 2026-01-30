const app = require("./app");
require("dotenv").config();
const connectToDb = require("./config/db");

connectToDb();

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log("Server is runing on 3000");
});
