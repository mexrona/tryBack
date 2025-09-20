import {useState} from "react";
import {useActionTodo} from "../../hooks/useActionTodo";

export const AddTodoItem = ({updateTodoList}) => {
    const [title, setTitle] = useState("");

    const addTodo = useActionTodo;

    const onSubmit = (url, type, body, updateTodoList, e) => {
        addTodo(url, type, body, updateTodoList, e);
    };

    return (
        <form
            onSubmit={(e) =>
                onSubmit("add", "post", {title}, updateTodoList, e)
            }>
            <input
                type="text"
                placeholder="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
            />
            <br />
            <br />
            <button className="button" type="submit">
                Добавить
            </button>
        </form>
    );
};
