const Todo = require("../models/todoModels");

const postTodo = ("/", async(req,res) =>{
    const todo = await Todo.create({title:req.body.title,completed:false})
    console.log(req.body);
    res.json({message:"added succesfully" })
});

const getTodo =  async(req,res) =>{
    const users = await Todo.find();
    res.json(users)
};

const filterTodo =  async(req,res) =>{

    let users = []

   if (req.params.filter=="Completed") {
     users = await Todo.find({completed:true});
   }
   else if(req.params.filter=="NonCompleted"){
     users = await Todo.find({completed:false});
   }
   else{
     users = await Todo.find();
   
   }
    res.json(users)
};

const putTodo =  async(req,res) =>{
    const todo = await Todo.findByIdAndUpdate(req.params.id, req.body , {new:true}); 
    res.json({message:"updated succesfully" })

};

const comTodo =  async(req,res) =>{
    const todo = await Todo.findByIdAndUpdate(req.params.id, req.body, {new:true}); 
    res.json({message:"updated succesfully" })

};

const deleteTodo =  async(req,res) =>{
    await Todo.findByIdAndDelete(req.params.id);
    res.json({message:"deleted succesfully" })

}





module.exports = {getTodo ,postTodo ,putTodo ,deleteTodo ,comTodo ,filterTodo};