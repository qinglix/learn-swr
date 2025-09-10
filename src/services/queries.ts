import useSWR from "swr";
import {Post} from "@/types/post";
import useSWRInfinite from "swr/infinite";
import {User} from "@/types/user";
import {Cart} from "@/types/cart";
import {Product} from "@/types/product";
import {Todo} from "@/types/todo";
import {logger} from "@/utils/logger";

export function useUser() {
    return useSWR<User>("/users/1");
}

export function useCart() {
    const {data} = useUser();

    return useSWR<Cart>(data ? "/cart" : null);
}

export function useProducts() {
    return useSWR<Product[]>("/products", {use: [logger]});
}

export function usePosts() {
    const {data} = useUser()

    // return useSWR<Post[]>("/posts");
    return useSWR<Post[]>(data ? "/posts" : null);
}

export function usePostsWithPagination(pageIndex: number) {
    return useSWR<Post[]>(`/posts?_limit=3&_page=${pageIndex}`);
}

export function useTodos() {
    const getKey = (pageIndex: number, previousPageData: Todo[]) => {
        if (previousPageData && !previousPageData.length) return null;
        return `/todos?_page=${pageIndex + 1}&_limit=3`;
    };

    return useSWRInfinite<Todo[]>(getKey);
}