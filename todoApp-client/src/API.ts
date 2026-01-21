import axios, {Axios, AxiosResponse} from "axios"

const baseUrl: string = "http://localhost:4000"

export const getTodos = async (): Promise<AxiosResponse<ApiDataType> | undefined> => {
    try{
        const todos: AxiosResponse<ApiDataType> = await axios.get(
            baseUrl + "/todos"
        )
        return todos
    }catch(error: any){
        console.log(error.message);
    }
}

export const addTodo = async (formData: ITodo): Promise<AxiosResponse<ApiDataType> | undefined> =>{
    try{
        const todo: Omit<ITodo,"_id"> = {
            name: formData.name,
            description: formData.description,
            status: false,

        }
        const saveTodo: AxiosResponse<ApiDataType>= await axios.post(
            baseUrl + "/add-todo",
            todo
        )
        return saveTodo;
    }catch(error:any){
        console.log(error.message);
    }
}

export const updateTodo = async(todo:ITodo): Promise<AxiosResponse<ApiDataType> | undefined> => {
    try{
        const todoUpdate: Pick<ITodo,"status">={
            status: true,
        }
        const updateTodo:AxiosResponse<ApiDataType> = await axios.put(
            `${baseUrl}/edit-todo/${todo._id}`,
            todoUpdate
        )
        return updateTodo;

    }catch(error:any){
        console.log(error.message);
    }
}

export const deleteTodo= async (_id:string): Promise<AxiosResponse<ApiDataType> | undefined> => {
    try{
        const deletedTodo: AxiosResponse<ApiDataType> = await axios.delete(
            `${baseUrl}/delete-todo/${_id}`
        )
        return deletedTodo;

    }catch(error:any){
        console.log(error.message);
    }
}

