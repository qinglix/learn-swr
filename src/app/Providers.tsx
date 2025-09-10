'use client'

import {ReactNode} from "react";
import {SWRConfig} from 'swr'
import fetcher from "@/services/fetcher";

export default function Providers({children}: { children: ReactNode }) {
    return (
        <SWRConfig
            value={{
                fetcher,
                // refreshInterval: 3000, // 接收最新数据
                // revalidateIfStale: false, // default is true
                // revalidateOnFocus: false, // default is true
                // revalidateOnReconnect: false, // default is true
            }}
        >
            {children}
        </SWRConfig>
    )
}