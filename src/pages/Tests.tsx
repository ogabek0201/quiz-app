import {recentTests} from "../data/fakeData";

export default function Tests() {
    return (
        <div className="space-y-4">
            <header>
                <h1 className="text-2xl font-bold">Последние тесты</h1>
                <p className="text-gray-600">Три-четыре последних прохождения с датой и баллом.</p>
            </header>

            <ul className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
                {recentTests.map(t => (
                    <li key={t.id} className="rounded-xl border bg-white p-4">
                        <div className="text-sm text-gray-500">
                            {new Date(t.date).toLocaleDateString()}
                        </div>
                        <h3 className="font-medium mt-1">{t.title}</h3>
                        <div className="mt-3 flex items-center justify-between">
                            <span className="text-gray-600 text-sm">Оценка</span>
                            <span
                                className={`px-2 py-1 rounded-lg text-sm ${
                                    t.score >= 85
                                        ? "bg-green-100 text-green-700"
                                        : t.score >= 70
                                            ? "bg-yellow-100 text-yellow-700"
                                            : "bg-red-100 text-red-700"
                                }`}
                            >
                {t.score}%
              </span>
                        </div>
                        <div className="mt-2 h-2 bg-gray-200 rounded-full overflow-hidden">
                            <div
                                className="h-full bg-cyan-600"
                                style={{width: `${t.score}%`}}
                            />
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
}
