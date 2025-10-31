import { render } from "@opentui/react";
import { useKeyboardNavigation } from "./lib/useKeyboardNavigation";
import { useEffect, useState } from "react";
import { debug } from "./lib/debug";
import { randomUUIDv7 } from "bun";

interface Todo {
    id: string;
    data: string;
    cratedAt?: Date;
}

const _todos: Todo[] = [
    { id: "1", data: "Hello" },
    { id: "2", data: "World" },
];

function App() {
    const [todos, setTodos] = useState<Todo[] | []>([]);
    const { mode, setMode } = useKeyboardNavigation();
    const [inputValue, setInputValue] = useState("");

    const createTodo = () => {
        const id = randomUUIDv7();

        const todo = {
            id,
            data: inputValue,
            createdAt: new Date(),
        };

        return setTodos([...todos, todo]);
    };

    const handleSubmit = () => {
        createTodo();
        setInputValue("");
        setMode("normal");
    };

    return (
        <box alignItems="center" justifyContent="center" flexDirection="row" height="100%">
            <box border borderColor={"red"} borderStyle="single" flexGrow={1} height="100%" maxWidth="33%">
                <text>To do</text>
                {todos.map((todo) => (
                    <text key={todo.id}>{todo.data}</text>
                ))}

                {mode === "insert" && (
                    <input
                        focused={mode === "insert"}
                        style={{ backgroundColor: "orange" }}
                        onInput={(value) => setInputValue(value)}
                        value={inputValue}
                        onSubmit={handleSubmit}
                    />
                )}
            </box>
            <box border borderColor={"blue"} borderStyle="single" flexGrow={1} height="100%" maxWidth="33%">
                <text>In progress</text>
            </box>
            <box border borderColor={"green"} borderStyle="single" flexGrow={1} height="100%" maxWidth="33%">
                <text>Done</text>
            </box>
        </box>
    );
}

render(<App />);
