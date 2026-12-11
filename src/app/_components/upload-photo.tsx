
"use client";

import { useRef, useState } from "react";
import type { ChangeEvent, DragEvent } from "react";
import { Upload, X, Sparkles } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { generateProfessionalPhoto } from "@/lib/api/analyze";

interface UploadPhotoProps {
  onPhotoSelected: (photo: string) => void;
  onContinue: (url: string) => void;
  selectedPhoto: string | null;
}

export function UploadPhoto({
  onContinue,
  onPhotoSelected,
  selectedPhoto
}: UploadPhotoProps) {

  const [isDragging, setIsDragging] = useState(false);
  const [fileName, setFileName] = useState<string>("");
  const [fileSize, setFileSize] = useState<number>(0);
  const [fileType, setFileType] = useState<string>("");

  const generateMutation = useMutation({
    mutationFn: generateProfessionalPhoto,
    onSuccess: (response) => {

      if(response.data.generatedImage) {
        onContinue(response.data?.generatedImage)
      }
    },
    onError: (error: Error) => {
      console.log("FALHA NA MUTATION: ", error)
    }
  })

  const inputRef = useRef<HTMLInputElement>(null);

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);

    const file = event.dataTransfer.files?.[0];

    if (file && file.type.startsWith("image/")) {
      setFileName(file.name);
      setFileSize(file.size);
      setFileType(file.type);

      const reader = new FileReader();

      reader.onload = (event) => {
        onPhotoSelected(event.target?.result as string);
      };

      reader.readAsDataURL(file);
    }
  };

  const handleDragOver = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);
  };

  const handleGeneratedPhoto = async () => {
    if(!selectedPhoto) return;

    try {

      await generateMutation.mutateAsync({
        imageUrl: selectedPhoto,
        fileName: fileName,
        fileSize: fileSize,
        fileType: fileType
      })
    }catch(error){
      console.error("Erro ao gerar ", error)
    }
  };

  const handleRemoveFile = () => {
    setFileName("")
    setFileType("")
    setFileSize(0)
    onPhotoSelected("")
  };

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (file && file.type.startsWith("image/")) {
      setFileName(file.name);
      setFileSize(file.size);
      setFileType(file.type);

      const reader = new FileReader();

      reader.onload = (event) => {
        onPhotoSelected(event.target?.result as string);
      };

      reader.readAsDataURL(file);
    }
  };

  return (
    <section className="w-full space-y-8">

      
      <div className="text-center space-y-3">
        <h2 className="text-3xl md:text-4xl font-bold text-black">
          Envie sua foto
        </h2>

        <p className="text-gray-500 leading-relaxed max-w-lg mx-auto">
          Escolha uma foto sua para transformar em um retrato
          profissional. Funciona melhor com fotos onde seu
          rosto está bem visível.
        </p>
      </div>

      
      <input
        ref={inputRef}
        type="file"
        accept="image/png, image/jpeg, image/webp"
        className="hidden"
        onChange={handleFileSelect}
      />

      
      {!selectedPhoto ? (
        <div
          onClick={() => inputRef.current?.click()}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`w-full min-h-56 md:min-h-64 rounded-xl border-2 border-dashed
            flex flex-col items-center justify-center gap-5 p-8
            cursor-pointer transition-colors
            ${
              isDragging
                ? "border-black bg-gray-100"
                : "border-gray-400 hover:border-black hover:bg-gray-50"
            }`}
        >
          <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center">
            <Upload size={28} className="text-black" />
          </div>

          <div className="text-center space-y-2">
            <p className="font-medium text-black">
              Arraste sua foto aqui ou clique para selecionar
            </p>

            <p className="text-sm text-gray-500">
              PNG, JPG ou WEBP
            </p>
          </div>
        </div>
      ) : (

        
        <div className="relative w-full h-64 rounded-xl border border-gray-200 overflow-hidden bg-gray-50">

          <img
            src={selectedPhoto}
            alt="Foto selecionada"
            className="w-full h-full object-contain"
          />

          <button
            onClick={(e) => {
              e.stopPropagation();
              handleRemoveFile();
            }}
            className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white shadow-md flex items-center justify-center hover:bg-gray-100 transition-colors z-10"
            aria-label="Remover foto"
          >
            <X size={20} className="text-black cursor-pointer" />
          </button>

        </div>
      )}

      
      {selectedPhoto && (
        <button
          type="button"
          onClick={handleGeneratedPhoto}
          disabled={generateMutation.isPending}
          className="w-full h-12 rounded-lg bg-black text-white font-semibold
          flex items-center justify-center gap-2 hover:bg-gray-800 transition-colors cursor-pointer"
        >
          
          <Sparkles size={19} />
          {generateMutation.isPending ? "Gerando foto..." : "Gerar foto profissional"}
        </button>
      )}

    </section>
  );
}
