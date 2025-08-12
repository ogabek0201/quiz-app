type Props = {
    value: number; // 0..100
    label?: string;
};

export default function KpiRing({ value, label = "Средний балл" }: Props) {
    const size = 96;
    const stroke = 10;
    const r = (size - stroke) / 2;
    const c = 2 * Math.PI * r;
    const dash = (value / 100) * c;

    return (
        <div className="rounded-2xl border border-gray-200 bg-white/80 shadow-sm p-4 flex items-center gap-4">
            <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
                <circle
                    cx={size / 2}
                    cy={size / 2}
                    r={r}
                    stroke="currentColor"
                    className="text-gray-200"
                    strokeWidth={stroke}
                    fill="none"
                />
                <circle
                    cx={size / 2}
                    cy={size / 2}
                    r={r}
                    stroke="currentColor"
                    className="text-gray-900"
                    strokeWidth={stroke}
                    fill="none"
                    strokeDasharray={`${dash} ${c - dash}`}
                    strokeLinecap="round"
                    transform={`rotate(-90 ${size / 2} ${size / 2})`}
                />
            </svg>
            <div>
                <div className="text-2xl font-semibold">{value}%</div>
                <div className="text-sm text-gray-500">{label}</div>
            </div>
        </div>
    );
}
