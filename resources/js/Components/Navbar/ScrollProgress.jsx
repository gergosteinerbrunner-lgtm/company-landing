import { useEffect, useState } from 'react';

export default function ScrollProgress() {

    const [progress, setProgress] = useState(0);

    useEffect(() => {

        const handleScroll = () => {

            const scrollTop = window.scrollY;

            const height =
                document.documentElement.scrollHeight
                - window.innerHeight;

            setProgress(
                (scrollTop / height) * 100
            );
        };

        window.addEventListener(
            'scroll',
            handleScroll
        );

        handleScroll();

        return () =>
            window.removeEventListener(
                'scroll',
                handleScroll
            );

    }, []);

    return (

        <div
            className="
                fixed
                left-0
                top-0
                z-[999]
                h-1
                w-full
                bg-transparent
            "
        >

            <div
                className="
                    h-full
                    bg-blue-600
                    transition-[width]
                    duration-150
                "
                style={{
                    width: `${progress}%`,
                }}
            />

        </div>

    );

}