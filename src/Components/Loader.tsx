export default function Loader() {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen gap-4">
            <div
                className="w-16 h-16 rounded-full bg-gradient-to-br from-cyan-400 via-cyan-500 to-blue-500 shadow-lg animate-[pulse-scale_1.2s_ease-in-out_infinite]"
            ></div>

            <span className="text-sm font-medium text-gray-600">Загрузка...</span>
        </div>
    );
}
