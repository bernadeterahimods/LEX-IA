import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { Sphere, Source } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function getLegalInsight(
    query: string, 
    sphere: Sphere, 
    law: string,
    actType: string,
    searchType: string,
    startDate: string,
    endDate: string,
    lawStatus: string,
    jurisprudence: boolean
): Promise<{ answer: string; sources: Source[] }> {
  try {
    const sphereInPortuguese = {
      [Sphere.Municipal]: 'municipal',
      [Sphere.Estadual]: 'estadual',
      [Sphere.Federal]: 'federal',
    }[sphere];

    const systemInstruction = "Você é um assistente jurídico especializado em legislação brasileira, criado para ajudar cidadãos com pouco conhecimento jurídico. Sua missão é fornecer respostas claras, objetivas e em linguagem simples, evitando jargões legais. Sempre responda em português do Brasil. Utilize os filtros de busca fornecidos para refinar sua pesquisa e entregar o resultado mais preciso possível. Se solicitado, inclua jurisprudência, entendimentos dos tribunais e súmulas vinculantes relevantes para a consulta.";
    
    let searchContext = `na esfera ${sphereInPortuguese}`;
    if (law && law.trim() !== '') {
        searchContext += `, focando no tópico ou lei "${law}"`;
    }

    let filters = [];
    if (actType) filters.push(`Tipo de Ato: "${actType}"`);
    if (lawStatus) filters.push(`Status da Norma: "${lawStatus}"`);
    if (startDate && endDate) {
        filters.push(`Período de Publicação: de ${startDate} a ${endDate}`);
    } else if (startDate) {
        filters.push(`Publicado a partir de: ${startDate}`);
    } else if (endDate) {
        filters.push(`Publicado até: ${endDate}`);
    }

    let searchInstructions = '';
    if (searchType === 'ementa') {
        searchInstructions = ' Baseie sua busca principalmente na ementa da norma.';
    } else if (searchType === 'integra') {
        searchInstructions = ' Baseie sua busca na íntegra do texto da norma.';
    }

    let jurisprudenceInstructions = '';
    if (jurisprudence) {
        jurisprudenceInstructions = ' Além da legislação, inclua na sua resposta a jurisprudência, os entendimentos dos tribunais (como STF, STJ) e as súmulas vinculantes pertinentes ao assunto.';
    }

    const prompt = `Considerando ${searchContext}${filters.length > 0 ? ' e os seguintes filtros: ' + filters.join(', ') : ''}, responda à pergunta: "${query}".${searchInstructions}${jurisprudenceInstructions}`;


    const response: GenerateContentResponse = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        systemInstruction,
        tools: [{ googleSearch: {} }],
      },
    });

    const answer = response.text;
    const groundingMetadata = response.candidates?.[0]?.groundingMetadata;
    const sources: Source[] = groundingMetadata?.groundingChunks || [];

    return { answer, sources };
  } catch (error) {
    console.error("Error fetching legal insight from Gemini API:", error);
    if (error instanceof Error) {
        throw new Error(`Falha na comunicação com a API: ${error.message}`);
    }
    throw new Error("Ocorreu um erro desconhecido ao consultar a API.");
  }
}

export async function generateAppLogo(): Promise<string> {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            text: "Create a minimalist, flat-design app icon for a legal AI assistant named 'LEXia'. The icon should visually combine the concept of a balance scale (justice) with digital connections, pixels or circuit lines (technology). Use a professional color scheme with shades of blue and slate gray on a white background. Ensure it is simple, vector-style, and suitable for use as a favicon.",
          },
        ],
      },
      config: {
        imageConfig: {
            aspectRatio: "1:1"
        }
      }
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
      }
    }
    throw new Error("Nenhuma imagem foi gerada.");
  } catch (error) {
    console.error("Error generating logo:", error);
    if (error instanceof Error) {
        throw new Error(`Erro ao gerar logo: ${error.message}`);
    }
    throw new Error("Erro desconhecido ao gerar logo.");
  }
}