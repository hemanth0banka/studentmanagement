const express = require("express");
const route = express.Router();
const control = require("../control/studentsControl.js");
route.get("/",control.getControl)
route.get("/:id",control.getIdControl)
route.post("/",control.postControl)
route.put("/:id",control.putControl)
route.delete("/:id",control.deleteControl)
module.exports = route;
