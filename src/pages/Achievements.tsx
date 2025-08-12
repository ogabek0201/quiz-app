import {achievementsData} from "../data/fakeData";

export default function Achievements() {
    return (
        <div className="space-y-4">
            <header>
                <h1 className="text-2xl font-bold">Достижения</h1>
                <p className="text-gray-600">Собирай значки за прогресс и результаты.</p>
            </header>

            <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                {achievementsData.map(a => (
                    <li
                        key={a.id}
                        className="rounded-2xl border bg-white p-4 text-center hover:shadow-sm transition"
                        title={a.description}
                    >
                        <div className="text-4xl">{a.icon}</div>
                        <div className="mt-2 font-medium">{a.title}</div>
                        <div className="text-xs text-gray-500 mt-1">{a.description}</div>
                    </li>
                ))}
            </ul>
        </div>
    );
}
