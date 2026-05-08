import fs from "fs/promises";
const File_path = "./src/data.todos.json";

export const readTodos = async () => {
  const data = await fs.readFile(File_path, "utf-8");
  return JSON.parse(data);
};

export const writeTodos = async(todos) => {
    await fs.writeFile(
        File_path ,
        JSON.stringify(todos)
    )
}