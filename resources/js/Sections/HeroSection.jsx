import { motion } from 'framer-motion';

import FloatingCard from '@/Components/Hero/FloatingCard';

export default function HeroSection() {
    return (
        <section
            id="hero"
            className="
                relative
                flex
                min-h-screen
                items-center
                justify-center
                overflow-hidden
                bg-gray-950
                px-6
                text-white
            "
        >
            {/* Háttér effektek */}

            <div
                className="
                    absolute
                    left-20
                    top-24
                    h-72
                    w-72
                    rounded-full
                    bg-blue-500/20
                    blur-3xl
                "
            />

            <div
                className="
                    absolute
                    bottom-10
                    right-10
                    h-72
                    w-72
                    rounded-full
                    bg-purple-500/20
                    blur-3xl
                "
            />

            {/* Tartalom */}

            <div className="relative z-10 mx-auto max-w-5xl text-center">

                <motion.h1
                    initial={{
                        opacity: 0,
                        y: 60,
                    }}
                    animate={{
                        opacity: 1,
                        y: 0,
                    }}
                    transition={{
                        duration: 0.8,
                    }}
                    className="
                        text-5xl
                        font-bold
                        leading-tight
                        md:text-7xl
                    "
                >
                    Modern Web
                    <span className="text-blue-500">
                        {' '}Solutions
                    </span>
                </motion.h1>

                <motion.p
                    initial={{
                        opacity: 0,
                        y: 60,
                    }}
                    animate={{
                        opacity: 1,
                        y: 0,
                    }}
                    transition={{
                        delay: 0.25,
                        duration: 0.8,
                    }}
                    className="
                        mx-auto
                        mt-8
                        max-w-3xl
                        text-lg
                        leading-8
                        text-gray-400
                        md:text-2xl
                    "
                >
                    Modern, gyors és skálázható webes
                    alkalmazásokat készítünk Laravel,
                    React és a legújabb technológiák
                    segítségével.
                </motion.p>

                <motion.div
                    initial={{
                        opacity: 0,
                        y: 60,
                    }}
                    animate={{
                        opacity: 1,
                        y: 0,
                    }}
                    transition={{
                        delay: 0.45,
                        duration: 0.8,
                    }}
                >
                    <a
                        href="#services"
                        className="
                            mt-10
                            inline-flex
                            rounded-xl
                            bg-blue-600
                            px-8
                            py-4
                            text-lg
                            font-semibold
                            transition-all
                            duration-300
                            hover:-translate-y-1
                            hover:scale-105
                            hover:bg-blue-700
                        "
                    >
                        Szolgáltatásaink
                    </a>
                </motion.div>

            </div>
            {/* Bal felső */}

            <FloatingCard

                icon="⚡"

                value="99"

                title="Performance"

                className="
                    hidden
                    xl:block

                    left-20
                    top-48
                "

            />

            {/* Bal alsó */}

            <FloatingCard

                icon="🔒"

                value="100%"

                title="Security"

                className="
                    hidden
                    xl:block

                    left-36
                    bottom-28
                "

            />

            {/* Jobb felső */}

            <FloatingCard

                icon="🚀"

                value="120+"

                title="Projects"

                className="
                    hidden
                    xl:block

                    right-24
                    top-40
                "

            />

            {/* Jobb alsó */}

            <FloatingCard

                icon="⭐"

                value="5.0"

                title="Customer Rating"

                className="
                    hidden
                    xl:block

                    right-40
                    bottom-24
                "

            />
        </section>
    );
}