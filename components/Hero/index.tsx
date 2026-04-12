import Image from 'next/image'

const Hero = () => {
    return (
        <section className="w-full h-[95vh] 2xl:h-[85vh] px-5 2xl:px-0">
            <div className='relative max-w-screen-2xl h-full mx-auto flex items-center'>
                <div className="absolute inset-0 -z-10">
                    <Image
                        src="/media/hero/hero.png"
                        alt="Hero Background"
                        fill
                        priority
                        className="object-cover rounded-b-lg"
                    />
                </div>

                {/* Left-side Content */}
                <div className="container mx-auto px-16">
                    <div className="max-w-2xl space-y-6">
                        <span className="font-cursive text-primary text-3xl">
                            New Season
                        </span>

                        <h1 className="text-5xl md:text-6xl 2xl:text-7xl uppercase font-medium text-dark leading-tight 2xl:tracking-wide">
                            Elegance <br /> redefined
                        </h1>

                        <p className="text-lg md:text-xl text-muted font-medium">
                            Discover timeless pieces designed <br /> to make you feel unforgettable.
                        </p>

                        <div className="flex gap-4 pt-4">
                            <button className="px-8 py-4 bg-primary uppercase cursor-pointer text-white font-semibold rounded-lg">
                                Shop the collection
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Hero