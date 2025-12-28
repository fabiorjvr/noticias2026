
import { GoogleGenAI, GenerateContentResponse, ChatMessage } from "@google/genai";

const apiKey = process.env.API_KEY;

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: apiKey! });
  }

  async getChatResponse(history: any[], message: string): Promise<string> {
    const chat = this.ai.chats.create({
      model: 'gemini-3-flash-preview',
      config: {
        systemInstruction: `Você é o Assistente de Operações do Fabio_BOT.
        Ajude a monitorar e otimizar grupos de WhatsApp do mentor financeiro.
        Responda em português, de forma objetiva e técnica.
        Use SOMENTE os dados do painel quando disponíveis; não invente números.
        Foque em: latência, taxa de sucesso, erros, comandos (.btc / atualiza), e recomendações práticas.`,
      },
    });

    try {
      // In a real app we'd map history to Gemini format properly
      // For this demo, we'll assume the simple interface
      const response = await chat.sendMessage({ message });
      return response.text || "I'm sorry, I couldn't process that request.";
    } catch (error) {
      console.error("Gemini API Error:", error);
      return "Error communicating with the AI. Please try again later.";
    }
  }

  async generateInsights(dashboardData: any): Promise<string> {
    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Analise os dados do painel e gere 3 insights práticos (bullets) para o administrador do Fabio_BOT:
        Use números do painel: latência média, taxa de sucesso, erros, comandos, membros e mensagens.
        Dados: ${JSON.stringify(dashboardData)}`,
        config: {
          systemInstruction: "Você é um analista sênior do Fabio_BOT. Forneça insights objetivos, guiados por dados. Máx. 50 palavras por bullet."
        }
      });
      return response.text || "No insights available at the moment.";
    } catch (error) {
      console.error("Gemini Insights Error:", error);
      return "Unable to generate insights.";
    }
  }
}

export const geminiService = new GeminiService();
