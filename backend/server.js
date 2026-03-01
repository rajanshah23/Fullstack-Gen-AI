require("dotenv").config();
const app = require("./src/app");
const connectDB = require("./src/config/connection");

function startServer() {
  connectDB();
  app.listen(process.env.PORT, () => {
    console.log(`server is running on http://localhost:${process.env.PORT}`);
  });
}
startServer();
