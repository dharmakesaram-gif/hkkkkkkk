export const config = { runtime: 'edge' };

export const GROQ_MODELS = [
  { id: 'llama-3.3-70b-versatile',   label: 'Llama 3.3 70B',    badge: 'Meta',     color: '#7c3aed' },
  { id: 'llama-3.1-8b-instant',      label: 'Llama 3.1 8B',     badge: 'Fast',     color: '#2563eb' },
  { id: 'mixtral-8x7b-32768',        label: 'Mixtral 8x7B',     badge: 'Mistral',  color: '#059669' },
  { id: 'gemma2-9b-it',              label: 'Gemma 2 9B',       badge: 'Google',   color: '#d97706' },
  { id: 'deepseek-r1-distill-llama-70b', label: 'DeepSeek R1 70B', badge: 'Reasoning', color: '#dc2626' },
  { id: 'qwen-qwq-32b',             label: 'Qwen QwQ 32B',     badge: 'Alibaba',  color: '#0891b2' },
];

export default async function handler(req) {
  return new Response(JSON.stringify({ models: GROQ_MODELS }), {
    headers: {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
    },
  });
}
