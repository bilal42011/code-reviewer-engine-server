import { runAI } from "../services/aiService.js";

export const analyzeCode = async (req, res) => {
  try {
    const { code } = req.body;
    
    //system prompt for open-ai model
    const prompt = `
      You are an AI code reviewer. Review the following JavaScript code snippet.
      Provide:
      1. Three concise improvements (for readability, structure, or maintainability)
      2. One positive note about the code
      3. Improved Code snippet with changes you recommended (exactly in format the original code was given)

      Provide your answer strictly as **valid JSON only**—do not include backticks, quotes around the JSON, or any Markdown formatting. Like below:
      {
        "improvements": ["...","...","..."],
        "positive": "...",
        "improvedCode": "..."
      } 

      Code snippet:
      ${code}
    `;

    // Call AI service
    const response = await runAI(prompt);
    
    // If runAI returns raw text, parse it into JSON
    const result = JSON.parse(response);  

    res.json({ success: true, analysis: result });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

export const refactorCode = async (req, res) => {
  try {
    const { code } = req.body;

    const prompt = `
      Refactor the following code and improve readability,
      performance, and best practices. Output *only code*.
      Code:\n${code}
    `;

    const response = await runAI(prompt);

    res.json({ success: true, refactored: response });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};
