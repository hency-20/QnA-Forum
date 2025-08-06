import type { AdminDash } from "@/types";
import { getApi } from "./axios"

export const adminDashboard = async () => {
    console.log("inside");
    
    const response = await getApi<{data: AdminDash }>("/admin", {
        withCredentials: true
    })
console.log(response.data, "dfhgu");

    return response.data.data;
}