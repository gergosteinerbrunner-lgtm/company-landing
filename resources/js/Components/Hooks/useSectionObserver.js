import { useEffect, useRef } from 'react';

import {
    useActiveSection,
} from '@/Contexts/ActiveSectionContext';

export default function useSectionObserver(
    sectionId
) {

    const ref = useRef();

    const {
        setActiveSection,
    } = useActiveSection();

    useEffect(() => {

        const observer =
            new IntersectionObserver(

                ([entry]) => {

                    if (
                        entry.isIntersecting
                    ) {

                        setActiveSection(
                            sectionId
                        );

                    }

                },

                {
                    threshold: 0.5,
                }

            );

        if (ref.current) {

            observer.observe(
                ref.current
            );

        }

        return () => observer.disconnect();

    }, []);

    return ref;

}