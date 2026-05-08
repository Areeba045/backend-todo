import express from "express";
import todoRoutes from "./routes/todo.routes.js";
import loggerMiddleware from "./middlewares/logger.middleware.js";

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(loggerMiddleware);


app.use('/api/todos' , todoRoutes);

app.get("/", (req, res) => {
  res.send("Backend Todo Api Runing ");
});


app.listen(PORT , () => {
    console.log(`server running on port ${PORT}`);
})