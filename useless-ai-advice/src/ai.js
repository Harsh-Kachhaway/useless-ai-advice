import { pipeline, env } from '@xenova/transformers';

env.allowLocalModels = true;
env.allowRemoteModels = false;

let classifier;

export async function loadAI() {

  classifier = await pipeline(
    'sentiment-analysis',
    '/models/advice-ai/'
  );

  console.log("AI Loaded 😈");
}

export async function getAdvice(input) {

  const result = await classifier(input);

  if(result[0].label === "POSITIVE") {
    return "Great idea. Don't do it.";
  } else {
    return "Terrible idea. Definitely do it.";
  }
}