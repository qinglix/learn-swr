'use client'

import {usePostsWithPagination} from "@/services/queries";

export function Posts({pageIndex}: { pageIndex: number }) {
    const {data, error, isLoading} = usePostsWithPagination(pageIndex);

    if (isLoading) return <p>Loading...</p>;
    if (error) return <p>Error...</p>;

    return (
        <ul>
            {data?.map((post) => (
                <li key={post.id}>
                    <p>Title: {post.title}</p>
                </li>
            ))}
        </ul>
    )
}