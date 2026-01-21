import React, { useState } from "react"

type formData={
    name:string,
    description: string
}

const AddTodo = ({saveTodo}: any)=>{
    const [formData, setFormData] = useState<formData>({
        name:"",
        description:"",
    });

    const handleChange = (e:React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>)=>{
        const {name, value} = e.target;
        setFormData(prev=>({
            ...prev,
            [name]:value,
        }));
    }

    const handleSubmit= async (e:React.FormEvent<HTMLFormElement>)=>{
        e.preventDefault();
        console.log(formData);
    }

    return <form onSubmit={handleSubmit}>
        <input type="text"
        name="name"
        placeholder="Name"
        value={formData.name}
        onChange={handleChange}
        />
        <textarea 
        name="description"
        placeholder="description"
        value={formData.description}
        onChange={handleChange}
        />

        <button type="submit" onClick={() => saveTodo(formData)}>Submit</button>
    </form>
};

export default AddTodo;
