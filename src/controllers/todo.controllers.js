import generateID from '../utils/generatedid.js';
import todos from '../data/todos.js';


//GET ALL TODOS
export const getTodos = (req , res) => {
    try{
        res.status(200).json(todos);
    }catch(err){
        res.status(500).json({
            message : err.message
        });
    }
}

//GET SINGLE TODO
export const getTodoById = (req, res) => {
    try{
        const id = Number(req.params.id);

        const todo = todos.find(t => t.id === id);

        if(!todo){
            return res.status(404).json({
                message : "Todo not found"
            })
        }

        res.status(200).json({
            todo
        })
    }catch(err){
        res.status(500).json({
            message : err.message
        })
    }
}

// create todo 
export const createTodo = (req , res ) => {
    try{
        const { title } = req.body;

        // validation 
        if(!title){
            res.status(400).json({
                message : "Title is required"
            })
        }

        const newTodo = {
            id : generateID(todos),
            title ,
            completed : false,
            createdAt : new Date()
        }
        todos.push(newTodo);

        res.status(201).json({
            message : "Todo is created",
            todo : newTodo
        })
    }
    catch(err){
        res.status(500).json({
            message : err.message
        })
    }
}

export const updateTodo = (req , res) => {
    try {
        const id = Number(req.params.id);
        const { title , completed } = req.body ;
         
        const todo = todos.find(t => t.id === id);

        if(!todo){
            return res.status(404).json({
                message  : "Todo not found"
            })
        }

        if(title !== undefined){
            todo.title = title ;
        }
        if(completed !== undefined){
            todo.completed = completed;
        }

        res.status(200).json({
            message : "Todo Updated",
            todo,
        })
    } catch (error) {
        res.status(500).json({
            message : error.message
        })
    }
}


export const deleteTodo = (req , res) => {
    try {
        const id = Number(req.params.id);

        const todo = todos.findIndex(todo => todo.id === id);

        if(todo === -1){
            return res.status(404).json({
                message : "Todo not found"
            })
        }

        const deleteTodo = todos.splice(todo , 1);

        res.status(200).json({
            message : "Todo was Deleted",
            todo : deleteTodo[0]
        })
    }catch(err){
        res.status(500).json({
            message : err.message
        })
    }
}