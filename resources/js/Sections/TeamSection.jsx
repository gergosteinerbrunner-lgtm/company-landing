import AnimatedSection from '@/Components/UI/AnimatedSection';

const team = [
    {
        name: 'John Smith',
        role: 'Senior Full Stack Developer',
        description:
            'Laravel, React, Node.js és cloud alapú rendszerek fejlesztése.',
        avatar: '👨🏻‍💻',
    },
    {
        name: 'Emma Wilson',
        role: 'UI / UX Designer',
        description:
            'Modern felhasználói felületek és felhasználói élmény tervezése.',
        avatar: '👩🏻‍🎨',
    },
    {
        name: 'Michael Brown',
        role: 'Frontend Developer',
        description:
            'React, Tailwind CSS, animációk és reszponzív felületek készítése.',
        avatar: '👨🏽‍💼',
    },
];

export default function TeamSection() {

    return (

        <AnimatedSection
            id="team"
            className="bg-gray-50 py-24"
        >

            <div className="mx-auto max-w-7xl px-6">

                <h2 className="mb-4 text-center text-4xl font-bold">
                    Csapatunk
                </h2>

                <p className="mx-auto mb-16 max-w-2xl text-center text-gray-500">
                    Egy tapasztalt csapat, akik modern technológiákkal
                    építenek gyors és megbízható digitális megoldásokat.
                </p>

                <div className="grid gap-10 md:grid-cols-3">

                    {team.map((member) => (

                        <div
                            key={member.name}
                            className="
                                group
                                rounded-3xl
                                bg-white
                                p-8
                                text-center
                                shadow
                                transition-all
                                duration-300
                                hover:-translate-y-2
                                hover:shadow-2xl
                            "
                        >

                            <div
                                className="
                                    mx-auto
                                    mb-6
                                    flex
                                    h-36
                                    w-36
                                    items-center
                                    justify-center
                                    rounded-full
                                    bg-gradient-to-br
                                    from-blue-500
                                    to-indigo-600
                                    text-6xl
                                    shadow-lg
                                    transition-transform
                                    duration-300
                                    group-hover:scale-105
                                "
                            >
                                {member.avatar}
                            </div>

                            <h3 className="text-2xl font-semibold">
                                {member.name}
                            </h3>

                            <p className="mt-2 font-medium text-blue-600">
                                {member.role}
                            </p>

                            <p className="mt-4 leading-7 text-gray-600">
                                {member.description}
                            </p>

                        </div>

                    ))}

                </div>

            </div>

        </AnimatedSection>

    );

}