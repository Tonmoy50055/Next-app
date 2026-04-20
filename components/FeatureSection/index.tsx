import { LiaShippingFastSolid } from "react-icons/lia"
import { RiLoopLeftLine } from "react-icons/ri"
import { IoCardOutline } from "react-icons/io5"
import { BiSupport } from "react-icons/bi"

const featureList = [
    {
        id: 1,
        icon: LiaShippingFastSolid,
        title: "Fastest Shipping",
        subTitle: "All over country"
    },
    {
        id: 2,
        icon: RiLoopLeftLine,
        title: "Easy Returns",
        subTitle: "7-day return policy"
    },
    {
        id: 3,
        icon: IoCardOutline,
        title: "Secure Payment",
        subTitle: "100% secure checkout"
    },
    {
        id: 4,
        icon: BiSupport,
        title: "customer Support",
        subTitle: "24/7 support"
    },
]

const FeatureSection = () => {
    return (
        <section className="w-full mb-8 px-4">
            <div className="max-w-screen-2xl mx-auto bg-[#FBEEEF] rounded-2xl p-8 shadow-sm">
                <div className="grid grid-cols-4 place-items-center">
                    {
                        featureList?.map((f: any) => {
                            const Icon = f.icon;
                            return (
                                <div key={f.id} className="flex items-center gap-4">
                                    <div className="text-primary text-2xl">
                                        <Icon />
                                    </div>
                                    <div>
                                        <p className="font-semibold text-gray-900">
                                            {f.title}
                                        </p>
                                        <p className="text-gray-500 text-sm">
                                            {f.subTitle}
                                        </p>
                                    </div>
                                </div>
                            )
                        })
                    }
                </div>
            </div>
        </section>
    )
}

export default FeatureSection