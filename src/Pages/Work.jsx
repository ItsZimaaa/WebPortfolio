import hero from "../assets/Hero.jpg"

export default function Work() {

    return (
        <section className="">
            <div className="side w-screen h-[300px] flex justify-between items-end py-8">
                <h1 className="text-(--text) text-5xl">Hi! <br /> I`m <span className="text-(--textSpan)">Mukhammadkodir</span></h1>
                
                <p className="text-(--p) text-[18px] w-[300px]">
                    Design is not just what it looks like, but how it makes people feel
                </p>
            </div>
            <div>
                <img src={hero} className="w-screen h-[800px] object-cover" />
            </div>
        </section>
    )
}
