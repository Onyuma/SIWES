import { useEffect, useRef, useState } from "react";
import Section from "./Section";
import { HfInference } from "@huggingface/inference";
import api from "./api/s";

const Article = () => {
  const [aiResponse, setAiResponse] = useState<string | undefined>("");

  const SYSTEM_PROMPT = `You are a chef ai that receives a list of ingredients from user, 
    use the list to prepare a recipe. Format your response in markdown to be rendered in a webpage.
    `;

  useEffect(() => {
    async function apiRequest(foodItem: string[]) {
      const foodItems = foodItem.join(", ");
      const hf = new HfInference(`${api}`);

      const response = await hf.chatCompletion({
        model: "mistralai/Mixtral-8x7B-Instruct-v0.1",
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          {
            role: "user",
            content: `I have ${foodItems}. Please give me a recipe you would recommand I make!`,
          },
        ],
        max_tokens: 1034,
      });
      const output: string | undefined = response.choices[0].message.content;
      setAiResponse(output);
      const r = await hf.translation({
        inputs:
          "Sure, I'd be happy to help you come up with a recipe using those ingredients! Here's a simple recipe for vegetarian Chili con Carne",
        model: "Helsinki-NLP/opus-mt-en-es",
      });

      console.log(r);
    }
    apiRequest(["bread", "Fish"]).then((e) => {
      console.log(e);
    });
  }, [SYSTEM_PROMPT]);

  return (
    <Section>
      {/* <Heading>This is first heading</Heading> */}
      <Section>{/* <Heading>Second Heading</Heading> */}</Section>
    </Section>
  );
};

export default Article;
