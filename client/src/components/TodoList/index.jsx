import {useActionTodo} from "../../hooks/useActionTodo";

export const TodoList = ({todoList, updateTodoList}) => {
    const actionTodo = useActionTodo;

    const deleteOnClick = (url, type, body, updateTodoList, e) => {
        actionTodo(url, type, body, updateTodoList, e);
    };

    const editOnClick = (url, type, body, updateTodoList, e) => {
        actionTodo(url, type, body, updateTodoList, e);
    };

    return (
        <div className="list">
            {!todoList.length && <>Loading...</>}
            {todoList.map((item) => (
                <div className="task" key={item._id}>
                    {item.title} &nbsp;
                    <span
                        className="red"
                        onClick={() =>
                            deleteOnClick(
                                "delete",
                                "delete",
                                {title: item.title},
                                updateTodoList
                            )
                        }>
                        Удалить
                    </span>{" "}
                    &nbsp;
                    <span
                        className="blue"
                        onClick={() =>
                            editOnClick(
                                "edit",
                                "put",
                                {title: item.title, newTitle: prompt()},
                                updateTodoList
                            )
                        }>
                        Редактировать
                    </span>
                </div>
            ))}
        </div>
    );
};
