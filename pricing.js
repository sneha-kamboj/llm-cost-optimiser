const MODELS = [
  { provider: "OpenAI",    name: "GPT-5.4 mini",          input: 0.75, output: 4.50, tier: "mid" },
  { provider: "OpenAI",    name: "GPT-5.2",               input: 1.75, output: 14.00, tier: "strong" },
  { provider: "Anthropic", name: "Claude Haiku 5.5",      input: 0.10, output: 0.50, tier: "cheap" },
  { provider: "Anthropic", name: "Claude Sonnet 5.6",     input: 2.00, output: 10.00, tier: "strong" },
  { provider: "Google",    name: "Gemini 3.1 Flash-Lite", input: 0.25, output: 1.50, tier: "cheap" },
  { provider: "Google",    name: "Gemini 3.8 Flash",      input: 0.75, output: 3.75, tier: "mid" },
  { provider: "Mistral",   name: "Mistral Small 4",       input: 0.15, output: 0.60, tier: "cheap" },
  { provider: "Mistral",   name: "Mistral Large 4",       input: 0.70, output: 2.10, tier: "mid" },
  { provider: "DeepSeek",  name: "DeepSeek Flash",        input: 0.15, output: 0.60, tier: "cheap" },
  { provider: "DeepSeek",  name: "DeepSeek V4 Pro",       input: 0.66, output: 1.98, tier: "mid" },
  { provider: "Llama",     name: "Llama 4 Scout (hosted)",    input: 0.10, output: 0.30, tier: "cheap" },
  { provider: "Llama",     name: "Llama 4 Maverick (hosted)", input: 0.35, output: 1.00, tier: "mid" },
];
