import {balanceData, userData} from "../data/fakeData";

export default function Profile() {
    return (
        <div className="space-y-6">
            <section className="flex items-center gap-4">
                <img
                    src={userData.avatar}
                    alt={userData.name}
                    className="w-20 h-20 rounded-2xl object-cover border"
                />
                <div>
                    <h1 className="text-2xl font-bold">{userData.name}</h1>
                    <p className="text-gray-600">Тариф: <b>{balanceData.tariff.name}</b></p>
                </div>
            </section>

            <section className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="rounded-xl border p-4 bg-white">
                    <div className="text-xs text-gray-500">Пройдено тестов</div>
                    <div className="text-xl font-semibold">{userData.testsCompleted}</div>
                </div>
                <div className="rounded-xl border p-4 bg-white">
                    <div className="text-xs text-gray-500">Средний балл</div>
                    <div className="text-xl font-semibold">{userData.averageScore}%</div>
                </div>
                <div className="rounded-xl border p-4 bg-white">
                    <div className="text-xs text-gray-500">Достижения</div>
                    <div className="text-xl font-semibold">{userData.achievementsCount}</div>
                </div>
                <div className="rounded-xl border p-4 bg-white">
                    <div className="text-xs text-gray-500">Баланс</div>
                    <div className="text-xl font-semibold">{balanceData.currentBalance+balanceData.currency}</div>
                </div>
            </section>

            <section className="rounded-xl border p-4 bg-white">
                <h2 className="text-lg font-semibold">О себе</h2>
                <p className="text-gray-600 mt-2">
                    Здесь может быть краткая информация о пользователе, цели обучения, интересы и т.п.
                </p>
            </section>
        </div>
    );
}
