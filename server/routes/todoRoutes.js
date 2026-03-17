const express = require("express");
const { getTodo, postTodo, putTodo, deleteTodo, comTodo ,filterTodo} = require("../controller/todoController");


const router = express.Router();


router.get("/",getTodo )
router.get("/:filter",filterTodo )
router.post("/",postTodo)
router.put("/:id",putTodo)
router.delete("/:id",deleteTodo)
router.put("/:id",comTodo)



module.exports = router;