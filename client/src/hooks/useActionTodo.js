export const useActionTodo = async (url, type, body, updateTodoList, e) => {
    if (e) e.preventDefault();

    try {
        const res = await fetch(`http://localhost:3002/api/todos/${url}`, {
            method: `${type}`,
            headers: {
                Accept: "application/json",
                "Content-Type": "application/json",
            },
            body: JSON.stringify(body),
        });

        if (res.status !== 200) {
            const json = await res.json();
            alert(json.message);
            return;
        }
        updateTodoList();
    } catch (e) {
        console.log(e);
    }
};
