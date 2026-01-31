const users = require("../data/users");



const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "../data/users.json");

function readUsers() {
  const data = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(data);
}

function writeUsers(users) {
  fs.writeFileSync(filePath, JSON.stringify(users, null, 2));
}

exports.getUsers = (req, res) => {
  const users = readUsers();
  res.json(users);
};
exports.getUser = (req, res) => {
  const users = readUsers();
  const user = users.find(u => u.id === Number(req.params.id));

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  res.json(user);
};

exports.createUser = (req, res) => {
  const { name, email } = req.body || {};

  if (!name || !email) {
    return res.status(400).json({ message: "Name and email required" });
  }

  const users = readUsers();

  const newUser = {
    id: users.length ? users[users.length - 1].id + 1 : 1,
    name,
    email
  };

  users.push(newUser);
  writeUsers(users);

  res.status(201).json(newUser);
};


exports.updateUser = (req, res) => {
  const users = readUsers();
  const user = users.find(u => u.id === Number(req.params.id));
    const i = Number(req.params.id)
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  const { name, email } = req.body || {};
  console.log({name,email,req:req.body})
  if (name) user.name = name;
  if (email) user.email = email;
  const newUsers = users.filter(u => u.id !== i)
  newUsers.push(user)

  writeUsers(newUsers);

  res.json({
    message: "User updated",
    data: user
  });
};

exports.deleteUser = (req, res) => {
  const users = readUsers();
  const index = users.findIndex(u => u.id === Number(req.params.id));

  if (index === -1) {
    return res.status(404).json({ message: "User not found" });
  }

  users.splice(index, 1);
  writeUsers(users);

  res.json({ message: "User deleted" });
};
