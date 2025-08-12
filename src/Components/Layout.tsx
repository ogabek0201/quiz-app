import {Link, Outlet, useLocation} from "react-router-dom";
import {useState, useEffect} from "react";
import Menu from "./Menu";
import {IconMenu2, IconX} from "@tabler/icons-react";

const Brand = () => (
    <Link to="/" className="block font-bold text-2xl tracking-tight text-white">
        Quiz <span className="text-yellow-300">App</span>
    </Link>
);

export default function Layout() {
    const [open, setOpen] = useState(false);
    const location = useLocation();

    useEffect(() => setOpen(false), [location.pathname]);

    useEffect(() => {
        if (open) document.body.style.overflow = "hidden";
        else document.body.style.overflow = "";
        return () => {
            document.body.style.overflow = "";
        };
    }, [open]);

    return (
        <div className="min-h-svh bg-gray-100 text-gray-900">
            <header className="lg:hidden sticky top-0 z-40 bg-gradient-to-r from-cyan-500 to-blue-500 text-white">
                <div className="container mx-auto px-4 h-14 flex items-center justify-between">
                    <Brand/>
                    <button
                        className="p-2 rounded-lg hover:bg-white/20"
                        onClick={() => setOpen(true)}
                    >
                        <IconMenu2 className="w-6 h-6"/>
                    </button>
                </div>
            </header>

            <div className="container mx-auto sm:px-4 lg:px-6">
                <div className="flex gap-6">
                    <aside className="hidden lg:block sticky top-6 self-start w-72 shrink-0">
                        <div className="bg-gradient-to-b from-cyan-500 to-blue-500 rounded-2xl p-4 shadow-lg">
                            <Brand/>
                            <hr className="my-3 border-white/30"/>
                            <Menu/>
                        </div>
                    </aside>

                    <main className="flex-1 py-6">
                        <div className="min-h-[80vh] bg-white border border-gray-200 sm:rounded-2xl p-6 shadow-md">
                            <Outlet/>
                        </div>
                    </main>
                </div>
            </div>

            {open && (
                <div className="lg:hidden fixed inset-0 z-50">
                    <div
                        className="absolute inset-0 bg-black/40"
                        onClick={() => setOpen(false)}
                    />
                    <div
                        className="absolute left-0 top-0 h-full w-[84%] max-w-[320px] bg-gradient-to-b from-cyan-500 to-blue-500 shadow-xl p-4 text-white"
                    >
                        <div className="flex items-center justify-between">
                            <Brand/>
                            <button
                                className="p-2 rounded-lg hover:bg-white/20"
                                onClick={() => setOpen(false)}
                            >
                                <IconX className="w-6 h-6"/>
                            </button>
                        </div>
                        <hr className="my-3 border-white/30"/>
                        <Menu/>
                    </div>
                </div>
            )}
        </div>
    );
}
