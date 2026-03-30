import express from "express";
const router = express.Router();
let teaData = [
  {
    id: 1,
    name: "Ginger Tea",
    price: "$0.2",
  },
  {
    id: 2,
    name: "Masala Tea",
    price: "$0.3",
  },
  {
    id: 3,
    name: "Ice Tea",
    price: "$0.4",
  },
  {
    id: 4,
    name: "Green Tea",
    price: "$0.5",
  },
];
let nextId = 5;
//GET /teas
router.get("/", (req, res) => {
  res.status(200).send(teaData);
});

//POST /teas
router.post("/", (req, res) => {
  const { name, price } = req.body;
  const newtea = { id: nextId++, name, price };
  teaData.push(newtea);
  res.send(teaData);
});

//GET /teas/:id
router.get("/:id", (req, res) => {
  let tea = teaData.find((tea) => tea.id == parseInt(req.params.id));

  if (!tea) {
    return res.status(404).send("Desired tea not found");
  }
  res.status(200).send(tea);
});

//PUT /teas/:id
router.put("/:id", (req, res) => {
  const tea = teaData.find((t) => t.id == parseInt(req.params.id));
  if (!tea) {
    return res.status(404).send("TEA Not Found");
  }
  const { name, price } = req.body;
  tea.name = name;
  tea.price = price;
  res.status(200).send(tea);
});

//DELETE /teas/:id
router.delete("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = teaData.findIndex((t) => t.id == id);
  console.log(index);

  if (index === -1) {
    return res.status(404).send("Tea not found");
  }

  teaData.splice(index, 1);
  return res.send("deleted");
});

export default router;
