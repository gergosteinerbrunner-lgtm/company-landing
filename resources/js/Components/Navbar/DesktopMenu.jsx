const items = [
    ['about', 'Rólunk'],
    ['services', 'Szolgáltatások'],
    ['portfolio', 'Munkáink'],
    ['team', 'Csapat'],
    ['contact', 'Kapcsolat'],
];

export default function DesktopMenu() {

    return (

        <nav className="hidden gap-8 md:flex">

            {items.map(([id, label]) => (

                <a
                    key={id}
                    href={`#${id}`}
                    className="
                        text-white
                        transition
                        hover:text-blue-400
                    "
                >
                    {label}
                </a>

            ))}

        </nav>

    );

}