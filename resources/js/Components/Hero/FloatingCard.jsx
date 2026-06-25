import { motion } from 'framer-motion';

export default function FloatingCard({

    icon,

    title,

    value,

    className = '',

}) {

    return (

        <motion.div

            animate={{
                y: [0, -12, 0],
            }}

            transition={{

                duration:
                    3 + Math.random() * 2,

                delay:
                    Math.random() * 2,

                repeat: Infinity,

                ease: 'easeInOut',

            }}

            className={`
                absolute
                rounded-2xl
                border
                border-white/10
                bg-white/10
                p-5
                backdrop-blur-xl
                shadow-2xl
                ${className}
            `}
        >

            <div className="mb-3 text-3xl">
                {icon}
            </div>

            <div className="text-3xl font-bold">
                {value}
            </div>

            <div className="mt-1 text-sm text-gray-300">
                {title}
            </div>

        </motion.div>

    );

}