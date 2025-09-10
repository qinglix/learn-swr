import {useProducts} from "@/services/queries";
import useSWRMutation from "swr/mutation";
import {createProduct} from "@/services/api";

export function useCreateProduct() {
    const {mutate} = useProducts();

    return useSWRMutation("/products", createProduct, {
        onError(err: Error) {
            console.error("useCreateProduct error: ", err);
        },
        onSuccess: () => {
            mutate();
        },
    });
}