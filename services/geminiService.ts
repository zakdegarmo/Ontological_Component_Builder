
import { GoogleGenAI } from "@google/genai";
import { OntologicalComponentSpec } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

function buildPrompt(spec: OntologicalComponentSpec): string {
  return `
You are an expert senior frontend React engineer specializing in TypeScript and Tailwind CSS.
Your task is to generate the code for a single, complete, and functional React component in a single file.
The component should be designed based on the following ontological specification provided in JSON format.

The specification describes the component's purpose, logic, and role within a larger system using a philosophical framework. Interpret these principles to create a practical, well-structured, and aesthetically pleasing UI component.

**RULES:**
1.  **File Format:** Generate a single \`.tsx\` file content.
2.  **Language:** Use TypeScript.
3.  **Styling:** Use Tailwind CSS classes ONLY. Do not use inline styles or CSS files.
4.  **Structure:** Create a functional component using React Hooks. Define prop types with TypeScript interfaces.
5.  **Icons:** If an icon is needed, use SVG elements with Tailwind classes for styling. Do not import from a library.
6.  **Code Only:** Your entire response MUST be only the raw code for the component, enclosed in a single markdown block like \`\`\`tsx ... \`\`\`. Do not add any explanation or commentary outside of the code block.

Here is the ontological specification:
${JSON.stringify(spec, null, 2)}
`;
}

export async function generateComponentCode(spec: OntologicalComponentSpec): Promise<string> {
  const prompt = buildPrompt(spec);
  
  try {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
    });
    
    let code = response.text.trim();
    
    // Clean up the response, removing markdown backticks
    if (code.startsWith('```tsx')) {
      code = code.substring(5);
    } else if (code.startsWith('```')) {
      code = code.substring(3);
    }
    if (code.endsWith('```')) {
      code = code.slice(0, -3);
    }
    
    return code.trim();

  } catch (error) {
    console.error("Error generating component code:", error);
    throw new Error("Failed to generate code from Gemini API.");
  }
}
