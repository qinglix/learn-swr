'use client'

import {useTodos} from "@/services/queries";

export default function Page() {
    const {data, setSize, size} = useTodos();

    if (!data) return <p>Loading...</p>;

    return (
        <div>
            {data.map((todos) => {
                return todos.map((todo) => <div key={todo.id}>{todo.title}</div>);
            })}
            <button onClick={() => setSize(size + 1)}>Load more</button>
        </div>
    )
}