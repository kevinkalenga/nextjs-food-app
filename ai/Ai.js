"use server";

const { GoogleGenerativeAI } = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY);

export async function runAi(prompt) {
  const model = genAI.getGenerativeModel({
    model: "gemini-3.5-flash-lite",
  });

  const result = await model.generateContent(prompt);

  const response = await result.response;
 console.log("response" ,response)

  const text = response.text();
console.log(" text" , text)


  return text;
}