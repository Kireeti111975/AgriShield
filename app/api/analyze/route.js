import { GoogleGenAI } from '@google/genai';
import { NextResponse } from 'next/server';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function POST(req) {
  try {
    const { imageBase64, prompt } = await req.json();

    if (!imageBase64) {
      return NextResponse.json({ error: 'Image data is required' }, { status: 400 });
    }

    const base64Data = imageBase64.replace(/^data:image\/\w+;base64,/, '');

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: [
        {
          inlineData: {
            mimeType: 'image/jpeg',
            data: base64Data,
          },
        },
        {
          text: prompt || `Analyze this crop leaf photo as an expert agronomist. 
          Return a strict JSON response with these keys:
          - diseaseName: string
          - confidence: string (percentage)
          - description: concise summary
          - recommendedChemicals: array of objects [{ name: string, dosagePerAcre: string }]
          - safeToSpray: boolean (true if weather permits)
          - advisoryNote: string`,
        },
      ],
    });

    const resultText = response.text;
    
    try {
      const jsonStart = resultText.indexOf('{');
      const jsonEnd = resultText.lastIndexOf('}') + 1;
      const jsonString = resultText.substring(jsonStart, jsonEnd);
      const parsedData = JSON.parse(jsonString);
      return NextResponse.json(parsedData);
    } catch {
      return NextResponse.json({ rawAnalysis: resultText });
    }
  } catch (error) {
    console.error('Gemini Analysis Error:', error);
    return NextResponse.json({ error: 'Failed to analyze crop image' }, { status: 500 });
  }
}