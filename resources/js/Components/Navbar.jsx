export default function Navbar() {
    return (
        <header
            className="
                fixed
                top-0
                z-50
                w-full
                border-b
                border-white/10
                bg-black/70
                backdrop-blur
            "
        >
            <div
                className="
                    mx-auto
                    flex
                    max-w-7xl
                    items-center
                    justify-between
                    px-6
                    py-4
                "
            >
                <div
                    className="
                        text-xl
                        font-bold
                        text-white
                    "
                >
                    Company
                </div>

                <nav
                    className="
                        hidden
                        gap-8
                        text-white
                        md:flex
                    "
                >
                    <a href="#about">
                        Rólunk
                    </a>

                    <a href="#services">
                        Szolgáltatások
                    </a>

                    <a href="#portfolio">
                        Munkáink
                    </a>

                    <a href="#team">
                        Csapat
                    </a>

                    <a href="#contact">
                        Kapcsolat
                    </a>
                </nav>
            </div>
        </header>
    );
}