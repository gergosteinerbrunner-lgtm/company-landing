import { useState } from 'react';
import AnimatedSection from '@/Components/UI/AnimatedSection';

const projects = [
    {
        id: 1,
        title: 'Corporate Website',
        category: 'Web',
        image: 'https://picsum.photos/600/400?1',
    },
    {
        id: 2,
        title: 'Restaurant Landing',
        category: 'Web',
        image: 'https://picsum.photos/600/400?2',
    },
    {
        id: 3,
        title: 'Mobile App',
        category: 'Mobile',
        image: 'https://picsum.photos/600/400?3',
    },
    {
        id: 4,
        title: 'Brand Identity',
        category: 'Design',
        image: 'https://picsum.photos/600/400?4',
    },
    {
        id: 5,
        title: 'E-commerce',
        category: 'Web',
        image: 'https://picsum.photos/600/400?5',
    },
    {
        id: 6,
        title: 'Dashboard UI',
        category: 'Design',
        image: 'https://picsum.photos/600/400?6',
    },
];

const categories = [
    'Összes',
    'Web',
    'Mobile',
    'Design',
];

export default function PortfolioSection() {

    const [selected, setSelected] =
        useState('Összes');

    const filtered =
        selected === 'Összes'
            ? projects
            : projects.filter(
                project =>
                    project.category === selected
            );

    return (
        <AnimatedSection delay={0.2}>
            <section
                id="portfolio"
                className="bg-white py-24"
            >

                <div className="mx-auto max-w-7xl px-6">

                    <h2 className="mb-4 text-center text-4xl font-bold">
                        Munkáink
                    </h2>

                    <p className="mx-auto mb-12 max-w-2xl text-center text-gray-500">
                        Néhány projekt az elmúlt évekből.
                    </p>

                    <div className="mb-12 flex flex-wrap justify-center gap-4">

                        {categories.map(category => (

                            <button
                                key={category}
                                onClick={() =>
                                    setSelected(category)
                                }
                                className={
                                    `
                                    rounded-full
                                    px-5
                                    py-2
                                    transition
                                    ${
                                        selected === category
                                            ? 'bg-blue-600 text-white'
                                            : 'bg-gray-100 hover:bg-gray-200'
                                    }
                                    `
                                }
                            >
                                {category}
                            </button>

                        ))}

                    </div>

                    <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">

                        {filtered.map(project => (

                            <div
                                key={project.id}
                                className="
                                    group
                                    overflow-hidden
                                    rounded-2xl
                                    shadow-lg
                                "
                            >

                                <div className="relative">

                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        loading="lazy"
                                        className="
                                            h-72
                                            w-full
                                            object-cover
                                            transition
                                            duration-500
                                            group-hover:scale-110
                                        "
                                    />

                                    <div
                                        className="
                                            absolute
                                            inset-0
                                            flex
                                            items-center
                                            justify-center
                                            bg-black/70
                                            opacity-0
                                            transition
                                            group-hover:opacity-100
                                        "
                                    >

                                        <div className="text-center text-white">

                                            <h3 className="text-2xl font-bold">
                                                {project.title}
                                            </h3>

                                            <p className="mt-2">
                                                {project.category}
                                            </p>

                                        </div>

                                    </div>

                                </div>

                            </div>

                        ))}

                    </div>

                </div>

            </section>
        </AnimatedSection>

    );

}