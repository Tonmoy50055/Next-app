import Image from "next/image"
import DressImg from "../../public/media/category/dress.png"

const Category = async () => {
    let categoriesData = [];
    try {
        const res = await fetch('https://clothing-app-backend-l2bf.onrender.com/api/category/get-all-categories', {
            next: { revalidate: 3600 }
        })

        if (!res.ok) {
            console.error(`Fetch failed with status: ${res.status}`);
        }

        const text = await res.text();

        const response = JSON.parse(text);
        categoriesData = response.replyMessage || [];

    } catch (error) {
        console.error("Failed to fetch categories:", error);
    }


    return (
        <section className="w-full my-8 px-4">
            <div className="max-w-screen-2xl mx-auto bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
                <div className="mb-8">
                    <span className="text-2xl font-medium">Discover </span> {"   "}
                    <span className="font-cursive text-2xl">Your Style</span>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-6">
                    {categoriesData?.map((category : any, index : number) => (
                        <div
                            key={index}
                            className="group cursor-pointer flex flex-col items-center"
                        >
                            <div className="relative w-full aspect-square mb-4 rounded-xl">
                                <Image
                                    src={DressImg}
                                    alt={category?.name}
                                    fill
                                    className="object-cover transition-all! ease-in-out! duration-300! group-hover:scale-105"
                                />
                            </div>

                            <p className="text-sm font-semibold text-muted group-hover:text-primary transition-colors! ease-in-out! duration-300!">
                                {category?.name}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Category