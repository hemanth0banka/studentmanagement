const express = require("express");
const app = express();
const path = require("path")
const route = require("./routes/students.js")
const port = 1003;
console.log(`Server is Running .....`)
app.use(express.json())
app.use(express.static(path.join(__dirname,"./public")))
app.get("/",(req,res)=>{
  res.status(200).send(`<h> Welcome to Home Page !</h1><br/>
    <p>Student Management Api Site </p>`)
})
app.use("/students",route)
app.use((req,res)=>{
  res.status(404).send(`<h1>
    <p>Page Not Found ! </p>
    </h1>`)
})
app.listen(port,()=>{
  console.log(`listening at https://localhost:${port}/`)
})
