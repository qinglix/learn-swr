'use client'

import {useEffect, useState} from "react";
import {Post} from "@/types/post";

export default function Page() {
    const [posts, setPosts] = useState<Post[]>([])

    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/posts')
            .then((res) => res.json())
            .then((data) => setPosts(data));
    }, []);

    if (!posts.length) {
        return <div>Loading...</div>
    }

    return (
        <div>
            <h2>Fetch Data from API Server</h2>
            <ul>
                {posts.map((post) => (
                    <li key={post.id}>{post.title}</li>
                ))}
            </ul>
        </div>
    )
}