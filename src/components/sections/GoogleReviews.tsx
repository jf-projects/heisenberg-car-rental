
export default function GoogleReviews() {
    return (
        <section
            id="reviews"
            className="relative overflow-hidden bg-[#080A09] py-20 md:py-28"
        >
            <div className="w-full max-w-[1600px] mx-auto px-6 md:px-10 lg:px-16 xl:px-20 2xl:px-24">

                {/* Section Heading */}
                <div className="mx-auto mb-12 max-w-3xl text-center">
                    <span className="text-sm font-bold uppercase tracking-[0.25em] text-[#E11D48]">
                        Client Feedback
                    </span>

                    <h2 className="mt-4 text-3xl font-black tracking-tight text-white sm:text-4xl lg:text-5xl">
                        Trusted by Our{" "}
                        <span className="text-[#E11D48]">
                            Happy Clients
                        </span>
                    </h2>

                    <p className="mt-5 text-base leading-relaxed text-white/60 md:text-lg">
                        See what our customers say about their experience
                        with HEISENBERG CAR RENTALS.
                    </p>
                </div>

                {/* Isolated Google Reviews */}
                <div className="w-full overflow-hidden">
                    <iframe
                        src="/google-reviews.html"
                        title="HEISENBERG CAR RENTALS Google Reviews"
                        className="w-full border-0"
                        style={{ height: "650px" }}
                        loading="lazy"
                    />
                </div>

            </div>
        </section>
    );
}
