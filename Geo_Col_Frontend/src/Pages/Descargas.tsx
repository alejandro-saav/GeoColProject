import { BsFiletypeCsv, BsFiletypeJson, BsDownload, BsExclamationTriangle } from "react-icons/bs";
import {geoApiService} from "../Services/Api.tsx";
import { DownloadOptions } from "../Constants/DescargasOptions.tsx";
import type {DownloadOptionsType} from "../Constants/DescargasOptions.tsx";
import {useState} from "react";

export default function Descargas() {

    const [loadingJsonIcon, setLoadingJsonIcon] = useState<number[]>([]);
    const [loadingCsvIcon, setLoadingCsvIcon] = useState<number[]>([]);
    const [error, setError] = useState<boolean>(false);
    
    async function fetchData(endpointRelativeUrl: string, dataExportExtension: string, itemIndex: number):Promise<void> {
        try {
            setError(false);
            if (dataExportExtension === ".csv" || dataExportExtension === "csv") {
                setLoadingCsvIcon(prev => [...prev, itemIndex]);
            } else if (dataExportExtension === ".json" || dataExportExtension === "json") {
                setLoadingJsonIcon(prev => [...prev, itemIndex]);
            }
            const blob: Blob | null = await geoApiService.getExportedData(endpointRelativeUrl + dataExportExtension);

            if (blob == null) throw new Error("Could not find data");
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement("a");
            link.href = url;
            let ext:string = endpointRelativeUrl == "all?format=" ? ".zip" : dataExportExtension; 
            link.download = `${endpointRelativeUrl}_${new Date().toISOString().slice(0, 10)}${ext}`;
            link.click();
            window.URL.revokeObjectURL(url);
        } catch (error) {
            setError(true);
            console.error(error);
        } finally {
            if (dataExportExtension === ".csv" || dataExportExtension === "csv") {
                setLoadingCsvIcon(prev => prev.filter(item => item !== itemIndex));
            } else if (dataExportExtension === ".json" || dataExportExtension === "json") {
                setLoadingJsonIcon(prev => prev.filter(item => item !== itemIndex));
            }
        }
    }
    
    return (
        <div className="min-h-screen p-6 pt-0 flex justify-center">
            <div className="w-full max-w-5xl mx-auto">
                {/* Header Card */}
                <div className="bg-[#1a1a2e] rounded-lg shadow-2xl overflow-hidden border border-[#2a2a3e] mb-6">
                    <div className="bg-gradient-to-r from-[#000030] to-[#1a1a3e] px-6 py-4 border-b border-[#2a2a3e]">
                        <h1 className="text-4xl font-bold text-[#F8FAFC] font-heading text-center mb-2">
                            Descarga de Datos
                        </h1>
                        <p className="text-gray-400 text-center font-body">
                            Exporta los datos geográficos de Colombia en formatos CSV y JSON
                        </p>
                    </div>
                </div>

                {/* Error Message */}
                {error && (
                    <div className="mb-6 bg-[#1a1a2e] rounded-lg shadow-xl border border-[#8B0000] overflow-hidden">
                        <div className="bg-gradient-to-r from-[#8B0000] to-[#A52A2A] px-6 py-4 flex items-center gap-3">
                            <BsExclamationTriangle className="text-[#F8FAFC] text-2xl flex-shrink-0" />
                            <p className="text-[#F8FAFC] font-body font-semibold">
                                Algo salió mal con la descarga. Por favor, intenta nuevamente.
                            </p>
                        </div>
                    </div>
                )}

                {/* Download Options */}
                <div className="space-y-4">
                    {DownloadOptions.map((item:DownloadOptionsType, index:number) => {
                        const isCsvLoading = loadingCsvIcon.includes(index);
                        const isJsonLoading = loadingJsonIcon.includes(index);
                        const isFirstItem = index === 0;
                        
                        return (
                            <div 
                                key={index}
                                className="bg-[#1a1a2e] rounded-lg shadow-xl overflow-hidden border border-[#2a2a3e]"
                            >
                                <div className="p-6">
                                    <div className="flex items-center justify-between">
                                        <div className="flex-1">
                                            <h2 className="text-xl font-semibold text-[#F8FAFC] font-heading mb-1">
                                                {isFirstItem ? item.header : `Descarga de ${item.header}`}
                                            </h2>
                                            <p className="text-sm text-gray-400 font-body">
                                                {isFirstItem 
                                                    ? "Archivo ZIP con todos los datos en el formato seleccionado"
                                                    : "Datos individuales en formato CSV o JSON"
                                                }
                                            </p>
                                        </div>
                                        
                                        <div className="flex gap-4 ml-6">
                                            {/* CSV Button */}
                                            <button
                                                onClick={() => fetchData(item.relativeUrl, isFirstItem ? "csv" : ".csv", index)}
                                                disabled={isCsvLoading || isJsonLoading}
                                                className={`
                                                    flex items-center gap-2 px-4 py-2 rounded-2xl font-semibold shadow-lg
                                                    ${isCsvLoading 
                                                        ? "bg-[#2a2a3e] cursor-not-allowed" 
                                                        : "bg-gradient-to-r from-[#000030] to-[#1a1a3e] text-[#FFFF00] hover:cursor-pointer hover:text-red-600"
                                                    }
                                                `}
                                            >
                                                {isCsvLoading ? (
                                                    <>
                                                        <div className="w-5 h-5 border-2 border-t-transparent rounded-full animate-spin"></div>
                                                        {/* <span className="hidden sm:inline">Cargando...</span> */}
                                                    </>
                                                ) : (
                                                    <>
                                                        <BsFiletypeCsv size={20} />
                                                        <span className="hidden sm:inline">CSV</span>
                                                    </>
                                                )}
                                            </button>

                                            {/* JSON Button */}
                                            <button
                                                onClick={() => fetchData(item.relativeUrl, isFirstItem ? "json" : ".json", index)}
                                                disabled={isCsvLoading || isJsonLoading}
                                                className={`
                                                    flex items-center gap-2 px-4 py-2 rounded-2xl font-semibold shadow-lg
                                                    ${isJsonLoading 
                                                        ? "bg-[#2a2a3e] cursor-not-allowed" 
                                                        : "bg-gradient-to-r from-[#000030] to-[#1a1a3e] text-[#FFFF00] hover:cursor-pointer hover:text-red-600"
                                                    }
                                                `}
                                            >
                                                {isJsonLoading ? (
                                                    <>
                                                        <div className="w-5 h-5 border-2 border-gray-500 border-t-transparent rounded-full animate-spin"></div>
                                                        {/* <span className="hidden sm:inline">Cargando...</span> */}
                                                    </>
                                                ) : (
                                                    <>
                                                        <BsFiletypeJson size={20} />
                                                        <span className="hidden sm:inline">JSON</span>
                                                    </>
                                                )}
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    )
}