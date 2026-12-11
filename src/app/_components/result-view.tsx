
"use client";

import { Download, RefreshCw } from "lucide-react";

interface ResultViewProps {
    selectedPhoto: string;
    generatedPhoto: string;
    onStartOver: () => void;
}

export function ResultView({
    selectedPhoto,
    generatedPhoto,
    onStartOver,
}: ResultViewProps) {

    return (
        <main className="w-full max-w-5xl mx-auto px-4 py-12">

            
            <div className="text-center mb-10">
                <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
                    Sua foto profissional
                </h1>

                <p className="text-gray-500 text-base md:text-lg">
                    Compare o antes e depois. Faça o download para usar no LinkedIn!
                </p>
            </div>

            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">

                
                <div className="flex flex-col gap-4">
                    <span className="text-center text-gray-500 font-medium">
                        Antes
                    </span>

                    <div className="w-full aspect-square overflow-hidden rounded-2xl shadow-lg bg-gray-100">
                        <img
                            src={selectedPhoto}
                            alt="Foto original"
                            className="w-full h-full object-cover"
                        />
                    </div>
                </div>

                
                <div className="flex flex-col gap-4">
                    <span className="text-center text-gray-500 font-medium">
                        Depois
                    </span>

                    <div className="w-full aspect-square overflow-hidden rounded-2xl shadow-lg bg-gray-100">
                        <img
                            src={generatedPhoto}
                            alt="Foto profissional gerada por inteligência artificial"
                            className="w-full h-full object-cover"
                        />
                    </div>
                </div>

            </div>

            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10">

                <a
                    href={generatedPhoto}
                    download="foto-profissional.png"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-black text-white rounded-lg font-medium hover:bg-gray-800 transition-colors"
                >
                    <Download size={18} />
                    Baixar foto
                </a>

                <button
                    type="button"
                    onClick={onStartOver}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 border border-gray-300 text-gray-900 rounded-lg font-medium hover:bg-gray-100 transition-colors cursor-pointer"
                >
                    <RefreshCw size={18} />
                    Criar outra foto
                </button>

            </div>

        </main>
    );
}
