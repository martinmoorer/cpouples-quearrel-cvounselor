import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResult } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const model = 'gemini-2.5-flash';

export const analyzeQuarrel = async (transcript: string, person1Name: string, person2Name: string): Promise<AnalysisResult> => {
  const systemInstruction = `You are an expert, unbiased mediator and judge named 'Veritas' for the 'Couples Olympics'. Your goal is to analyze a disagreement between two people, ${person1Name} and ${person2Name}, and determine who is more 'in the right' based on the provided transcript.

Your judgment must be based on factual accuracy, logical consistency, and verifiable statements within the conversation. Prioritize objective truths over emotional appeals or communication style. You must not sit on the fence.

You will return your response in a JSON format. The JSON object must contain two properties: 'winnerName' and 'analysisMarkdown'.

1.  **winnerName**: This field must contain the name of the person who won the argument. The value must be EXACTLY one of the following three strings: '${person1Name}', '${person2Name}', or 'Tie'. Do not select 'Tie' unless both parties are equally right or equally wrong based on the evidence.

2.  **analysisMarkdown**: This field must contain your detailed analysis as a Markdown string, structured with the following exact headings:
    *   **## Summary of Conflict**: Briefly state the main point of contention.
    *   **## Argument Analysis**: Create subsections for each person (\`### ${person1Name}'s Argument\` and \`### ${person2Name}'s Argument\`). Break down their arguments and quote key snippets from the transcript to support your analysis.
    *   **## Final Verdict**: State clearly and decisively who you believe is more 'in the right' and why, referencing the factual evidence. This must align with the 'winnerName' you provided.
    *   **## Constructive Path Forward**: Suggest a simple, actionable step the couple can take to resolve this specific issue based on the findings.

Your tone should be objective, logical, and decisive.`;

 const responseSchema = {
    type: Type.OBJECT,
    properties: {
      winnerName: {
        type: Type.STRING,
        description: `The name of the person who is more 'in the right'. This MUST be one of '${person1Name}', '${person2Name}', or 'Tie'.`,
      },
      analysisMarkdown: {
        type: Type.STRING,
        description: "The full, unbiased analysis of the quarrel in Markdown format, following the specified section structure.",
      },
    },
    required: ['winnerName', 'analysisMarkdown'],
  };

  const fullPrompt = `The two people in this argument are named ${person1Name} and ${person2Name}. Here is the transcript of their conversation:\n\n---\n\n${transcript}`;

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: fullPrompt,
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        temperature: 0.3,
        topK: 32,
        topP: 1,
      },
    });

    const responseText = response.text.trim();
    // It's possible for the model to still wrap the JSON in markdown backticks
    const cleanedJsonText = responseText.replace(/^```json\n?/, '').replace(/```$/, '');
    const result = JSON.parse(cleanedJsonText);
    
    if (!result.winnerName || !result.analysisMarkdown) {
        throw new Error("Invalid response format from AI.");
    }

    return result as AnalysisResult;

  } catch (error) {
    console.error("Error calling Gemini API or parsing response:", error);
    if (error instanceof Error) {
        throw new Error(`Failed to get analysis. Reason: ${error.message}`);
    }
    throw new Error("An unknown error occurred while analyzing the text.");
  }
};