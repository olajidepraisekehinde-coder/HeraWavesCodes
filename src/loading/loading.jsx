import { useEffect, useState } from "react";
import logo from "../assets/logo2.webp";

const Loading = () => {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setProgress((prev) => {
                if (prev >= 90) return 90;
                return Math.min(prev + 10, 90);
            });
        }, 300);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#35170D]">

            <img
                src={logo}
                alt="Herawavecodes"
                fetchPriority="high"
                loading="eager"
                onLoad={() => console.log("LOGO FULLY LOADED")}
                className="w-40 h-40 object-cover opacity-100 rounded-full"
            />

            <p className="mt-8 text-[#EED8C3] text-2xl font-light tracking-widest">
                {progress}%
            </p>

            <div className="mt-10 w-64">

                <div className="flex justify-between items-center mb-3">
                    <span className="text-[9px] tracking-[4px] text-[#EED8C3]/60">
                        LOADING EXPERIENCE
                    </span>

                    <span className="text-[#EED8C3] text-sm font-light tabular-nums">
                        {progress}%
                    </span>
                </div>

                <div className="relative h-3 w-full rounded-full bg-[#76503D]/40 overflow-hidden">

                    {/* Liquid fill */}
                    <div
                        className="absolute left-0 top-0 bottom-0 bg-[#C47B4A] rounded-full overflow-hidden transition-all duration-500 ease-out"
                        style={{ width: `${progress}%` }} >

                        {/* Flowing wave */}
                        <svg
                            className="absolute top-0 left-0 w-[200%] h-full"
                            viewBox="0 0 240 16"
                            preserveAspectRatio="none" >
                            <g>
                                <path
                                    d="M0 7 C20 0 40 14 60 7 S100 0 120 7 S160 14 180 7 S220 0 240 7 L240 16 L0 16 Z"
                                    fill="#EED8C3"
                                    fillOpacity="0.7"/>

                                <animateTransform
                                    attributeName="transform"
                                    type="translate"
                                    from="0 0"
                                    to="-120 0"
                                    dur="2s"
                                    repeatCount="indefinite"
                                />
                            </g>
                        </svg>
                    </div>
                </div>

            </div>

        </div>
    );
};

export default Loading;