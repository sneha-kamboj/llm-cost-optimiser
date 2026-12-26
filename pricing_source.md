# Pricing Sources

Checked on 23 Dec 2026 from each provider's official pricing page.
All prices are USD per 1 million tokens, standard tier, text only.
Cached-input, batch and long-context rates are not included in v1.

## OpenAI
Source: https://developers.openai.com/api/docs/pricing
- GPT-5.4 mini: input $0.75, output $4.50
- GPT-5.2: input $1.75, output $14.00
Note: older cheap models (GPT-5 mini, GPT-4o mini) are shut down /
deprecated, so they are not used in this tool.

## Anthropic
Source: https://claude.com/pricing
- Claude Haiku 5.5: input $0.10, output $0.50
  (prompts up to 100K tokens; above that $0.50 / $2.50)
- Claude Sonnet 5.6: input $2.00, output $10.00

## Google
Source: https://ai.google.dev/gemini-api/docs/pricing
- Gemini 3.1 Flash-Lite: input $0.25, output $1.50
- Gemini 3.8 Flash: input $0.75, output $3.75
  (promotional price until 31 Dec 2026; doubles from 1 Jan 2027)

## Mistral
Source: https://docs.mistral.ai/inference/pricing
- Mistral Small 4: input $0.15, output $0.60
- Mistral Large 4: input $0.70, output $2.10

## DeepSeek
Source: https://api-docs.deepseek.com/quick_start/pricing/
- DeepSeek Flash: input $0.15, output $0.60 (off-peak)
- DeepSeek V4 Pro: input $0.66, output $1.98 (off-peak)
Note: peak hours (Mon-Fri 01:00-04:00 and 06:00-10:00 UTC)
cost double. This tool shows off-peak and says so.

## Llama
Source: https://llama.meta.com/
Meta does not sell a priced Llama API directly, so Llama prices
depend on the hosting company. Hosted rates used here
(OpenRouter, checked 14 Dec 2026):
- Llama 4 Scout (DeepInfra, standard): input $0.10, output $0.30
- Llama 4 Maverick (Parasail): input $0.35, output $1.00