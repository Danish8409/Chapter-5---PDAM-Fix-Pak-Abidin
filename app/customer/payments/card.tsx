import { Bill } from "@/types/bill"

type Props = {
    bill?: Bill | undefined
}

const CardPayment = ({ bill }: Props) => {

    const changeKalender = (bulan: number | undefined) => {
        switch (bulan) {
            case 1: return "Januari"
            case 2: return "Februari"
            case 3: return "Maret"
            case 4: return "April"
            case 5: return "Mei"
            case 6: return "Juni"
            case 7: return "Juli"
            case 8: return "Agustus"
            case 9: return "September"
            case 10: return "Oktober"
            case 11: return "November"
            case 12: return "Desember"
            default: return "salah bulan"
        }
    }

    return (
        <>
            <div className="my-2 border border-gray-700 rounded-xl bg-gray-900 shadow-lg text-gray-200">

                {/* STATUS */}
                <div
                    className={
                        (bill?.paid
                            ? "bg-emerald-600"
                            : "bg-amber-500") +
                        " w-full rounded-t-xl p-3 text-center font-semibold"
                    }
                >
                    <p>
                        Status:
                        {" "}
                        {bill?.paid
                            ? "Lunas"
                            : bill?.payments == null
                                ? "Belum Bayar"
                                : bill?.payments.verified
                                    ? "Sudah Konfirmasi"
                                    : "Belum Konfirmasi"}
                    </p>
                </div>

                {/* CONTENT */}
                <div className="p-4 text-center">
                    <h1 className="text-2xl font-bold mb-4 text-white">
                        Tagihan: {changeKalender(bill?.month)} {bill?.year}
                    </h1>

                    <div className="text-xl bg-gray-800 p-3 rounded-lg mb-3">
                        Jumlah Tagihan: 
                        <span className="text-emerald-400 font-semibold">
                            {" "}Rp. {bill?.amount}
                        </span>
                    </div>

                    <p className="text-gray-400">
                        Jumlah Meteran: {bill?.measurement_number}
                    </p>
                    <p className="text-gray-400">
                        Penggunaan: {bill?.usage_value}
                    </p>
                </div>
                            
            </div>
        </>
    )
}

export default CardPayment