'use client'

import {usePosts, useProducts, useUser} from "@/services/queries";
import React, {useState} from "react";
import {axiosInstance} from "@/services/fetcher";
import {useCreateProduct} from "@/services/mutations";
import {PostsWrapper} from "@/components/PostsWrapper";

export default function Page() {
    const [inputValue, setInputValue] = useState('')

    const userQuery = useUser();
    const postsQuery = usePosts()

    const {data, mutate, isValidating} = useProducts();
    const {trigger, isMutating} = useCreateProduct();

    const handleUpdateInputValue = (e: React.ChangeEvent<HTMLInputElement>) => {
        setInputValue(e.target.value)
    }

    const handleCreateProduct = async () => {
        // await axiosInstance.post('/products', {
        //     title: inputValue,
        // })
        //
        // setInputValue('')
        // await postsQuery.mutate()

        await trigger(
            {title: inputValue},
            {
                optimisticData: data && [...data, {title: inputValue}],
                rollbackOnError: true,
            }
        );
    }

    return (
        <div>
            <h2>SWR</h2>
            <div>username:{" "} {userQuery.isLoading ? 'Loading...' : userQuery.data?.username}</div>
            {
                postsQuery.data ? (
                    <ul>
                        {postsQuery.data?.map((post) => (
                            <li key={post.id}>{post.title}</li>
                        ))}
                    </ul>
                ) : postsQuery.isLoading ?
                    <div>Loading Posts...</div> :
                    <div>No user found</div>
            }

            {/*<ul>*/}
            {/*    {postsQuery.data?.map((post) => (*/}
            {/*        <li key={post.id}>{post.title}</li>*/}
            {/*    ))}*/}
            {/*</ul>*/}

            <div>
                <input type="text" placeholder='Product title' value={inputValue} onChange={handleUpdateInputValue}/>
                <button onClick={handleCreateProduct} disabled={isMutating || isValidating}>
                    {isMutating || isValidating ? "Creating..." : "Create Product"}
                </button>
            </div>

            <PostsWrapper/>
        </div>
    )
}