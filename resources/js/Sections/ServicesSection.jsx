import {
    Code2,
    Smartphone,
    Globe,
    Shield,
    Search,
    Rocket,
} from 'lucide-react';

import AnimatedSection from '@/Components/UI/AnimatedSection';

const services = [
    {
        icon: Globe,
        title: 'Weboldalak',
        description:
            'Modern és gyors céges weboldalak készítése.',
    },
    {
        icon: Smartphone,
        title: 'Mobilbarát design',
        description:
            'Minden eszközön tökéletes megjelenés.',
    },
    {
        icon: Code2,
        title: 'Egyedi fejlesztés',
        description:
            'Laravel, React és modern technológiák.',
    },
    {
        icon: Rocket,
        title: 'Optimalizálás',
        description:
            'Gyors betöltés és kiváló teljesítmény.',
    },
    {
        icon: Shield,
        title: 'Biztonság',
        description:
            'Megbízható és biztonságos rendszerek.',
    },
    {
        icon: Search,
        title: 'SEO',
        description:
            'Google optimalizált weboldalak.',
    },
];

export default function ServicesSection() {
    return (
        <AnimatedSection delay={0.1}>
            <section
                id="services"
                className="bg-gray-50 py-24"
            >
                <div className="mx-auto max-w-7xl px-6">

                    <h2 className="mb-4 text-center text-4xl font-bold">
                        Szolgáltatásaink
                    </h2>

                    <p className="mx-auto mb-16 max-w-2xl text-center text-gray-500">
                        Modern technológiákkal fejlesztünk
                        gyors, biztonságos és skálázható
                        digitális megoldásokat.
                    </p>

                    <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">

                        {services.map((service) => {

                            const Icon = service.icon;

                            return (

                                <div
                                    key={service.title}
                                    className="
                                        group
                                        rounded-2xl
                                        bg-white
                                        p-8
                                        shadow-sm
                                        transition-all
                                        duration-300
                                        hover:-translate-y-2
                                        hover:shadow-xl
                                    "
                                >

                                    <div
                                        className="
                                            mb-6
                                            inline-flex
                                            rounded-xl
                                            bg-blue-100
                                            p-4
                                            text-blue-600
                                            transition
                                            group-hover:bg-blue-600
                                            group-hover:text-white
                                        "
                                    >
                                        <Icon size={32} />
                                    </div>

                                    <h3 className="mb-3 text-2xl font-semibold">
                                        {service.title}
                                    </h3>

                                    <p className="leading-7 text-gray-600">
                                        {service.description}
                                    </p>

                                </div>

                            );

                        })}

                    </div>

                </div>
            </section>
        </AnimatedSection>
    );
}