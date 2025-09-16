import express from "express";
const port = 3000;
const app = express();

app.use(express.json());

let users = [
  { id: 1, name: "Zoli", age: 19 },
  { id: 2, name: "Tamás", age: 44 },
  { id: 3, name: "Ricsi", age: 22 },
  { id: 3, name: "Zsombor", age: 11 },
];
//GET
app.get("/users", (req, res) => {
  res.status(200).json(users);
});

app.get("/users/:id", (req, res) => {
  const id = req.params.id;
  const user = users.find((u) => u.id == id);
  if (!user) {
    return res.status(404).json({ message: "User not found!" });
  }
  res.status(200).json(user);
});

//POST
app.post("/users", (req, res) => {
  //const name = req.body.name;
  //const age = req.body.age;
  const { name, age } = req.body;

  if (!name || !age) {
    return res.status(400).json({ message: "Invalid credentials" });
  }
  const id = users[users.length - 1]?.id + 1 || 1;
  const user = { id, name, age };
  users.push(user);
  res.status(201).json(user);
});

//PUT
app.put("/users/:id", (req, res) => {
  const id = req.params.id;
  let user = users.find((u) => u.id == id);
  if (!user) {
    return res.status(404).json({ message: "User not found!" });
  }

  const { name, age } = req.body;

  if (!name || !age) {
    return res.status(400).json({ message: "Invalid credentials" });
  }
  const index = users.indexOf(user);
  user = { ...user, name, age };
  users[index] = user;
  res.status(200).json(user);
});

//DELETE
app.delete("/users/:id", (req, res) => {
  const id = req.params.id;
  users = users.filter(u => u.id != id)
res.status(200).json({message: "Deleted successful"})
});

app.listen(port, () => {
  console.log(`server runs on ${port} port`);
});
