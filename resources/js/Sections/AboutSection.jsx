import AnimatedSection from '@/Components/UI/AnimatedSection';

export default function AboutSection() {
    return (
        <AnimatedSection>
            <section
                id="about"
                className="
                    bg-white
                    py-24
                "
            >
                <div
                    className="
                        mx-auto
                        max-w-5xl
                        px-6
                    "
                >
                    <h2
                        className="
                            mb-8
                            text-4xl
                            font-bold
                        "
                    >
                        Rólunk
                    </h2>

                    <p
                        className="
                            text-lg
                            leading-8
                            text-gray-600
                        "
                    >
                        Modern webes megoldásokat
                        készítünk vállalkozások
                        számára. Fókuszunk a
                        teljesítményen,
                        felhasználói élményen
                        és a skálázhatóságon van.
                    </p>
                </div>
            </section>
        </AnimatedSection>
    );
}