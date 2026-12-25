---
title: "Small Singularities Keep Arriving Every Week"
date: 2026-12-25T16:25:00+08:00
description: "I put the 261 LLMs released in 2026 into one table together with their benchmarks. It was a year in which the frontier kept climbing, with things that were still out of reach a month earlier becoming possible again and again, and small SLMs grew even faster."
tags:
  - tech
  - ai
  - llm
image: /images/posts/llm-2026-benchmarks/hero.png
imageAlt: "A pencil drawing on cream paper. At a wooden workbench, a small robot and a craftsperson look at a small pocket-sized device, from which pencil-drawn waves rise into an ascending stream of cubes, stars and sparkles. No text."
lang: en
---
As 2026 comes to an end, I wanted to look back at the LLMs released this year. Gathering the LLMs released in 2026 from the public data of Artificial Analysis, Epoch AI and LMArena, I found 261 of them. They come from 52 providers, with release dates from January 4 to December 22. 140 are open weights and 121 are proprietary. I put them together with their benchmarks in one table, which sits later in this post.

Looking back over the year with them lined up, my biggest impression is that the growth was simply amazing. It was a repetition of things that were still "probably not possible yet" a month earlier becoming possible.

## What Was Still Out of Reach a Month Earlier Became Possible

One overall metric that can be compared across the whole year is Artificial Analysis's AA Progress Index (an overall index that uses item response theory to put results from benchmarks that differ by period onto the same scale). Following the highest value of this index among models released in 2026, at the end of January it was 269.7, from Kimi K2.5 released on January 27. On February 5, GPT-5.3 Codex raised it to 300.7. After that the record kept being updated: GPT-5.5 reached 320 on April 23, Claude Opus 5 reached 334.7 on July 24, Claude Opus 5.5 reached 353.9 on September 22, and Claude Fable 5.2 reached 366.4 on November 9. GPT-6.3 Astra reached 368.9 on December 11.

Even clearer is Terminal-Bench 4.1 (an evaluation of agents doing tasks on a terminal). Claude Sonnet 4.6 scored 2.5% on February 17, and even Gemini 3.1 Pro Preview scored only 4.0% on February 19. That rose to 16.2% with GPT-5.5 on April 23, 41.9% with Claude Fable 5 on June 9, and 66.2% with Claude Sonnet 5.5 on September 28, and reached 73.7% with Claude Opus 5.6 on December 21. Tasks that were almost never solved in early spring were being solved more than 70% of the time by the end of the year.

On Humanity's Last Exam (HLE, a benchmark of expert-level hard questions), the highest score at the end of January was Kimi K2.5's 30.7%, but Claude Fable 5.2 reached 74.3% on November 9. What was out of reach a month earlier was reached the next month. That was the feeling all year.

## Small SLMs Grew Even Faster

And small SLMs (small language models that can run on a phone or a PC) grew at an even more amazing speed. It was in the last few months that phones and everyday Macs started showing surprising performance.

Nanbeige4.3-3B, released on December 10, is an open-weights model with 4.17B parameters, and its AA Progress Index is 280.9. Nanbeige4.1-3B (3.93B) from the same Nanbeige, released on February 11, scored 181.1, so it grew by nearly 100 in about ten months. And 280.9 is higher than the 280.0 of GLM-5, a 744B model released on February 11, and the 269.7 of Kimi K2.5, a 1000B model released on January 27. A level where huge open models stood at the start of the year was reached by a 4B-class model by the end of the year.

The same thing is happening at a size that can run on a Mac. Muse Glimmer 1.5 from December 18 is a 30B open-weights model with an AA Progress Index of 323.4. Muse Glimmer, the same 30B size released on August 10, scored 268.0, so it went up 55 points in about four months. 323.4 is higher than the 320 of GPT-5.5 from April 23 and close to the 334.7 of Claude Opus 5 from July 24. Qwen3.8 27B (27B) from August 14 also scored 298.3, slightly above the 295.0 of Claude Opus 4.6 from February 5.

Models in the 1B range grew too. LFM2.5-1.2B-Thinking (1.17B) from January 20 scored 140.2, while LFM3-1.7B (1.73B) from October 27 scored 229.8.

## All 261 LLMs Released in 2026

From here is the table of all 261 models released this year. You can search by model name or provider, and filter by provider and by weights (open weights or proprietary). Click a column heading to sort by that column.

<div id="llm2026" class="llm2026" data-src="/data/llm-2026-models.json" data-lang="en">
<p class="llm2026__status">Loading the table. If it does not appear, open "View all 261 models as text" below.</p>
</div>
<script src="/js/llm-2026-table.js" defer></script>

<p class="llm2026-note">Scores are the published values from each source, and cells with no score found are left as "—". Nothing is estimated or interpolated. When a model has several settings, such as reasoning effort, the highest score among that model's settings is used. Because the evaluator and settings differ by benchmark, please compare within the same column rather than across columns. GPQA Diamond can differ by a few points between Artificial Analysis and Epoch AI even for the same model, so they are kept as separate columns. The data is also available as <a href="/data/llm-2026-models.csv">CSV</a> and <a href="/data/llm-2026-models.json">JSON</a>.</p>

<details class="llm2026-all">
<summary>View all 261 models as text</summary>

| Model | Provider | Release date | Weights | Parameters (B) | AA Progress Index | GPQA Diamond (AA) % | GPQA Diamond (Epoch) % | HLE % | HLE-Diamond % | Terminal-Bench 4.1 % | SciCode % | OTIS Mock AIME % | SimpleQA Verified % | ARC-AGI-2 % | Epoch Capabilities Index | LMArena Text |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Falcon-H1R-7B | TII UAE | 2026-01-04 | Open | 7 | 205 | 66.1 | — | 11 | — | — | — | — | — | — | — | — |
| LFM2.5-1.2B-Instruct | Liquid AI | 2026-01-05 | Open | 1.17 | 132.9 | 32.6 | — | 6.7 | — | — | — | — | — | — | — | — |
| LFM2.5-VL-1.6B | Liquid AI | 2026-01-05 | Open | 1.6 | 120.3 | 28.9 | — | 5.1 | — | — | — | — | — | — | — | — |
| Olmo 3.1 32B Instruct | Allen Institute for AI | 2026-01-13 | Open | 32.2 | 161.4 | 53.9 | — | 5 | — | — | — | — | — | — | — | 1329.5 |
| GLM-4.7-Flash | Z.ai (Zhipu) | 2026-01-19 | Open | 31.2 | 227.6 | 58.1 | — | 7.6 | — | — | — | — | — | — | — | 1364.6 |
| LFM2.5-1.2B-Thinking | Liquid AI | 2026-01-20 | Open | 1.17 | 140.2 | 33.9 | — | 6.2 | — | — | — | — | — | — | — | — |
| Step3 VL 10B | StepFun | 2026-01-20 | Open | 10.2 | 186.5 | 69 | — | 10.8 | — | — | — | — | — | — | — | — |
| Qwen3 Max Thinking | Alibaba | 2026-01-26 | Proprietary | — | 264.5 | 86.1 | — | 28 | — | — | — | — | — | — | — | — |
| Kimi K2.5 | Moonshot AI (Kimi) | 2026-01-27 | Open | 1000 | 269.7 | 87.9 | 87.6 | 30.7 | — | — | — | 92.2 | 34.3 | 11.8 | 148.5 | 1449.2 |
| Solar Pro 3 | Upstage | 2026-01-27 | Proprietary | 102 | 215.2 | 72.4 | — | 10.3 | — | 0 | 25.5 | — | — | — | — | — |
| LongCat Flash Lite | Meituan (LongCat) | 2026-01-28 | Open | 68.5 | 207.4 | 63.6 | — | 5.8 | — | — | — | — | — | — | — | — |
| Step 3.5 Flash | StepFun | 2026-02-02 | Open | 196 | 256.1 | 83.1 | — | 21.1 | — | — | — | — | — | — | — | 1392.5 |
| Qwen3 Coder Next | Alibaba | 2026-02-03 | Open | 79.7 | 227.3 | 73.7 | — | 10.1 | 4.3 | 0 | 36.2 | — | — | — | — | — |
| Claude Opus 4.6 | Anthropic | 2026-02-05 | Proprietary | — | 295 | 89.6 | 90.5 | 39.9 | — | — | — | 94.4 | 47 | 69.2 | 156 | 1502.8 |
| GPT-5.3 Codex | OpenAI | 2026-02-05 | Proprietary | — | 300.7 | 91.5 | — | 42.5 | — | — | — | — | — | — | — | — |
| Gemini 3 Deep Think | Google DeepMind | 2026-02-05 | Proprietary | — | — | — | — | — | — | — | — | — | — | 84.6 | — | — |
| Tri-21B-Think | Trillion Labs | 2026-02-10 | Open | 21 | 195 | 60.1 | — | 5.9 | — | — | — | — | — | — | — | — |
| Tri-21B-think Preview | Trillion Labs | 2026-02-10 | Open | 21 | 197.8 | 53.8 | — | 5.8 | — | — | — | — | — | — | — | — |
| GLM-5 | Z.ai (Zhipu) | 2026-02-11 | Open | 744 | 280 | 82 | 87.8 | 29.3 | — | — | — | 80 | — | 4.9 | 146.3 | 1457.1 |
| Nanbeige4.1-3B | Nanbeige | 2026-02-11 | Open | 3.93 | 181.1 | 84.9 | — | 10.9 | — | — | — | — | — | — | — | — |
| MiniMax-M2.5 | MiniMax | 2026-02-12 | Open | 230 | 265.4 | 84.8 | — | 20.5 | — | — | — | — | — | 4.9 | 145.7 | 1390.7 |
| Doubao Seed 2.0 Pro | ByteDance | 2026-02-14 | Proprietary | — | — | — | 88.2 | — | — | — | — | 93.9 | 39.4 | — | 149.8 | 1456.9 |
| Qwen3.5 397B A17B | Alibaba | 2026-02-16 | Open | 397 | 271.4 | 89.3 | 86.4 | 29 | 12.4 | 0 | 44.8 | 88.9 | — | — | 147.6 | 1441.3 |
| Qwen3.5 Plus | Alibaba | 2026-02-16 | Proprietary | — | — | — | 84.8 | — | — | — | — | 86.7 | 25.4 | — | 146.9 | — |
| Claude Sonnet 4.6 | Anthropic | 2026-02-17 | Proprietary | — | 291.7 | 87.5 | 87.4 | 33.6 | — | 2.5 | 50.1 | 85.8 | 35.5 | 60.4 | 151.9 | 1472.1 |
| Tiny Aya Global | Cohere | 2026-02-17 | Open | 3.35 | 109.7 | 30.5 | — | 5.2 | — | — | — | — | — | — | — | — |
| Gemini 3.1 Pro Preview | Google DeepMind | 2026-02-19 | Proprietary | — | 298.9 | 94.1 | 94.4 | 47 | 31.4 | 4 | 58.7 | 95.6 | 73.5 | 77.1 | 155.8 | 1486.9 |
| Mercury 2 | Inception | 2026-02-20 | Proprietary | — | 236 | 77 | — | 17.1 | — | 0 | 37.7 | — | — | — | — | 1342.9 |
| Qwen3.5 122B A10B | Alibaba | 2026-02-24 | Open | 125 | 261.3 | 85.7 | — | 25.2 | 7.3 | 0 | 39.7 | — | — | — | — | 1416.6 |
| Qwen3.5 27B | Alibaba | 2026-02-24 | Open | 27.8 | 266.8 | 85.8 | — | 23.9 | — | — | — | — | — | — | — | 1408.8 |
| Qwen3.5 35B A3B | Alibaba | 2026-02-24 | Open | 36 | 245.2 | 84.5 | 83.5 | 21 | — | — | — | 70 | — | — | 143.9 | 1394 |
| LFM2 24B A2B | Liquid AI | 2026-02-25 | Open | 23.8 | 152.2 | 47.4 | — | 4.2 | — | — | — | — | — | — | — | — |
| Qwen3.5 Flash | Alibaba | 2026-02-25 | Proprietary | — | — | — | 82.3 | — | — | — | — | 84.4 | 20.3 | — | 144.1 | — |
| Qwen3.5 0.8B | Alibaba | 2026-03-02 | Open | 0.873 | 141.6 | 23.6 | — | 5.1 | — | — | — | — | — | — | — | — |
| Qwen3.5 2B | Alibaba | 2026-03-02 | Open | 2.27 | 177.9 | 45.6 | — | 5 | — | — | — | — | — | — | — | — |
| Qwen3.5 4B | Alibaba | 2026-03-02 | Open | 4.66 | 231.1 | 77.1 | — | 9.9 | — | — | — | 55.8 | — | — | — | — |
| Qwen3.5 9B | Alibaba | 2026-03-02 | Open | 9.65 | 239.5 | 80.6 | 79 | 14.9 | 4.8 | 0.5 | 29.5 | 61.7 | — | — | 139.4 | — |
| Gemini 3.1 Flash-Lite | Google DeepMind | 2026-03-03 | Proprietary | — | 245.7 | 82.2 | 81.8 | 17.2 | 9 | 0.5 | 43.4 | 80 | — | — | 144.2 | 1432.9 |
| GPT-5.4 | OpenAI | 2026-03-05 | Proprietary | — | 309.1 | 92 | 93.3 | 43.7 | — | — | — | 97.8 | 45.1 | 74 | 157.7 | 1474.9 |
| GPT-5.4 Pro | OpenAI | 2026-03-05 | Proprietary | — | — | — | 94.6 | — | — | — | — | — | 46.3 | 83.3 | 160.3 | — |
| Sarvam 105B | Sarvam | 2026-03-06 | Open | 106 | 191.8 | 73.8 | — | 11 | — | — | — | — | — | — | — | — |
| Sarvam 30B | Sarvam | 2026-03-06 | Open | 32.2 | 172.2 | 63.3 | — | 7.5 | — | — | — | — | — | — | — | — |
| Grok 4.20 0309 | xAI (SpaceXAI) | 2026-03-10 | Proprietary | — | 276.1 | 88.5 | 89.3 | 32.4 | — | — | — | 92.2 | 30.2 | 65.1 | 151.7 | 1475 |
| Nemotron 3 Super 120B A12B | NVIDIA | 2026-03-11 | Open | 120.6 | 233.1 | 80 | — | 20.8 | 4.9 | 0 | 36.2 | — | — | — | — | 1359.9 |
| GLM-5-Turbo | Z.ai (Zhipu) | 2026-03-15 | Proprietary | — | 276.5 | 84.7 | — | 27.8 | — | — | — | — | — | — | — | — |
| Mistral Small 4 | Mistral | 2026-03-16 | Open | 119 | 220.5 | 76.9 | — | 9.9 | 4.4 | 0 | 38.8 | — | — | — | — | — |
| NVIDIA Nemotron 3 Nano 4B | NVIDIA | 2026-03-16 | Open | 3.97 | 177.4 | 51.3 | — | 4.9 | 2.8 | 0 | 16.1 | — | — | — | — | — |
| GPT-5.4 mini | OpenAI | 2026-03-17 | Proprietary | — | 286.5 | 87.5 | 86.9 | 28.1 | — | 2 | 52.1 | 88.9 | 29.4 | 18.9 | 149.2 | 1447.4 |
| GPT-5.4 nano | OpenAI | 2026-03-17 | Proprietary | — | 269.1 | 81.7 | 78.5 | 28.3 | — | 0.5 | 47.2 | 87.8 | 11.7 | 5.7 | 146.6 | 1401.1 |
| MiMo-V2-Pro | Xiaomi | 2026-03-18 | Proprietary | — | 278.2 | 87 | — | 30.4 | — | — | — | — | — | — | — | 1447.8 |
| MiniMax-M2.7 | MiniMax | 2026-03-18 | Open | 230 | 271.4 | 87.4 | — | 29.6 | — | 0 | 50.1 | — | — | — | — | 1414.6 |
| MiMo-V2-Omni | Xiaomi | 2026-03-19 | Proprietary | — | 263.4 | 82.8 | — | 22.1 | — | — | — | — | — | — | — | 1430.2 |
| Nemotron Cascade 2 30B A3B | NVIDIA | 2026-03-19 | Open | 31.6 | 226.1 | 75.8 | — | 12 | — | — | — | — | — | — | — | — |
| KAT Coder Pro V2 | KwaiKAT | 2026-03-27 | Proprietary | — | 269.4 | 85.5 | — | 16.1 | — | — | — | — | — | — | — | — |
| MiMo-V2-Omni-0327 | Xiaomi | 2026-03-27 | Proprietary | — | 268.4 | 85.5 | — | 22.6 | — | — | — | — | — | — | — | — |
| Qwen3.5 Omni Flash | Alibaba | 2026-03-30 | Proprietary | — | 223.8 | 74.2 | — | 7.6 | — | — | — | — | — | — | — | — |
| Qwen3.5 Omni Plus | Alibaba | 2026-03-30 | Proprietary | — | 249.1 | 82.6 | — | 14.9 | — | — | — | — | — | — | — | — |
| GLM 5V Turbo | Z.ai (Zhipu) | 2026-04-01 | Proprietary | — | 264.1 | 80.9 | — | 17.1 | — | — | — | — | — | — | — | — |
| Trinity Large Thinking | Arcee AI | 2026-04-01 | Open | 399 | 229.6 | 75.2 | — | 15.8 | 6 | 0.5 | 40.6 | — | — | — | — | 1366.9 |
| Gemma 4 26B A4B | Google DeepMind | 2026-04-02 | Open | 25.2 | 243.2 | 79.2 | 73.2 | 19.3 | 6.2 | 0 | 40 | 82.2 | — | — | 141.2 | 1438 |
| Gemma 4 31B | Google DeepMind | 2026-04-02 | Open | 30.7 | 252.9 | 85.7 | 86.6 | 23.6 | 7.2 | 0 | 45.5 | 84.4 | 10.9 | — | 145.8 | 1452.4 |
| Gemma 4 E2B | Google DeepMind | 2026-04-02 | Open | 5.1 | 165.9 | 43.3 | — | 4.8 | — | — | — | — | — | — | — | — |
| Qwen3.6 Plus | Alibaba | 2026-04-02 | Proprietary | — | 282.4 | 88.2 | 88.4 | 27.8 | — | — | — | 93.3 | 44.1 | — | 148.6 | 1442.9 |
| Step 3.5 Flash 2603 | StepFun | 2026-04-02 | Proprietary | — | 259.8 | 82.6 | — | 24.5 | — | — | — | — | — | — | — | — |
| Gemma 4 E4B | Google DeepMind | 2026-04-03 | Open | 8 | 187.6 | 57.6 | — | 4.8 | 3.7 | 0 | 24.4 | — | — | — | — | — |
| GLM-5.1 | Z.ai (Zhipu) | 2026-04-07 | Open | 744 | 284.7 | 86.8 | 89.9 | 30.1 | — | 2 | 44.8 | 93.3 | 34 | — | 150.3 | 1465.3 |
| Grok 4.20 0309 v2 | xAI (SpaceXAI) | 2026-04-07 | Proprietary | — | 281.2 | 91.1 | — | 34.5 | — | — | — | — | — | — | — | — |
| Muse Spark | Meta | 2026-04-08 | Proprietary | — | 289.3 | 88.4 | 89.8 | 40.7 | — | — | — | 88.9 | — | — | 151.9 | 1489.6 |
| EXAONE 4.5 33B | LG AI Research | 2026-04-09 | Open | 34.4 | 231.9 | 79.4 | — | 12.9 | — | — | — | — | — | — | — | — |
| JT-MINI | China Mobile | 2026-04-15 | Proprietary | — | 208.7 | 67.6 | — | 6.4 | — | — | — | — | — | — | — | — |
| Claude Opus 4.7 | Anthropic | 2026-04-16 | Proprietary | — | 311.3 | 91.4 | 90.2 | 42.3 | — | — | — | 97.8 | 51.7 | 75.8 | 156.9 | 1501.2 |
| Qwen3.6 35B A3B | Alibaba | 2026-04-16 | Open | 36 | 260.1 | 84.1 | 84.8 | 22.2 | 6.9 | 0 | 36.6 | 86.7 | — | — | 143.9 | — |
| Kimi K2.6 | Moonshot AI (Kimi) | 2026-04-20 | Open | 1000 | 283.8 | 91.1 | 90.8 | 37.5 | — | 1 | 51.5 | 96.1 | 34.9 | — | 151.5 | 1461.5 |
| Qwen3.6 Max Preview | Alibaba | 2026-04-20 | Proprietary | — | 296.1 | 88.8 | 87.4 | 30.8 | — | — | — | 91.1 | 52 | — | 149.2 | 1459.6 |
| Ling 2.6 Flash | Ant Group (InclusionAI) | 2026-04-21 | Open | 107 | 215.4 | 59.3 | — | 6.3 | — | — | — | — | — | — | — | — |
| MiMo-V2.5 | Xiaomi | 2026-04-22 | Open | 310 | 273.9 | 84.9 | — | 27.2 | — | 0 | 43.9 | — | — | — | — | 1434.1 |
| MiMo-V2.5-Pro | Xiaomi | 2026-04-22 | Open | 1023 | 280.4 | 86.6 | — | 35.7 | — | 0 | 50.6 | — | — | — | — | 1466.1 |
| Qwen3.6 27B | Alibaba | 2026-04-22 | Open | 27.8 | 270.8 | 84.2 | 85.9 | 23.1 | — | 0 | 42.8 | 91.1 | — | — | 146.7 | — |
| GPT-5.5 | OpenAI | 2026-04-23 | Proprietary | — | 320 | 93.5 | 94 | 45.8 | — | 16.2 | 56.1 | 100 | 63 | 85 | 160.2 | 1481.3 |
| GPT-5.5 Pro | OpenAI | 2026-04-23 | Proprietary | — | — | — | 93.9 | — | — | — | — | 100 | — | 84.6 | 163 | — |
| Hy3-preview | Tencent | 2026-04-23 | Open | 295 | 266.7 | 86.7 | — | 27.8 | — | — | — | — | — | — | — | 1408.8 |
| Ling-2.6-1T | Ant Group (InclusionAI) | 2026-04-23 | Open | 1026 | 237.6 | 75.2 | — | 8.7 | — | — | — | — | — | — | — | — |
| DeepSeek V4 Flash 0420 | DeepSeek | 2026-04-24 | Open | 284 | 283.2 | 89.4 | — | 34.8 | — | 3 | 45.3 | — | — | — | 146.7 | 1439 |
| DeepSeek V4 Pro 0424 | DeepSeek | 2026-04-24 | Open | 1600 | 291.5 | 90.5 | 90.9 | 37.5 | — | 14.1 | 50.8 | 96.7 | 47 | — | 149.9 | 1458.3 |
| Qwen3.6 Flash | Alibaba | 2026-04-27 | Proprietary | — | — | — | 83.3 | — | — | — | — | 84.4 | 15.9 | — | 144 | — |
| Doubao Seed 2.0 Lite (Apr 2026) | ByteDance | 2026-04-28 | Proprietary | — | — | — | 88.1 | — | — | — | — | 91.1 | 31.5 | — | 149.2 | — |
| Granite 4.1 30B | IBM | 2026-04-29 | Open | 30 | 177.5 | 48.1 | — | 4.1 | — | — | — | — | — | — | — | — |
| Granite 4.1 3B | IBM | 2026-04-29 | Open | 3 | 142.8 | 31.4 | — | 3.4 | — | — | — | — | — | — | — | — |
| Granite 4.1 8B | IBM | 2026-04-29 | Open | 8 | 163.3 | 43.3 | — | 3.8 | — | — | — | — | — | — | — | 1304.3 |
| Mistral Medium 3.5 | Mistral | 2026-04-29 | Open | 128 | 255.1 | 74.8 | — | 13.8 | 4.7 | 0 | 40.2 | — | — | — | 139.6 | 1426 |
| Nemotron 3 Nano Omni 30B A3B Reasoning | NVIDIA | 2026-04-29 | Open | 30 | 197.6 | 46.9 | — | 4.8 | — | — | — | — | — | — | — | — |
| Grok 4.3 | xAI (SpaceXAI) | 2026-04-30 | Proprietary | — | 276.8 | 90.1 | 88.8 | 37.2 | — | 0 | 48.3 | 93.3 | 33.2 | — | 149.6 | 1441.6 |
| GPT-5.5 Instant (May 2026) | OpenAI | 2026-05-05 | Proprietary | — | 265.9 | 84.6 | 82.5 | 21.6 | — | — | — | 68.1 | — | — | — | 1473.5 |
| Ring-2.6-1T | Ant Group (InclusionAI) | 2026-05-08 | Open | 1000 | 254 | 85.7 | — | 21.6 | — | 0.5 | 45 | — | — | — | — | — |
| ERNIE 5.1 | Baidu | 2026-05-09 | Proprietary | — | — | — | — | — | — | — | — | — | — | — | — | 1467 |
| MiniCPM-V 4.6 1.3B | OpenBMB | 2026-05-11 | Open | 1.3 | 157.1 | 30.5 | — | 5.1 | — | — | — | — | — | — | — | — |
| JT-35B-Flash | China Mobile | 2026-05-14 | Proprietary | 35 | 246.3 | 82.9 | — | 6.4 | — | — | — | — | — | — | — | — |
| Gemini 3.5 Flash | Google DeepMind | 2026-05-19 | Proprietary | — | 304.4 | 92.2 | 92.8 | 42.7 | — | 6.6 | 53.9 | 95.6 | 66.2 | 72.1 | 154.9 | 1478.1 |
| Qwen3.7 Max | Alibaba | 2026-05-19 | Proprietary | — | 292.1 | 92.3 | 90.9 | 40.5 | — | 1 | 49.5 | 95.6 | 55.8 | — | 154.4 | 1473.3 |
| Command A+ | Cohere | 2026-05-20 | Open | 218 | 235.9 | 76.1 | — | 12 | 5.1 | 0.5 | 38.5 | — | — | — | — | — |
| MiniCPM5-1B | OpenBMB | 2026-05-25 | Open | 1 | 168.9 | 27.8 | — | 6.5 | — | — | — | — | — | — | — | — |
| HyperNova 60B 2605 | Multiverse Computing | 2026-05-26 | Open | 58.7 | 225 | 73.3 | — | 16.6 | — | 0 | — | — | — | — | — | — |
| Claude Opus 4.8 | Anthropic | 2026-05-28 | Proprietary | — | 317.3 | 92 | 91 | 48.7 | — | 21.7 | 54.4 | 98.3 | 53 | 72.1 | 159.6 | 1482.1 |
| LFM2.5-8B-A1B | Liquid AI | 2026-05-28 | Open | 8.3 | 168.9 | 51.3 | — | 6.9 | — | — | — | — | — | — | — | — |
| Step 3.7 Flash | StepFun | 2026-05-29 | Open | 198 | 263.5 | 80.9 | — | 21.4 | — | — | 43.9 | — | — | — | — | — |
| MiniMax-M3 | MiniMax | 2026-06-01 | Open | 428 | 292.1 | 92.9 | 90.9 | 39 | 16 | 2 | 47.1 | 71.1 | — | — | 148.8 | 1431.8 |
| Qwen3.7 Plus | Alibaba | 2026-06-01 | Proprietary | — | 282.8 | 90 | 87.9 | 35.6 | 13.9 | 1 | 46.1 | 93.3 | — | — | 147.6 | 1455 |
| Nex-N2-Pro | Shanghai Innovation Institute | 2026-06-02 | Open | 397 | 283 | 89.2 | — | 33.7 | — | — | 43.3 | — | — | — | — | — |
| Gemma 4 12B | Google DeepMind | 2026-06-03 | Open | 12 | 232.1 | 75.3 | — | 15.7 | 5.2 | 0 | — | — | — | — | — | — |
| Nemotron 3 Ultra 550B A55B | NVIDIA | 2026-06-04 | Open | 550 | 270.7 | 86.7 | 85.4 | 28.4 | 8.5 | 0.5 | 40.3 | 86.7 | — | — | 146.8 | 1426.5 |
| Claude Fable 5 | Anthropic | 2026-06-09 | Proprietary | — | 330.1 | 92.6 | 93.9 | 55.5 | — | 41.9 | 61 | 100 | 70.7 | 89.2 | 163.6 | 1504 |
| North Mini Code | Cohere | 2026-06-09 | Open | 30 | 226.4 | 75.7 | — | 11.1 | 4.2 | 0 | 38.8 | — | — | — | — | — |
| DiffusionGemma 26B A4B | Google DeepMind | 2026-06-10 | Open | 25.2 | 207.2 | 66.9 | — | 10.8 | — | — | — | — | — | — | — | — |
| Kimi K2.7 Code | Moonshot AI (Kimi) | 2026-06-12 | Open | 1000 | 286.5 | 89.6 | 87.9 | 35 | 14.8 | 1 | 47.8 | 95.6 | 36.5 | — | 151 | — |
| GLM-5.2 | Z.ai (Zhipu) | 2026-06-16 | Open | 753 | 300.6 | 89.5 | 91.9 | 41.1 | 17.7 | 1 | 51.2 | 86.4 | 34.2 | 22.8 | 153 | 1475.4 |
| Grok Build 0.1 0616 | xAI (SpaceXAI) | 2026-06-16 | Proprietary | — | 279.5 | 89.5 | — | 38.3 | — | — | — | — | — | — | — | — |
| Doubao Seed 2.1 Pro | ByteDance | 2026-06-23 | Proprietary | — | — | — | 89.3 | — | — | — | — | 95.6 | 44.7 | — | — | — |
| Doubao Seed 2.1 Turbo | ByteDance | 2026-06-23 | Proprietary | — | — | — | 89.6 | — | — | — | — | 96.1 | 29.7 | — | — | — |
| GPT-5.5 Instant (June 2026) | OpenAI | 2026-06-25 | Proprietary | — | 279.5 | 82.3 | — | 19.9 | 14.6 | 12.6 | 52.5 | — | — | — | — | — |
| LongCat 2.0 | Meituan (LongCat) | 2026-06-29 | Open | 1600 | 257.7 | 78 | — | 33.7 | 11.5 | 0 | 36.3 | — | — | — | — | — |
| Claude Sonnet 5 | Anthropic | 2026-06-30 | Proprietary | — | 310.5 | 91.1 | 90.5 | 41.3 | — | 14.6 | 54.3 | 94.7 | 33.7 | — | 156.7 | 1460.9 |
| Hy3 | Tencent | 2026-07-06 | Open | 299 | 283.5 | 89.7 | — | 33.5 | 11.6 | 0.5 | 48.6 | — | — | — | — | 1456.4 |
| Grok 4.5 | xAI (SpaceXAI) | 2026-07-08 | Proprietary | — | 311.2 | 93.1 | 93.4 | 42.7 | — | 10.6 | 55 | 97.8 | 48.3 | 52.6 | 154.7 | 1465.5 |
| GPT-5.6 Luna | OpenAI | 2026-07-09 | Proprietary | — | 311 | 91.1 | 91.6 | 39.5 | 20.9 | 11.6 | 53.6 | 98.3 | 41 | 59.5 | 156.7 | 1453.4 |
| GPT-5.6 Sol | OpenAI | 2026-07-09 | Proprietary | — | 331.7 | 94.1 | 93.5 | 49.5 | — | 39.9 | 57.8 | 100 | 69.7 | 92.5 | 162.9 | 1485.4 |
| GPT-5.6 Terra | OpenAI | 2026-07-09 | Proprietary | — | 323.7 | 92.5 | 93.3 | 42.9 | 28.8 | 34.3 | 55 | 99.7 | 43.2 | 82.5 | 160.6 | 1468.4 |
| JT-4.1 Flash 236B A21B 0709 | China Mobile | 2026-07-09 | Proprietary | 236 | 299.8 | 84.5 | — | 43.6 | — | 3 | 52 | — | — | — | — | — |
| Muse Spark 1.1 | Meta | 2026-07-09 | Proprietary | — | 302.8 | 89.8 | — | 46.2 | — | 5.6 | 58.8 | — | 57.8 | — | 154.6 | 1491.3 |
| Motif 3 (Beta) | Motif Technologies | 2026-07-14 | Proprietary | 314 | 289.4 | 86.9 | — | 40.4 | — | — | — | — | — | — | — | — |
| Inkling | Thinking Machines | 2026-07-15 | Open | 975 | 281.6 | 87.2 | 88.3 | 31.9 | 10.6 | 1.5 | 47 | 88.9 | 40.3 | 36.5 | 147.9 | 1442.4 |
| Kimi K3 | Moonshot AI (Kimi) | 2026-07-16 | Open | 2800 | 319.7 | 93.5 | 93.1 | 46.9 | 26.9 | 12.6 | 59.5 | 97.2 | 50.6 | 60.4 | 158.4 | 1487.8 |
| Gemini 3.5 Flash-Lite | Google DeepMind | 2026-07-21 | Proprietary | — | 272.9 | 83.8 | 83.3 | 18.8 | 9.9 | 1 | 41.3 | 71.1 | — | 10.3 | 145.5 | 1455.3 |
| Gemini 3.6 Flash | Google DeepMind | 2026-07-21 | Proprietary | — | 304.5 | 92.8 | 94.1 | 40.8 | — | 7.1 | 53.4 | 94.2 | 66.2 | 60.4 | 154.8 | 1482.5 |
| G9v3-3B | AI9Stars | 2026-07-23 | Open | 3 | 191 | 43.8 | — | 4.5 | — | — | — | — | — | — | — | — |
| Celeris-1 | Celeris | 2026-07-24 | Proprietary | — | 196.6 | 63.1 | — | 6.8 | 5.7 | 0 | 21.6 | — | — | — | — | — |
| Claude Opus 5 | Anthropic | 2026-07-24 | Proprietary | — | 334.7 | 93.7 | 93.9 | 54.9 | 44.8 | 49 | 56.4 | 98.9 | 59.9 | 90.4 | 164.3 | 1489.7 |
| Qwen3.7 Flash | Alibaba | 2026-07-27 | Proprietary | — | — | — | 82.3 | — | — | — | — | 86.7 | — | — | 144.4 | — |
| Inkling Small | Thinking Machines | 2026-07-30 | Open | 266 | 282.2 | 89.5 | 88.5 | 33.3 | 12.1 | 1 | 49.7 | 90 | 19.1 | 40.1 | 150.5 | 1405.5 |
| DeepSeek V4 Flash 0731 | DeepSeek | 2026-07-31 | Open | 284 | 307.7 | 90.8 | 91 | 38.6 | — | 12.1 | 50.3 | 94.4 | 33.6 | 61.4 | 154.1 | 1435.7 |
| Qwen3.8 Max | Alibaba | 2026-08-03 | Proprietary | — | 319 | 92.7 | 92.7 | 43 | — | 19.2 | 53.2 | 99.4 | 45.8 | — | 157.4 | 1484.9 |
| LFM2.5-2.6B | Liquid AI | 2026-08-04 | Open | 2.7 | 172.4 | 55.8 | — | 6.2 | — | — | 14.4 | — | — | — | — | — |
| Ling 3.0 Flash | Ant Group (InclusionAI) | 2026-08-04 | Open | 124 | 265.6 | 85.5 | — | 23.7 | 7.2 | 0 | 42 | — | — | — | — | — |
| Muse Spark 1.2 | Meta | 2026-08-05 | Proprietary | — | 307.5 | 90.4 | — | 45.5 | — | 6.1 | 57.4 | — | 60.3 | — | 154.7 | 1493.8 |
| Ling 3.0 Tiny | Ant Group (InclusionAI) | 2026-08-06 | Open | 7.9 | 236.2 | 73.4 | — | 9.3 | — | 0 | 24.2 | — | — | — | — | — |
| Solar Pro 4 | Upstage | 2026-08-06 | Proprietary | — | 277.7 | 89.1 | — | 29.8 | 4.7 | 0 | 48 | — | — | — | — | 1386.9 |
| Muse Glimmer | Meta | 2026-08-10 | Open | 30 | 268 | 83.5 | — | 22 | 9.1 | 0.5 | 44.9 | — | — | — | — | 1425.4 |
| Quasar 438B | Multiverse Computing | 2026-08-10 | Proprietary | 438 | 281.4 | 73.2 | — | 18.7 | 13.1 | 1 | 48.1 | — | — | — | — | — |
| Nemotron 3.5 Lightning | NVIDIA | 2026-08-11 | Open | 31.6 | 230.8 | 74.3 | — | 10.6 | 4.5 | 0.5 | 32.1 | — | — | — | — | 1351.6 |
| A.X-K2 | SK Telecom | 2026-08-12 | Open | 692 | 260.8 | 85.7 | — | 29.6 | 8.7 | 0 | 41 | — | — | — | — | — |
| Grok 4.6 | xAI (SpaceXAI) | 2026-08-12 | Proprietary | — | 320.6 | 94.9 | 94 | 44.1 | 21.5 | 21.2 | 56.5 | 99.2 | 49.3 | 67.1 | 157.6 | 1456.6 |
| K-EXAONE 2.0 | LG AI Research | 2026-08-12 | Open | 750 | 251.1 | 82.9 | — | 18.6 | 5.7 | 0 | 42 | — | — | — | — | — |
| Motif 3 | Motif Technologies | 2026-08-12 | Open | 314 | 291.2 | 83.4 | — | 37 | — | — | 42.2 | — | — | — | — | — |
| Qwen3.8 2.4T A95B | Alibaba | 2026-08-12 | Open | 2400 | 315.4 | 93.5 | — | 42.4 | 20.1 | 11.1 | 54.1 | — | — | — | — | — |
| Solar Open2 250B | Upstage | 2026-08-12 | Open | 250 | 270.7 | 85.7 | — | 28.5 | — | — | 48 | — | — | — | — | — |
| DeepSeek V4 Pro 0813 | DeepSeek | 2026-08-13 | Open | 1600 | 309 | 92.8 | 91.7 | 41.5 | 20.5 | 14.1 | 51.7 | 98.6 | 52.9 | 61.3 | 155.7 | 1463.9 |
| Gemini 3.7 Flash | Google DeepMind | 2026-08-13 | Proprietary | — | 316.7 | 94.5 | 94.8 | 47.9 | — | 12.6 | 59.8 | 97.2 | 69.2 | 84.6 | 158.3 | 1490.3 |
| Qwen3.8 27B | Alibaba | 2026-08-14 | Open | 27 | 298.3 | 90.5 | 89.2 | 33.9 | 15.3 | 5.6 | 46.6 | 88.3 | 9.7 | 42.4 | 150.7 | 1435 |
| GLM-5.3 | Z.ai (Zhipu) | 2026-08-18 | Open | 753 | 319.9 | 91.7 | 90.9 | 42.3 | 17.9 | 40.9 | 59 | 91.1 | 41 | — | 156.8 | 1482.6 |
| G9v3-39A5B | AI9Stars | 2026-08-20 | Open | 39 | 255.2 | 80.5 | — | 17.5 | — | — | 36.8 | — | — | — | — | — |
| DeepSeek V4 Flash Vision | DeepSeek | 2026-08-21 | Proprietary | 284 | 306.2 | 91.3 | — | 34.5 | 21.1 | 11.1 | 49.7 | — | — | — | — | — |
| Granite 4.2 30B | IBM | 2026-08-25 | Open | 30 | 228.4 | 64.4 | — | 11.2 | 4.3 | 0 | 37.8 | — | — | — | — | 1339.5 |
| Granite 4.2 3B | IBM | 2026-08-25 | Open | 3 | 196.7 | 55.9 | — | 6.6 | 2.9 | 0 | 25.3 | — | — | — | — | 1290.2 |
| Granite 4.2 8B | IBM | 2026-08-25 | Open | 8 | 215.1 | 63.1 | — | 9.7 | 4 | 0 | 31.5 | — | — | — | — | 1290.2 |
| Agnes 2.5 Pro Beta | Sapiens AI | 2026-08-26 | Proprietary | — | 294.4 | 90.5 | — | 37.5 | — | 2 | 48.8 | — | — | — | — | — |
| GLM-5.3-Flash | Z.ai (Zhipu) | 2026-08-26 | Open | 320 | 314.5 | 91.2 | 90.2 | 39.9 | 18.2 | 32.8 | 51.6 | 93.9 | — | 65.8 | 153.4 | 1475 |
| Qwen3.8-Flash-Next | Alibaba | 2026-08-26 | Open | 176 | 313.3 | 92.3 | — | 38 | 16.3 | 24.2 | 50.6 | — | — | — | — | — |
| Apodex 1.1 | Apodex | 2026-08-30 | Proprietary | — | 290.2 | 86.4 | — | 34.1 | 11.6 | 0.5 | 45.5 | — | — | — | — | — |
| Claude Fable 5.1 | Anthropic | 2026-09-01 | Proprietary | — | 343 | 93.7 | — | 59.1 | 60.1 | 55.6 | 63.1 | 100 | 70.8 | 90 | 166.3 | 1501.3 |
| Gemini 3.8 Flash | Google DeepMind | 2026-09-02 | Proprietary | — | 321.4 | 95.3 | 95.4 | 47.8 | 33.1 | 19.7 | 56.6 | 98.9 | 69.7 | 89.2 | 158.2 | 1497.6 |
| Muse Spark 1.3 | Meta | 2026-09-02 | Proprietary | — | 324.2 | 94.1 | — | 48.7 | 33.7 | 33.3 | 59.7 | 99.2 | — | — | 158.2 | 1497 |
| Qwen3.8 Max (0902) | Alibaba | 2026-09-02 | Proprietary | — | 321.8 | 92.8 | 92.3 | 43.1 | 24 | 38.9 | 52.1 | 100 | 47.3 | — | 155.6 | — |
| GPT-6 Astra | OpenAI | 2026-09-03 | Proprietary | — | 351.4 | 96.3 | 95.8 | 54.7 | 63.8 | 60.1 | 56.5 | 100 | 75.6 | 95 | 169.4 | 1477.6 |
| K2 Horizon 0.9B | Institute of Foundation Models | 2026-09-03 | Open | 0.9 | 136.3 | 29.3 | — | 5.4 | 6 | 0 | 6.9 | — | — | — | — | — |
| K2 Horizon 3.7B | Institute of Foundation Models | 2026-09-03 | Open | 3.7 | 238.8 | 69.2 | — | 13.9 | 5.1 | 0 | 22 | — | — | — | — | — |
| K2 Horizon 32B | Institute of Foundation Models | 2026-09-03 | Open | 32 | 273.2 | — | — | — | 8 | 0.5 | — | — | — | — | — | — |
| K2 Horizon 375B A23B | Institute of Foundation Models | 2026-09-03 | Open | 375 | 291.1 | 87.3 | — | 32 | 10.2 | 1.5 | 42.9 | — | — | — | — | — |
| K2 Horizon 7B | Institute of Foundation Models | 2026-09-03 | Open | 7 | 255.8 | 75.3 | — | 18.2 | 5.6 | 1 | 27.5 | — | — | — | — | — |
| K2 Horizon MoVA 36B A4B | Institute of Foundation Models | 2026-09-03 | Open | 36 | 275.1 | 82.2 | — | 23.4 | 8.5 | 0 | 40 | — | — | — | — | — |
| MiniCPM5-2B | OpenBMB | 2026-09-07 | Open | 2.6 | 221.5 | 70.2 | — | 8.9 | 3.8 | 0 | 26.3 | — | — | — | — | — |
| Mercury 2.5 | Inception | 2026-09-08 | Proprietary | — | 238.7 | — | — | 11.8 | 5.1 | 0 | 38.5 | — | — | — | — | — |
| DeepSeek V4.1 Flash | DeepSeek | 2026-09-10 | Open | 552 | 318.1 | — | 89.8 | 39.2 | 19.1 | 28.3 | 51.9 | 98.3 | 42.9 | 72.9 | 156.7 | — |
| Ling-3.0-flash-VL | Ant Group (InclusionAI) | 2026-09-10 | Open | 124 | 278.3 | 86.2 | — | 22 | 7.6 | — | 44.2 | — | — | — | — | — |
| Ling-3.0-flash-Fin | Ant Group (InclusionAI) | 2026-09-11 | Open | 124 | 276.2 | — | — | 22.6 | 5.4 | 0 | 42.4 | — | — | — | — | — |
| Step 5 Preview | StepFun | 2026-09-18 | Open | 600 | 316.2 | — | — | 46.5 | 24.3 | 33.8 | 58.9 | — | — | — | — | 1448 |
| Grok 4.7 | xAI (SpaceXAI) | 2026-09-21 | Proprietary | — | 320.7 | — | 92.7 | 43.1 | 23.6 | 25.8 | 57.8 | 98.1 | 56 | 61.4 | 156.2 | 1442.6 |
| MiMo-V2.6-Flash | Xiaomi | 2026-09-21 | Open | 309 | 308.3 | — | — | 35.1 | 13.7 | 23.7 | 51.3 | — | — | — | — | 1450.1 |
| MiMo-V2.6-Pro | Xiaomi | 2026-09-21 | Open | 1020 | 318.4 | — | — | 49.4 | 15.2 | 35.9 | 60.9 | — | — | — | — | 1480.7 |
| Claude Opus 5.5 | Anthropic | 2026-09-22 | Proprietary | — | 353.9 | — | 94.1 | 61.4 | 67.9 | 59.6 | 66.9 | 100 | 72.2 | 93.3 | 168.3 | 1502.8 |
| GPT-6 Luna | OpenAI | 2026-09-22 | Proprietary | — | 316.4 | — | 90.5 | 38.5 | 22.2 | 12.6 | 54.6 | 98.9 | 41.4 | 59.3 | 156.9 | 1440.6 |
| GPT-6 Sol | OpenAI | 2026-09-22 | Proprietary | — | 336.7 | — | 94.3 | 47.9 | 45.2 | 43.4 | 57.6 | 100 | 60.7 | 89.6 | 163.8 | 1459.8 |
| Solar Mini 4 | Upstage | 2026-09-22 | Proprietary | 35 | 275.9 | — | — | 25.8 | — | 1 | 47.6 | — | — | — | — | — |
| Claude Sonnet 5.5 | Anthropic | 2026-09-28 | Proprietary | — | 350.5 | — | 95.6 | 55 | 53.3 | 66.2 | 61 | 100 | 46.5 | 83.9 | 165.9 | 1473 |
| GPT-6.1 Sol | OpenAI | 2026-09-29 | Proprietary | — | 349.9 | — | 95.4 | 52.9 | 58.8 | 56.6 | 55.8 | 100 | 73.9 | 94.2 | 168 | 1482.2 |
| Gemini 4 Argon | Google DeepMind | 2026-09-30 | Proprietary | — | 344.8 | — | 96.4 | 57.1 | 56.7 | 58.1 | 61.8 | 100 | 76 | 91.2 | 166.5 | 1523.1 |
| Ling 3.1 Flash | Ant Group (InclusionAI) | 2026-10-01 | Open | 560 | 317.5 | — | — | 39.4 | — | 32.3 | 54.1 | — | — | — | — | — |
| Mistral Large 4 Preview | Mistral | 2026-10-06 | Proprietary | 1000 | 308.3 | — | 88.1 | 35 | 15.1 | 25.8 | 54.2 | 98.3 | 20 | — | 152.5 | — |
| Claude Haiku 5.5 | Anthropic | 2026-10-07 | Proprietary | — | 326.5 | — | 89.6 | 44.4 | 29.6 | 34.3 | 55 | 98.9 | 23.8 | 61.3 | 160.1 | 1423.6 |
| Quasar 1.2 358B | Multiverse Computing | 2026-10-07 | Proprietary | 358 | 310.2 | — | — | — | 13.1 | 28.3 | — | — | — | — | — | — |
| Muse Wonder | Meta | 2026-10-12 | Proprietary | — | 335.2 | — | — | 50.1 | 39 | 53.5 | 60.3 | 99.4 | — | — | 161.7 | 1514.8 |
| Muse Wonder Full | Meta | 2026-10-12 | Proprietary | — | 341.7 | — | — | 53.6 | 48.5 | 55.6 | 62.6 | — | — | — | — | — |
| Muse Spark Open | Meta | 2026-10-15 | Open | 816 | 308.1 | 89 | 88.6 | 43.9 | 26.3 | 8.1 | 58.4 | 98.1 | 56.6 | 57.5 | 155.2 | — |
| Nemotron 3.5 Bolt 74B-A9B | NVIDIA | 2026-10-15 | Open | 74 | 264.6 | — | — | 24.7 | — | 0 | 39.7 | — | — | — | — | — |
| Nemotron 3.5 Super VL | NVIDIA | 2026-10-15 | Open | 120 | 282.6 | — | — | 30.7 | 8.8 | 0 | 47.8 | — | — | — | — | 1415.2 |
| Beam 1.0 | Reflection | 2026-10-16 | Open | 501 | 295.6 | — | — | 34.7 | 12.8 | 3 | 48.5 | — | — | 23.5 | 150.9 | 1432.7 |
| DeepSeek V4.1 Flash 1017 | DeepSeek | 2026-10-17 | Open | 552 | 321.1 | — | 93.2 | 43.3 | 25.3 | 32.3 | 55.9 | 99.4 | 42.5 | 78.1 | 158.8 | — |
| MiniMax-M3.1-Flash | MiniMax | 2026-10-19 | Open | 428 | 316.6 | — | — | 48 | 28.1 | 25.8 | 53.4 | — | — | — | — | — |
| Flint | Recursive | 2026-10-21 | Open | — | — | — | 74 | — | — | — | — | 82.5 | 6.9 | — | — | — |
| Ling 3.1 Flash 1019 | Ant Group (InclusionAI) | 2026-10-22 | Open | 560 | 315.6 | — | — | 43.5 | 17.2 | 33.3 | 56.8 | — | — | — | — | — |
| Kimi K3.1 Pro | Moonshot AI (Kimi) | 2026-10-23 | Open | 2800 | 336.8 | — | 94.2 | 52.5 | 37.3 | 69.2 | 60.8 | 100 | 62.2 | — | 161.1 | 1480.5 |
| Nanbeige4.3-33B | Nanbeige | 2026-10-25 | Open | 33 | 299 | — | — | — | 6.9 | 29.3 | — | — | — | — | — | — |
| GPT-6.1 Terra | OpenAI | 2026-10-26 | Proprietary | — | 346.1 | — | 94.3 | 46.2 | 47.3 | 56.6 | 55.1 | 100 | 57.3 | — | 167.5 | 1474.4 |
| LFM3-1.7B | Liquid AI | 2026-10-27 | Open | 1.73 | 229.8 | — | — | — | 3.8 | 0 | — | — | — | — | — | — |
| LFM3-VL-2B | Liquid AI | 2026-10-27 | Open | 1.92 | 174 | — | — | — | 4.6 | 0 | — | — | — | — | — | — |
| Gemini 4 Carbon | Google DeepMind | 2026-10-28 | Proprietary | — | 353.4 | — | 96.5 | — | 69.1 | 66.7 | — | 100 | 77.7 | 94.2 | 169.6 | 1528.6 |
| Mistral Large 4 | Mistral | 2026-10-29 | Open | 1050 | 311.1 | — | 90.2 | — | 17.3 | 24.7 | — | 99.4 | 22.4 | — | 153.9 | 1423.1 |
| Doubao Seed Evolving (Nov 2026) | ByteDance | 2026-11-02 | Proprietary | — | — | — | 93.1 | — | — | — | — | 99.2 | 41.9 | — | — | — |
| Tencent Hy4 | Tencent | 2026-11-03 | Open | 774 | 325.9 | — | 91.3 | — | 32.7 | 37.9 | — | 100 | 61.3 | — | 160.3 | — |
| Inkling 2 Small | Thinking Machines | 2026-11-05 | Open | 594 | 316.8 | — | — | 44.1 | 28.7 | 14.1 | 52.3 | — | — | 81.7 | 158.5 | 1409.9 |
| Agnes 2.5 Pro Theta | Sapiens AI | 2026-11-07 | Proprietary | — | 301.3 | — | — | 37.2 | 16.8 | 10.6 | 56 | — | — | — | — | — |
| Claude Fable 5.2 | Anthropic | 2026-11-09 | Proprietary | — | 366.4 | — | 96 | 74.3 | 80.2 | 62.1 | 67.7 | 99.7 | 94 | 93.8 | 172.1 | 1505.3 |
| Muse Ember | Meta | 2026-11-09 | Proprietary | — | 325.3 | — | — | — | 25.1 | 41.9 | — | 98.9 | — | — | 158.1 | 1477.2 |
| JT-4.1 Flash 236B A21B | China Mobile | 2026-11-11 | Proprietary | 236 | 295.6 | — | — | — | 16.4 | 15.7 | — | — | — | — | — | — |
| Gemini 4 Hydrogen | Google DeepMind | 2026-11-12 | Proprietary | — | 346.7 | — | 96.8 | — | 58.8 | 56.1 | — | 100 | 70.9 | 92.5 | 165.6 | 1495.5 |
| Qwen4 Max | Alibaba | 2026-11-16 | Proprietary | — | 333.9 | — | 94 | — | 44.9 | 49.5 | — | 100 | 54.1 | — | 159.6 | — |
| Tencent Hy4 Flash | Tencent | 2026-11-16 | Open | 220 | 310.4 | — | — | — | 17.9 | 17.2 | — | — | — | — | — | — |
| Astra for Law 6.2 | OpenAI | 2026-11-17 | Proprietary | — | — | — | — | — | — | — | — | — | — | — | — | — |
| GPT-6.2 Astra | OpenAI | 2026-11-17 | Proprietary | — | 362.5 | — | 96.8 | — | 72.2 | 66.2 | — | 100 | 78.5 | 95.8 | 171 | 1458.7 |
| GPT-6.2 Sol | OpenAI | 2026-11-17 | Proprietary | — | 354.6 | — | 96.2 | — | 64 | 60.1 | — | 100 | 70.8 | 85.8 | 169.3 | 1465.1 |
| JoyAI-VL-Preview | Joy Future Academy | 2026-11-17 | Proprietary | 284 | 314.2 | — | — | — | 26.7 | 22.7 | — | — | — | — | — | — |
| MAI Code 2 | Microsoft | 2026-11-17 | Proprietary | — | — | — | — | — | — | — | — | — | — | — | — | — |
| Gemini 4 Neon | Google DeepMind | 2026-11-18 | Proprietary | — | 358.9 | — | 96.3 | — | 71.3 | 65.2 | — | 100 | 75.2 | 93.8 | 170.9 | 1517.8 |
| Inkling 2 Mini | Thinking Machines | 2026-11-20 | Open | 26 | 299.5 | — | 86.9 | — | 15.2 | 5.6 | — | 92.5 | 8.6 | 49.3 | 151 | 1368.1 |
| LingSante-3.1-flash | Ant Group (InclusionAI) | 2026-11-22 | Open | 560 | — | — | — | — | — | — | — | — | — | — | — | — |
| ERNIE 5.5 Flash Preview | Baidu | 2026-11-23 | Open | 280 | 319.7 | — | — | — | 22.5 | 30.3 | — | — | — | — | — | — |
| Ling-3.2-air | Ant Group (InclusionAI) | 2026-11-23 | Open | 124 | 307.4 | — | — | — | 10.6 | 27.3 | — | — | — | — | — | — |
| Mi:dm K 3.0 Pro | Korea Telecom | 2026-11-29 | Proprietary | 120 | 261.8 | — | — | — | 10.6 | 2 | — | — | — | — | — | — |
| Step 5 | StepFun | 2026-11-30 | Proprietary | 600 | 329.2 | — | — | — | 43.5 | 45.5 | — | — | — | — | — | — |
| Amazon Ergo | Amazon | 2026-12-01 | Open | 1100 | 326.2 | — | 91.5 | — | 20.5 | 50 | — | 97.2 | 39.3 | 55.4 | 157.2 | — |
| GLM-5.4 | Z.ai (Zhipu) | 2026-12-02 | Open | 754 | 328.8 | — | 90.5 | — | 36.9 | 46.5 | — | 97.2 | 37 | — | 157.5 | — |
| MiniCPM5-15B-A2.5B | OpenBMB | 2026-12-03 | Open | 15 | 264.4 | — | — | — | 8.2 | 0 | — | — | — | — | — | — |
| MiniMax-M4 | MiniMax | 2026-12-03 | Proprietary | 2740 | 337.9 | — | — | — | 43.7 | 58.6 | — | — | — | — | — | 1454.5 |
| Qwen4 35B A3B | Alibaba | 2026-12-04 | Open | 35 | 304.7 | — | 88 | — | 11.1 | 21.7 | — | 96.7 | 12.9 | — | 150.9 | — |
| Ling 3.2 Flash | Ant Group (InclusionAI) | 2026-12-05 | Open | 560 | 319.9 | — | — | — | 18.5 | 35.4 | — | — | — | — | — | — |
| Muse Ember 1.1 | Meta | 2026-12-08 | Proprietary | — | 332.2 | — | 92.3 | — | 30 | 54 | — | 99.7 | 29.6 | — | 160.3 | — |
| Solar Mini 4.5 | Upstage | 2026-12-08 | Proprietary | 34 | 304.9 | — | — | — | 16.4 | 12.1 | — | — | — | — | — | — |
| MAI Code 2.1 | Microsoft | 2026-12-10 | Proprietary | — | — | — | — | — | — | — | — | — | — | — | — | — |
| Nanbeige4.3-3B | Nanbeige | 2026-12-10 | Open | 4.17 | 280.9 | — | — | — | 11.5 | 9.6 | — | — | — | — | — | — |
| GPT-6.3 Astra | OpenAI | 2026-12-11 | Proprietary | — | 368.9 | — | 96.5 | — | 73.9 | 66.2 | — | 100 | 76.4 | 95.8 | 174.7 | 1551.6 |
| Nex N3-Flash-Preview | Shanghai Innovation Institute | 2026-12-11 | Proprietary | 266 | 315.2 | — | — | — | 19.2 | 29.3 | — | — | — | — | — | — |
| DeepSeek V4.1 Flash 1214 | DeepSeek | 2026-12-14 | Open | 552 | 332.9 | — | — | — | 33.1 | 55.6 | — | — | — | — | — | — |
| Inkling Interaction | Thinking Machines | 2026-12-17 | Proprietary | 410 | — | — | — | — | — | — | — | — | — | — | — | — |
| Mistral 5 Flash | Mistral | 2026-12-17 | Open | 422 | 329.8 | — | 93.6 | — | 32.7 | 44.4 | — | 100 | 29.6 | — | 160.1 | 1443.2 |
| Mistral 5 Nano | Mistral | 2026-12-17 | Open | 95 | 323.7 | — | 91.4 | — | 24.6 | 33.8 | — | 100 | 14.7 | — | 157.4 | 1419 |
| Gemini Helium | Google DeepMind | 2026-12-18 | Proprietary | — | 352.3 | — | 93.6 | — | 64.7 | 62.1 | — | 100 | 72.7 | — | 166.7 | 1496.7 |
| Muse Glimmer 1.5 | Meta | 2026-12-18 | Open | 30 | 323.4 | — | 90.3 | — | 24.7 | 34.8 | — | 99.4 | 12.5 | — | 156.8 | — |
| Claude Opus 5.6 | Anthropic | 2026-12-21 | Proprietary | — | 366.8 | — | — | — | 75.9 | 73.7 | — | 100 | 89.1 | 95.4 | 174.7 | 1493.8 |
| Claude Sonnet 5.6 | Anthropic | 2026-12-21 | Proprietary | — | 358.5 | — | — | — | 65.7 | 62.6 | — | 100 | 72.4 | 92.1 | 168.9 | 1492.4 |
| GPT-Ada | OpenAI | 2026-12-21 | Proprietary | — | — | — | 96.4 | — | — | — | — | 100 | 78.9 | — | 177.2 | — |
| Kimi K3.2 Flash | Moonshot AI (Kimi) | 2026-12-21 | Proprietary | — | 335.9 | — | — | — | 39.3 | 58.6 | — | — | — | — | — | 1461.4 |
| SubQ Savant 1.5 | Subquadratic | 2026-12-21 | Proprietary | — | 332.2 | — | — | — | 30.6 | 47 | — | — | — | — | — | — |
| dfs-flash1 | depthfirst | 2026-12-22 | Proprietary | 763 | — | — | — | — | — | — | — | — | — | — | — | — |

</details>

## Small Singularities Keep Arriving Every Week

The singularity may still be a little further off, but it feels like small singularities keep happening every time a new week starts. A 4B model reaching the level of a 744B model from February, and a 30B model lining up with the frontier from April. Things that were hard to imagine at the end of last year were happening inside the devices at hand this year.

When I line this table up again around this time next year, I have a feeling I'll be saying "still not possible a month ago" all over again.
