import type {ReactNode} from "react";

type Props = {
    title: string;
    value: ReactNode;
    hint?: string;
    icon?: React.ElementType;
};

export default function StatCard({ title, value, hint, icon: Icon }: Props) {
    return (
        <div className="rounded-2xl border border-gray-200 bg-white/80 shadow-sm p-4 flex items-start gap-3">
            {Icon && (
                <div className="shrink-0 rounded-xl bg-gray-100 p-2">
                    <Icon className="w-5 h-5 text-gray-600" />
                </div>
            )}
            <div className="min-w-0">
                <div className="text-sm text-gray-500">{title}</div>
                <div className="text-xl font-semibold text-gray-900">{value}</div>
                {hint && <div className="text-xs text-gray-500 mt-1">{hint}</div>}
            </div>
        </div>
    );
}
