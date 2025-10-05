const handle = require('../util/errors.js')
const connection = require("../util/db.js")
const getControl = (req,res)=>{
  let query = `select * from students;`
  connection.execute(query,(e,r)=>{
    if(e)
    {
      console.log(e)
      connection.end()
      return
    }
    res.status(200).send(r)
  })
}
const getIdControl = (req,res)=>{
  let {id} = req.params
  let query = `select * from students where id = ?;`
  connection.execute(query,[id],(e,r)=>{
    if(e)
    {
      console.log(e)
      connection.end()
      return
    }
    if(r.effectedRows == 0)
    {
      res.status(404).send("user not found")
    }
    res.status(200).send(r)
  })
}
const postControl = (req,res)=>{
  let {name,email,age} = req.body;
  let query = `insert into students(name,email,age) values(?,?,?);`
  connection.execute(query,[name,email,age],(e,r)=>{
    if(e)
    {
      console.log(e)
      connection.end()
      return
    }
    res.status(201).send("user Registered")
  })
}
const putControl = (req,res)=>{
  let {name} = req.body
  let {id} = req.params
  let query = `update students set name = ? where id = ?;`
  connection.execute(query,[name,id],(e,r)=>{
    if(e)
    {
      console.log(e)
      connection.end()
      return
    }
    if(r.effectedRows == 0)
    {
      res.status(404).send("user not found")
    }
    res.status(200).send("user Updated")
  })
}
const deleteControl = (req,res)=>{
  let {id} = req.params
  let query = `delete from students where id = ?;`
  connection.execute(query,[id],(e,r)=>{
    if(e)
    {
      console.log(e)
      connection.end()
      return
    }
    if(r.effectedRows == 0)
    {
      res.status(404).send("user not found")
    }
    res.status(200).send("user Removed")
  })
}
module.exports = {getControl,getIdControl,postControl,putControl,deleteControl}
