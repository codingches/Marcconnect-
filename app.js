const express = require("express");
const app = express();

app.use(express.json());
app.use(express.static("public"));
app.use("/api/users", require("./routes/users"));

app.listen(3000, () => {
  console.log("we live!");
});
