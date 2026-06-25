import { motion } from 'framer-motion';

export default function AnimatedSection({

    id,

    className = '',

    children,

    delay = 0,

    y = 60,

}) {

    return (

        <motion.section

            id={id}

            className={className}

            initial={{
                opacity: 0,
                y,
            }}

            whileInView={{
                opacity: 1,
                y: 0,
            }}

            viewport={{
                once: true,
                amount: 0.2,
            }}

            transition={{
                duration: 0.7,
                delay,
            }}

        >

            {children}

        </motion.section>

    );

}