import { useEffect, useState } from 'react';

import DesktopMenu from './DesktopMenu';
import MobileMenu from './MobileMenu';
import ScrollProgress from './ScrollProgress';

export default function Navbar() {

    const [scrolled, setScrolled] =
        useState(false);

    useEffect(() => {

        const handleScroll = () => {

            setScrolled(
                window.scrollY > 30
            );

        };

        window.addEventListener(
            'scroll',
            handleScroll
        );

        return () =>
            window.removeEventListener(
                'scroll',
                handleScroll
            );

    }, []);

    return (
        <>

            <ScrollProgress />

            <header
                className={`
                    fixed
                    top-0
                    z-50
                    w-full
                    transition-all
                    duration-300

                    ${
                        scrolled
                            ? 'bg-gray-950/95 py-3 shadow-2xl backdrop-blur'
                            : 'bg-transparent py-6'
                    }
                `}
            >

                <div
                    className="
                        mx-auto
                        flex
                        max-w-7xl
                        items-center
                        justify-between
                        px-6
                    "
                >

                    <div
                        className="
                            text-2xl
                            font-bold
                            text-white
                        "
                    >
                        Company
                    </div>

                    <DesktopMenu />

                    <MobileMenu />

                </div>

            </header>

        </>
    );

}