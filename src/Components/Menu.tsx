import {NavLink} from "react-router-dom";
import {
    IconDotsCircleHorizontal,
    IconListDetails,
    IconChartBar,
    IconWallet,
    IconTrophy,
    IconUser,
} from "@tabler/icons-react";

type TLink = {
    href: string;
    name: string;
    icon: React.ElementType;
    end?: boolean;
};

const links: TLink[] = [
    {href: "/", name: "Статистика", icon: IconChartBar, end: true},
    {href: "/tests", name: "Последние тесты", icon: IconListDetails},
    {href: "/results", name: "Результаты", icon: IconDotsCircleHorizontal},
    {href: "/balance", name: "Баланс / Мой тариф", icon: IconWallet},
    {href: "/achievements", name: "Достижения", icon: IconTrophy},
    {href: "/profile", name: "Профиль", icon: IconUser},
];

function linkClasses(isActive: boolean, isPending: boolean) {
    return [
        "group relative inline-flex items-center gap-2 rounded-xl px-3 py-2 transition select-none w-full",
        "focus:outline-none focus:ring-2 focus:ring-white/50 focus:ring-offset-0",
        isActive
            ? "bg-white text-cyan-700 shadow-sm"
            : "text-white/90 hover:text-white bg-white/10 hover:bg-white/20",
        isPending ? "animate-pulse" : "",
    ]
        .filter(Boolean)
        .join(" ");
}

export default function Menu() {
    return (
        <nav>
            <div
                className="flex flex-col gap-3 p-0"
            >
                {links.map(({icon: Icon, ...link}) => (
                        <NavLink
                            key={link.href}
                            to={link.href}
                            end={link.end}
                            className={({isActive, isPending}) =>
                                linkClasses(isActive, isPending)
                            }
                        >
                            {({isActive}) => (
                                <>
                  <span className="grid place-items-center rounded-lg bg-white/20 p-1.5 group-hover:bg-white/30">
                    <Icon
                        className={`h-4 w-4 ${
                            isActive ? "text-cyan-700" : "text-white"
                        }`}
                    />
                  </span>
                                    <span className="truncate">{link.name}</span>

                                    <span
                                        aria-hidden
                                        className={`
                      pointer-events-none absolute transition-opacity rounded-full bg-white
                      ${isActive ? "opacity-100" : "opacity-0 group-hover:opacity-70"}
                      lg:inset-y-1 lg:left-1 lg:w-1 lg:rounded-lg
                      bottom-0 left-2 right-2 h-0.5 lg:h-auto
                    `}
                                    />
                                </>
                            )}
                        </NavLink>
                    )
                )}
            </div>
        </nav>
    );
}
