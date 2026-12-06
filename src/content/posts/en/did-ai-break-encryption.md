---
title: "Did AI break the encryption that protects the internet? What really happened, and what your company should do"
description: "In one week a rumor went around the world. Now there is a partial confirmation: Anthropic and OpenAI say their models found weaknesses in some of the internet's cryptography, without saying which. It is not an immediate threat, but it deserves a meeting with your IT team."
consequence: "Nobody has published an attack on the encryption you use, but the companies that found the flaws moved their own migration up to 2027: the job now is to take inventory, not to panic."
date: 2026-12-05T11:00:00
topic: ia
lang: en
key: ia-criptografia
slug: did-ai-break-encryption
draft: false
image:
  src: "https://images.unsplash.com/photo-1508345228704-935cc84bf5e2"
  alt: "Steel chain with a padlock securing a door"
  credit: "https://unsplash.com/photos/bqGBbLq_yfc"
sources:
  - title: "OpenAI and Anthropic say newfound cryptography vulnerabilities 'aren't an immediate threat'"
    outlet: "TechCrunch, Dec 5, 2026"
    url: "https://techcrunch.com/2026/12/05/openai-and-anthropic-say-newfound-cryptography-vulnerabilities-arent-an-immediate-threat/"
  - title: "Anthropic, Microsoft and others urge post-quantum encryption push"
    outlet: "CNBC, Dec 3, 2026"
    url: "https://www.cnbc.com/2026/12/03/tech-microsoft-anthropic-quantum-crypto-nsa-warning.html"
  - title: "Here's what you need to know about AI's potential threat to encryption"
    outlet: "MIT Technology Review, Nov 30, 2026"
    url: "https://www.technologyreview.com/2026/11/30/1150115/explain-ai-potential-threat-encryption/"
  - title: "RSA-896 Factored With Claude, 16 Days After RSA-260"
    outlet: "PostQuantum.com"
    url: "https://postquantum.com/security-pqc/rsa-896-factored-claude-gpus/"
  - title: "\"AI Broke RSA\" Is a Garbled Story: What Was Actually Attacked Is Post-Quantum Crypto"
    outlet: "Lei Xia, Dec 1, 2026"
    url: "https://www.ddhigh.com/en/2026/12/01/ai-did-not-break-rsa/"
  - title: "NOTICIAS IA: La IA podría haber roto las matemáticas que protegen internet"
    outlet: "Jon Hernández, YouTube"
    url: "https://www.youtube.com/watch?v=e3bEMlEpoLI"
  - title: "Si Rompen RSA... ¿ESTAMOS EN PELIGRO?"
    outlet: "Date un Vlog, YouTube"
    url: "https://www.youtube.com/watch?v=OvG6ef5butU"
  - title: "La criptografía mundial está en peligro"
    outlet: "Euge Oller, YouTube"
    url: "https://www.youtube.com/watch?v=wmsy21S39VY"
---

*Updated December 6 with the Anthropic and OpenAI statement of December 5.*

## The rumor

In late November, computer scientist Scott Aaronson wrote on his blog that he was "virtually certain" Anthropic and OpenAI held major cryptanalysis results, according to MIT Technology Review. Elon Musk and others amplified the post and within days it became a headline: **AI had broken RSA**, the math behind much of the world's bank transfers, card payments and website certificates.

If it were true, it would be news on the scale of a financial crisis.

## What we know

**Nobody has published an attack on RSA-2048**, today's standard. There is no paper, no reproducible attack and no factored key to show it. But the story moved in four steps:

- **Two records in 16 days.** On September 3, a team working with an AI agent factored RSA-260, an 862-bit number. On September 19, an Anthropic engineer factored an 896-bit RSA key, the largest done in public. He used Claude to adapt the software to thousands of graphics processors, and the computation took about ten days. There was no new math: AI did the engineering.
- **A theoretical result on "future" cryptography.** On November 30, Anthropic published four papers on the new standards designed to resist quantum computers. The authors themselves say that, at the key sizes in use, the method is far slower than existing ones.
- **The official alert.** After an NSA warning, eight companies (Amazon, Anthropic, Apple, Cloudflare, Google, Microsoft, OpenAI and Oracle) signed a joint statement on December 2. It urges organizations to speed up their move to the post-quantum algorithms of NIST, the US standards body.
- **The partial confirmation.** On December 5, Anthropic and OpenAI said researchers at each company, separately, found weaknesses in the math behind some of the internet's cryptography while testing unreleased models. They did not say which algorithms or when they found them. They did say it is not an immediate threat, that it does not affect NIST's post-quantum standards, and that they will not publish their methods. Both moved their own migration up: it was planned over several years, and now targets the first half of 2027.

## What changed

The explainer channels overstated the headline, but got the important part right: the pace has changed.

**1. The companies that found the problem are acting.** When Anthropic and OpenAI go from a multi-year plan to six months, the message for everyone else is clear, even if they do not say what they found.

**2. The immediate risk is old encryption.** 1,024-bit RSA keys, still found in internal systems, old certificates and devices nobody updated, are now within reach of anyone with a data center full of graphics processors. That is the real risk for a mid-sized company.

**3. The fix already exists.** NIST published its first post-quantum cryptography standards in August 2024. Nobody needs to wait for a replacement to be invented: it needs to be adopted.

**4. Today's data can be read tomorrow.** An attacker can store encrypted information now and wait until it can be decrypted. Contracts, client data and strategy that must stay secret in 2032 are already in play.

## How close are we?

Neither at the apocalypse nor at rest. So far, nobody has shown a way to read a bank transfer or a card payment protected with current keys. But two of the companies that know the field best saw something that made them go from a multi-year plan to a six-month one, and they would rather not say what. That combination, silence and haste, is the signal to read.

The closest precedent is the year 2000. The computer bug that was supposed to shut down banks, planes and power grids shut down almost nothing, which is why many remember Y2K as a false alarm. It was not: nothing happened because governments and companies spent years fixing their systems before the date. With cryptography there is an uncomfortable difference: there is no date on the calendar. Nobody knows when today's encryption will stop being enough, and whoever gets there first may not announce it.

That puts the weight where it belongs. An individual has little to do beyond keeping phone, computer and browser updated, which is how new algorithms arrive. The real work lies with the institutions that keep data for decades: banks, identity registries, medical records, the tax system, the courts. In a country where many of those systems are old and updated on tight budgets, the migration is not a technical issue. It is a public policy decision, and it is better made before an incident makes it.

For a company, the first step is modest: know where it uses encryption, start with the oldest, and ask its vendors by what date they will migrate. This does not call for an emergency. It calls for not being last.

The news is not that AI broke the internet. It is that the trust the internet runs on now has a review date, even if nobody knows yet what it is.
