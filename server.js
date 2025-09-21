import app from "./app.js";
import "./config/database.js";

const PORT = process.env.PORT;
console.log(PORT, process.env.MONGO_URI_LOCAL)
app.listen(PORT, () => {
  console.log(`Server is running port no ${PORT}`);
});
