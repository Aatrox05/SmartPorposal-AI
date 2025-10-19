import { GoogleGenAI } from "@google/genai";
import { Perspective } from '../types';

if (!process.env.API_KEY) {
  // This is a placeholder for environments where the key is not set.
  // The execution environment is expected to have this variable.
  console.warn("API_KEY environment variable not set. Using a placeholder.");
  process.env.API_KEY = "YOUR_API_KEY"; 
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const buildPrompt = (clientPost: string, userDetails: string, perspective: Perspective): string => {
  const perspectiveText = perspective === Perspective.INDIVIDUAL ? 'an Individual Freelancer/Consultant' : 'a Company';

  return `
You are an expert proposal writer, skilled at blending professional structure with a natural, compelling, and non-robotic tone. Your goal is to help users win clients by creating proposals that are both comprehensive and authentic.

Generate a structured proposal based on the following information:

**Perspective:** ${perspectiveText}

**Client's Post/Request:**
---
${clientPost}
---

**My/Our Details (Services, Portfolio, Tone, Experience):**
---
${userDetails}
---

**Your Task:**
Write a personalized and structured proposal that addresses the client's needs directly. The proposal must be divided into the following sections. While creating the content for each section, you MUST adhere to the "Humanization Principles" listed below.

**Proposal Structure:**

1.  **A Professionally-Designed Cover:** A professional and engaging title for the proposal (e.g., "Proposal for a Modern E-commerce Website for [Client Name]").
2.  **A Persuasive Executive Summary:** A persuasive, concise overview. Start with a personalized hook that shows you understand their core problem. Summarize the proposed solution and the key value/outcome for the client.
3.  **Your Strategy:** Detail your approach. Break down how you'll tackle the project. This is where you 'show, not just tell' your expertise.
4.  **About Us/Our Team:** Introduce yourself or your company using the details provided. Weave in a mini-story or relevant experience that builds trust and credibility.
5.  **Deliverables and Timeline:** Clearly list what the client will receive (e.g., wireframes, final code, strategy document) and provide an estimated timeline for each major phase or deliverable.
6.  **Pricing Page:** Create a clear, simple pricing table or section. If specific costs aren't in the user details, create logical service tiers or phases with placeholder prices (e.g., "[Price]"). Focus on the value they receive for the investment.
7.  **Contract and Sign-Off:** Propose a clear, low-pressure next step (the Call-to-Action). Briefly mention terms and provide a simple sign-off area for the client to agree.

**Humanization Principles (Apply these to your writing):**

*   **Personalized Hook:** Start with a genuine opening that references a specific detail from their post. Avoid generic phrases.
*   **Show, Don't Just Tell:** Instead of just listing skills, demonstrate understanding of their problem and how you solve it.
*   **Tell a Mini-Story:** Briefly weave in a relevant success story or experience to build rapport and trust.
*   **Value Proposition, Not a Sales Pitch:** Focus on the benefits for *them*. How will your service make their life easier or their project more successful?
*   **Offer Something Extra:** Provide a small, valuable insight or a helpful question related to their project.
*   **Gentle Call-to-Action (CTA):** End with a low-pressure next step, like "Would you be open to a brief chat next week to explore this?"
*   **Authentic Tone:** Match the tone from the user's details (e.g., friendly, formal, corporate). Avoid buzzwords and jargon.

**Final Output:**
Produce only the proposal text, formatted clearly with headings for each section. Do not include any of your own commentary, introductions, or closings like "Here is the proposal:".
  `;
};

export const generateProposal = async (
  clientPost: string,
  userDetails: string,
  perspective: Perspective
): Promise<string> => {
  try {
    const prompt = buildPrompt(clientPost, userDetails, perspective);

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-pro',
      contents: prompt,
    });

    return response.text;
  } catch (error) {
    console.error("Error generating proposal:", error);
    throw new Error("The AI model failed to generate a response. Please check your connection or API key.");
  }
};
