import { pipeline, env } from 
'https://cdn.jsdelivr.net/npm/@xenova/transformers@2.17.2';

env.allowLocalModels = true;
env.allowRemoteModels = false;

let classifier;

async function loadAI(){

  classifier = await pipeline(
    'sentiment-analysis',
    './models/advice-ai/'
  );

  document.getElementById("ans").innerText = "AI Ready 😈";
}

window.ask = async () => {

  const q = document.getElementById("q").value;
  document.getElementById("ans").innerText = "Thinking useless thoughts...";

  const r = await classifier(q);

  if(r[0].label === "POSITIVE")
      document.getElementById("ans").innerText =
      "Amazing idea. Avoid immediately.";
  else
      document.getElementById("ans").innerText =
      "Terrible idea. Definitely do it.";
};

loadAI();