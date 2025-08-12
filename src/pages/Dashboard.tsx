import ProgressBar from "../Components/ProgressBar.tsx";
import MCQQuestion from "../Components/MCQQuestion.tsx";
import StatCard from "../Components/StatCard.tsx";
import KpiRing from "../Components/KpiRing.tsx";
import MiniList from "../Components/MiniList.tsx";

import {userData, recentTests, achievementsData, balanceData} from "../data/fakeData.ts";
import {IconTrophy, IconChecklist, IconCoin, IconStars} from "@tabler/icons-react";
import {Link} from "react-router-dom";

const Dashboard = () => {
    const topRecent = recentTests.slice(0, 3);

    return (
        <div className="space-y-6">
            <div
                className="rounded-3xl p-6 bg-gradient-to-r from-indigo-500 to-blue-500 text-white flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                    <h1 className="text-2xl md:text-3xl font-bold">Привет, {userData.name}</h1>
                    <p className="text-white/90 mt-1">Продолжай прогресс — новые достижения уже близко!</p>
                    <div className="mt-3 flex items-center gap-2">
            <span className="inline-flex items-center text-xs bg-white/15 px-2 py-1 rounded-full">
              Тариф: <b className="ml-1">{balanceData.tariff.name}</b>
            </span>
                        <span className="inline-flex items-center text-xs bg-white/15 px-2 py-1 rounded-full">
              Баланс: <b className="ml-1">{balanceData.currentBalance+balanceData.currency}</b>
            </span>
                    </div>
                </div>
                <div className="w-full md:w-auto md:min-w-[280px]">
                    <div className="bg-white/15 rounded-2xl p-4">
                        <div className="text-sm">Средний балл</div>
                        <div className="mt-2 bg-white/20 rounded-full h-3">
                            <div
                                className="h-3 rounded-full bg-white"
                                style={{width: `${userData.averageScore}%`}}
                            />
                        </div>
                        <div className="mt-2 text-right text-lg font-semibold">
                            {userData.averageScore}%
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                <StatCard
                    title="Пройдено тестов"
                    value={userData.testsCompleted}
                    hint="С начала месяца"
                    icon={IconChecklist}
                />
                <StatCard
                    title="Средний балл"
                    value={<span>{userData.averageScore}%</span>}
                    hint="По всем попыткам"
                    icon={IconStars}
                />
                <StatCard
                    title="Достижения"
                    value={userData.achievementsCount}
                    hint="Открой ещё одно сегодня"
                    icon={IconTrophy}
                />
                <StatCard
                    title="Баланс"
                    value={<span>{balanceData.currentBalance+balanceData.currency}</span>}
                    hint="Пополнить в разделе «Баланс»"
                    icon={IconCoin}
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-7 space-y-6">
                    <div className="rounded-2xl border border-gray-200 bg-white/80 shadow-sm p-4">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-lg font-semibold">Быстрый вопрос</h2>
                            <span className="text-xs text-gray-500">Проверь себя за 30 секунд</span>
                        </div>
                        <MCQQuestion/>
                    </div>

                    <MiniList
                        title="Последние тесты"
                        items={topRecent.map(t => ({
                            id: t.id,
                            title: t.title,
                            meta: new Date(t.date).toLocaleDateString(),
                            right: `${t.score}%`,
                        }))}
                    />
                </div>

                <div className="lg:col-span-5 space-y-6">
                    <KpiRing value={userData.averageScore}/>

                    <div className="rounded-2xl border border-gray-200 bg-white/80 shadow-sm p-4">
                        <div className="text-sm text-gray-600 mb-2">Прогресс к цели (100%)</div>
                        <ProgressBar value={userData.averageScore}/>
                        <div className="mt-2 text-xs text-gray-500">
                            Держи темп: ещё немного — и выйдешь в топ-10!
                        </div>
                    </div>

                    <div className="rounded-2xl border border-gray-200 bg-white/80 shadow-sm p-4">
                        <div className="flex items-center justify-between mb-3">
                            <h3 className="text-sm font-medium">Достижения</h3>
                            <Link to="/achievements" className="text-xs text-blue-600 hover:underline">Все</Link>
                        </div>
                        <div className="flex flex-wrap gap-2">
                            {achievementsData.slice(0, 4).map(a => (
                                <span
                                    key={a.id}
                                    className="inline-flex items-center gap-2 px-3 py-2 rounded-full bg-gray-100 text-sm"
                                    title={a.description}
                                >
                  <span className="text-lg">{a.icon}</span>
                                    {a.title}
                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
