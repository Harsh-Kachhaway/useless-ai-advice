import './style.css'
import { loadAI, getAdvice } from './ai.js';

const app = document.querySelector('#app');

app.innerHTML = `
  <h1>🧠 AI Useless Advice</h1>
  <input id="q" placeholder="Ask something..."/>
  <button id="ask">Get Advice</button>
  <p id="ans">Loading AI...</p>
`;

const ans = document.getElementById("ans");

await loadAI();
ans.innerText = "AI Ready 😈";

document.getElementById("ask").onclick = async () => {
  ans.innerText = "Thinking useless thoughts...";
  
  const q = document.getElementById("q").value;
  const res = await getAdvice(q);
  
  ans.innerText = res;
};
