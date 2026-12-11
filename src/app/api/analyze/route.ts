import { NextRequest, NextResponse } from "next/server";
import { z } from "zod"

export const maxDuration = 60;

const analyzeRequestSchema = z.object({
    imageUrl: z.string().min(1, "Imagem url é obrigatória"),
    fileName: z.string().optional(),
    fileSize: z.number().optional(),
    fileType: z.string().optional()
})

export async function POST(request: NextRequest) {
    try {

        const body = await request.json();

        const validation = analyzeRequestSchema.safeParse(body);

        if(!validation.success){
            return NextResponse.json(
            {
                success: false,
                error: "Erro ao analisar e gerar foto",
            },
            { status: 500 },
            );
        }

        const { imageUrl, fileName, fileSize, fileType } = validation.data;

        const base64Data = imageUrl.split(",")[1];
        const mimeType = imageUrl.match(/data:([^;]+);/)?.[1] || "image/jpeg";
        const buffer = Buffer.from(base64Data, "base64");
        const blob = new Blob([buffer], { type: mimeType });

        const formData = new FormData();

        formData.append("data", blob, fileName);

        const n8nWebhookUrl = process.env.N8N_WEBHOOK_URL

        if (!n8nWebhookUrl) {
            throw new Error("N8N_WEBHOOK_URL não foi configurada");
}

        const n8nResponse = await fetch(n8nWebhookUrl, {
            method: "POST",
            body: formData
        })

        if(!n8nResponse.ok){
            return NextResponse.json(
                {
                    success: false,
                    error: "Erro ao analisar e gerar foto"
                },
                {status: 400},
            );
        }

        const response = await n8nResponse.json()

        console.log("Resposta N8N: ", response)

        return NextResponse.json({
            success: true,
            message: "Foto profissional gerada com sucesso",
            data: {
                originalImage: response.data.originalImage,
                generatedImage: response.data.generatedImage,
                fileName,
                fileSize,
                fileType,
            },
        });

    } catch (error) {
        console.log("Falha API/ANALYZE: ", error);
        return NextResponse.json(
            {
                success: false,
                error: "Erro ao analisar e gerar foto",
            },
            { status: 500 },
        );
    }
}