import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

const items = [
    ['about', 'Rólunk'],
    ['services', 'Szolgáltatások'],
    ['portfolio', 'Munkáink'],
    ['team', 'Csapat'],
    ['contact', 'Kapcsolat'],
];

export default function MobileMenu() {

    const [open, setOpen] = useState(false);

    return (
        <>
            <button
                onClick={() => setOpen(true)}
                className="text-white md:hidden"
            >
                <Menu size={30} />
            </button>

            <AnimatePresence>

                {open && (

                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setOpen(false)}
                            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
                        />

                        <motion.div
                            initial={{ x: '100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '100%' }}
                            transition={{
                                duration: 0.3,
                            }}
                            className="
                                fixed
                                right-0
                                top-0
                                z-50
                                flex
                                h-screen
                                w-80
                                flex-col
                                bg-gray-950
                                p-8
                                shadow-2xl
                            "
                        >

                            <div className="mb-10 flex justify-end">

                                <button
                                    onClick={() => setOpen(false)}
                                    className="text-white"
                                >
                                    <X size={30} />
                                </button>

                            </div>

                            <nav className="flex flex-col gap-8">

                                {items.map(([id, label]) => (

                                    <a
                                        key={id}
                                        href={`#${id}`}
                                        onClick={() => setOpen(false)}
                                        className="
                                            text-2xl
                                            text-white
                                            transition
                                            hover:text-blue-500
                                        "
                                    >
                                        {label}
                                    </a>

                                ))}

                            </nav>

                        </motion.div>
                    </>

                )}

            </AnimatePresence>
        </>
    );
}