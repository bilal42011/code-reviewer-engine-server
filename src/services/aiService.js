import axios from "axios";

export const runAI = async (prompt) => {
  const apiKey = process.env.OPENAI_API_KEY;
  console.log("api key is: ", apiKey)

  const response = await axios.post(
    "https://api.openai.com/v1/chat/completions",
    {
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }]
    },
    {
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json"
      }
    }
  );

  return response.data.choices[0].message.content;
};
