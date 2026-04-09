import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function getAIInsight(sport: string, homeTeam: string, awayTeam: string) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Proporciona un análisis detallado de apuestas deportivas para un partido de ${sport} entre ${homeTeam} y ${awayTeam}. 
      Devuelve la respuesta en formato JSON en ESPAÑOL con la siguiente estructura:
      {
        "reasoning": "Un breve resumen de menos de 30 palabras",
        "keyFactors": [
          { "factor": "Descripción", "impact": "POSITIVE", "confidence": 85 }
        ],
        "potentialRisks": ["Riesgo 1", "Riesgo 2"]
      }
      El impacto debe ser uno de: POSITIVE, NEGATIVE, NEUTRAL.`,
      config: {
        temperature: 0.7,
        responseMimeType: "application/json"
      }
    });
    return JSON.parse(response.text || "{}");
  } catch (error) {
    console.error("Error fetching AI insight:", error);
    return null;
  }
}
