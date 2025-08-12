type Item = { id: number | string; title: string; meta?: string; right?: string };

type Props = {
    title: string;
    items: Item[];
    emptyText?: string;
};

export default function MiniList({ title, items, emptyText = "Пусто" }: Props) {
    return (
        <div className="rounded-2xl border border-gray-200 bg-white/80 shadow-sm">
            <div className="px-4 py-3 border-b text-sm font-medium">{title}</div>
            <ul className="divide-y">
                {items.length === 0 && (
                    <li className="px-4 py-6 text-sm text-gray-500">{emptyText}</li>
                )}
                {items.map((it) => (
                    <li key={it.id} className="px-4 py-3 flex items-center justify-between">
                        <div className="min-w-0">
                            <div className="text-sm font-medium truncate">{it.title}</div>
                            {it.meta && <div className="text-xs text-gray-500">{it.meta}</div>}
                        </div>
                        {it.right && <div className="text-sm text-gray-700">{it.right}</div>}
                    </li>
                ))}
            </ul>
        </div>
    );
}
