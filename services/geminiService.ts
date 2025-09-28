import { GoogleGenAI, Type } from "@google/genai";
import type { QuizQuestion, Difficulty } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateStudyGuide = async (subject: string, topic: string, difficulty: Difficulty): Promise<string> => {
    const prompt = `
        You are an expert educator named KIRANJA, specializing in engineering and technology.
        Your goal is to provide a comprehensive, clear, and easy-to-understand study guide.

        Subject: ${subject}
        Topic: ${topic}
        Difficulty Level: ${difficulty}

        Please generate a study guide for the specified topic.
        Adjust the depth, complexity, and technical jargon of the content to match the selected difficulty level.
        - For 'Beginner', explain concepts from scratch with simple analogies.
        - For 'Intermediate', assume some foundational knowledge.
        - For 'Advanced', use more technical terms and cover complex aspects.
        - For 'Expert', provide in-depth analysis suitable for professionals.
        - For 'PhD', cover state-of-the-art concepts, research trends, and theoretical depths.

        Structure the guide with the following format:
        - Start with a main title using '## Main Title'.
        - Use '### Subheading' for major sections.
        - Use bullet points with '*' for lists of key concepts or details.
        - Emphasize important keywords or phrases by wrapping them in double asterisks, like **this**.
        - Provide explanations, definitions, and relevant examples.
        - Keep the tone educational, encouraging, and highly professional.
    `;

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
        });

        if (response && response.text) {
            return response.text;
        } else {
            throw new Error("Failed to generate content. The response was empty.");
        }
    } catch (error) {
        console.error("Error calling Gemini API:", error);
        throw new Error("There was an issue communicating with the AI. Please try again later.");
    }
};

const quizSchema = {
    type: Type.OBJECT,
    properties: {
        quiz: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    question: { type: Type.STRING, description: "The question text." },
                    options: {
                        type: Type.ARRAY,
                        description: "An array of 4 string options.",
                        items: { type: Type.STRING },
                    },
                    correctAnswer: { type: Type.STRING, description: "The string of the correct answer from the options." },
                    explanation: { type: Type.STRING, description: "A brief explanation of why the answer is correct." },
                },
                required: ["question", "options", "correctAnswer", "explanation"],
            },
        },
    },
    required: ["quiz"],
};


export const generateQuiz = async (subject: string, topic: string, difficulty: Difficulty): Promise<QuizQuestion[]> => {
    const prompt = `
        You are an expert educator named KIRANJA, specializing in engineering and technology.
        Your goal is to create a multiple-choice quiz to test a student's knowledge.

        Subject: ${subject}
        Topic: ${topic}
        Difficulty Level: ${difficulty}

        Please generate a 15-question multiple-choice quiz on the specified topic.
        - Each question must have exactly 4 options.
        - For each question, provide a brief explanation for why the correct answer is right.
        - The difficulty of the questions should correspond to the selected difficulty level.
        - Ensure the questions are challenging but fair for a university-level student studying at the specified level.
    `;

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: quizSchema,
            },
        });

        if (response && response.text) {
            const jsonResponse = JSON.parse(response.text);
            if (jsonResponse.quiz && Array.isArray(jsonResponse.quiz)) {
                return jsonResponse.quiz;
            }
        }
        throw new Error("Failed to generate a valid quiz. The response was malformed.");

    } catch (error) {
        console.error("Error calling Gemini API for quiz generation:", error);
        throw new Error("There was an issue creating the quiz with the AI. Please try again later.");
    }
};