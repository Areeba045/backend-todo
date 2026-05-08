
const generateID = (todos) => {

    if(todos.length === 0){
        return 1;
    }

    const lastTodo = todos[todos.length - 1];

    return lastTodo.id + 1;
}


export default generateID;