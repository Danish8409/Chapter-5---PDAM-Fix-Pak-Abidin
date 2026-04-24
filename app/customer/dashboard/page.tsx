import GetMeApi from "@/services/getMeCustomer"
import { redirect } from "next/navigation"

const DashboardPage = async () => {
    let nama = '';
    let role = '';
    const response = await GetMeApi();
    console.log(response);
    if (!response.status) {
        // redirect('/customer/login');
    } else {
        nama = response.data?.name || '';
        role = response.data?.user?.role || '';
    }
    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold mb-4">Customer Dashboard</h1>
            <p>Welcome to the customer Dashboard</p>
            <div className="border border-gray-500 rounded-md p-2">
                <div>Nama anda</div>
                <div>{nama}</div>
                <div>Role anda</div>
                <div>{role}</div>
            </div>

        </div>
    )
}
export default DashboardPage