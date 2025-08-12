import {balanceData} from "../data/fakeData";

export default function Balance() {
    const {currentBalance, currency, tariff, paymentHistory} = balanceData;

    return (
        <div className="space-y-6">
            <header className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
                <div>
                    <h1 className="text-2xl font-bold">Баланс и тариф</h1>
                    <p className="text-gray-600">Управляй подпиской и платежами.</p>
                </div>
                <div className="rounded-xl border bg-white px-4 py-2">
                    <div className="text-xs text-gray-500">Текущий баланс</div>
                    <div className="text-xl font-semibold">
                        {currentBalance}
                        <span className="text-gray-500 ml-1">{currency}</span>
                    </div>
                </div>
            </header>

            <section className="grid md:grid-cols-2 gap-6">
                <div className="rounded-xl border bg-white p-5">
                    <h2 className="text-lg font-semibold">Тариф: {tariff.name}</h2>
                    <p className="text-sm text-gray-600 mt-1">
                        Действует до {new Date(tariff.expires).toLocaleDateString()}
                    </p>
                    <ul className="mt-4 space-y-2">
                        {tariff.features.map((f, i) => (
                            <li key={i} className="flex items-start gap-2">
                                <span className="mt-1 inline-block h-2 w-2 rounded-full bg-cyan-600"/>
                                <span className="text-sm text-gray-800">{f}</span>
                            </li>
                        ))}
                    </ul>
                    <div className="mt-5 flex flex-wrap gap-2">
                        <button className="px-4 py-2 rounded-lg bg-cyan-600 text-white hover:bg-cyan-700">
                            Продлить
                        </button>
                        <button className="px-4 py-2 rounded-lg border hover:bg-gray-50">
                            Изменить тариф
                        </button>
                    </div>
                </div>

                <div className="rounded-xl border bg-white p-5">
                    <h2 className="text-lg font-semibold">История платежей</h2>
                    <ul className="mt-3 divide-y">
                        {paymentHistory.map(p => (
                            <li key={p.id} className="py-3 flex items-center justify-between">
                                <div>
                                    <div className="text-sm font-medium">{p.description}</div>
                                    <div className="text-xs text-gray-500">
                                        {new Date(p.date).toLocaleDateString()}
                                    </div>
                                </div>
                                <div className="text-sm font-semibold">{p.amount}{currency}</div>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>
        </div>
    );
}
