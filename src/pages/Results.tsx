import {allResults} from "../data/fakeData";

export default function Results() {
    return (
        <div className="space-y-4">
            <header>
                <h1 className="text-2xl font-bold">Результаты</h1>
                <p className="text-gray-600">Полная история прохождений.</p>
            </header>

            <div className="hidden md:block rounded-xl border bg-white overflow-hidden">
                <table className="w-full text-sm">
                    <thead className="bg-gray-50">
                    <tr>
                        <th className="text-left px-4 py-3">Тест</th>
                        <th className="text-left px-4 py-3">Дата</th>
                        <th className="text-left px-4 py-3">Вопросов</th>
                        <th className="text-left px-4 py-3">Верных</th>
                        <th className="text-left px-4 py-3">Оценка</th>
                    </tr>
                    </thead>
                    <tbody>
                    {allResults.map(r => (
                        <tr key={r.id} className="border-t">
                            <td className="px-4 py-3 font-medium">{r.testName}</td>
                            <td className="px-4 py-3">{new Date(r.date).toLocaleDateString()}</td>
                            <td className="px-4 py-3">{r.questions}</td>
                            <td className="px-4 py-3">{r.correct}</td>
                            <td className="px-4 py-3">
                                <div className="flex items-center gap-3">
                    <span
                        className={`px-2 py-1 rounded-lg ${
                            r.score >= 85
                                ? "bg-green-100 text-green-700"
                                : r.score >= 70
                                    ? "bg-yellow-100 text-yellow-700"
                                    : "bg-red-100 text-red-700"
                        }`}
                    >
                      {r.score}%
                    </span>
                                    <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden w-40">
                                        <div className="h-full bg-cyan-600" style={{width: `${r.score}%`}}/>
                                    </div>
                                </div>
                            </td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            </div>

            <ul className="md:hidden space-y-3">
                {allResults.map(r => (
                    <li key={r.id} className="rounded-xl border bg-white p-4">
                        <div className="flex items-center justify-between">
                            <h3 className="font-medium">{r.testName}</h3>
                            <span className="text-xs text-gray-500">
                {new Date(r.date).toLocaleDateString()}
              </span>
                        </div>
                        <div className="mt-2 grid grid-cols-3 gap-2 text-sm text-gray-600">
                            <div>Вопросов: <b>{r.questions}</b></div>
                            <div>Верных: <b>{r.correct}</b></div>
                            <div>Оценка: <b>{r.score}%</b></div>
                        </div>
                        <div className="mt-3 h-2 bg-gray-200 rounded-full overflow-hidden">
                            <div className="h-full bg-cyan-600" style={{width: `${r.score}%`}}/>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
}
