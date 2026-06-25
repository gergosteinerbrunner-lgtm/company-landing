import AnimatedSection from '@/Components/UI/AnimatedSection';

export default function ContactSection() {

    return (

        <AnimatedSection
            id="contact"
            className="bg-white py-24"
        >

            <div className="mx-auto max-w-3xl px-6">

                <h2 className="mb-4 text-center text-4xl font-bold">
                    Kapcsolat
                </h2>

                <p className="mb-12 text-center text-gray-500">
                    Vegye fel velünk a kapcsolatot, és beszéljük meg a
                    következő projektjét.
                </p>

                <form className="space-y-6 rounded-3xl bg-gray-50 p-10 shadow">

                    <div>

                        <label className="mb-2 block font-medium">
                            Név
                        </label>

                        <input
                            type="text"
                            className="w-full rounded-xl border border-gray-300 px-4 py-3 focus:border-blue-500 focus:outline-none"
                        />

                    </div>

                    <div>

                        <label className="mb-2 block font-medium">
                            Email
                        </label>

                        <input
                            type="email"
                            className="w-full rounded-xl border border-gray-300 px-4 py-3 focus:border-blue-500 focus:outline-none"
                        />

                    </div>

                    <div>

                        <label className="mb-2 block font-medium">
                            Üzenet
                        </label>

                        <textarea
                            rows="6"
                            className="w-full rounded-xl border border-gray-300 px-4 py-3 focus:border-blue-500 focus:outline-none"
                        />

                    </div>

                    <div className="rounded-xl border border-gray-300 bg-white p-5">

                        <div className="flex items-center gap-3">

                            <input
                                type="checkbox"
                            />

                            <span>
                                Nem vagyok robot
                            </span>

                        </div>

                        <div className="mt-4 flex justify-end">

                            <div
                                className="
                                    rounded-lg
                                    border
                                    bg-gray-100
                                    px-4
                                    py-2
                                    text-sm
                                    text-gray-500
                                "
                            >
                                reCAPTCHA
                            </div>

                        </div>

                    </div>

                    <button
                        type="button"
                        className="
                            w-full
                            rounded-xl
                            bg-blue-600
                            py-4
                            font-semibold
                            text-white
                            transition
                            hover:bg-blue-700
                        "
                    >
                        Üzenet küldése
                    </button>

                </form>

            </div>

        </AnimatedSection>

    );

}