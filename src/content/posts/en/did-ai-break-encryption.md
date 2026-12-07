---
title: "Did AI break the encryption that protects the internet? What really happened"
description: "What started as a rumor ended in a partial confirmation: Anthropic and OpenAI say their models found weaknesses in some of the internet's cryptography. They did not say which, and they say there is no immediate threat."
consequence: "Nobody has published an attack on the encryption you use, but the companies that found the flaws moved their migration up to 2027. A good place to start is an inventory."
date: 2026-12-05T11:00:00
topic: ia
lang: en
key: ia-criptografia
slug: did-ai-break-encryption
draft: false
image:
  src: "/img/covers/cripto-en.webp"
  alt: 'Chained padlock over the word CIPHER, with the text "Did AI break encryption?"'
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

In late November, computer scientist Scott Aaronson wrote on his blog that he was "virtually certain" Anthropic and OpenAI held major cryptanalysis results, according to MIT Technology Review. Elon Musk and others shared the post, and within days it was a headline: AI had supposedly broken RSA, the math behind much of the world's bank transfers, card payments and website certificates. If that were true, it would compare to a financial crisis.

## What we know

Nobody has published an attack on RSA-2048, today's standard. There is no paper, no reproducible attack and no factored key to prove it. Here is what did happen, in order:

- On September 3, a team working with an AI agent factored RSA-260, an 862-bit number. On the 19th, an Anthropic engineer factored an 896-bit RSA key, the largest done in public. He used Claude to adapt the software to thousands of graphics processors, and the computation took about ten days. The math was the usual math; AI supplied the engineering.
- On November 30, Anthropic published four papers on the new standards designed to resist quantum computers. The authors note that, at the key sizes in use, their method is far slower than existing ones.
- After an NSA warning, eight companies signed a joint statement on December 2: Amazon, Anthropic, Apple, Cloudflare, Google, Microsoft, OpenAI and Oracle. It asks organizations to speed up their move to the post-quantum algorithms of NIST, the US standards body.
- On December 5, Anthropic and OpenAI said researchers at each company, separately, found weaknesses in the math behind some of the internet's cryptography while testing models they have not released. They did not say which algorithms or when. They did say it is not an immediate threat, that NIST's post-quantum standards are not affected and that they will not publish their methods. Both had planned their own migration over several years and now target the first half of 2027.

## What changed

The explainer channels overstated the headline, though they were right that the pace has changed. When two companies go from a multi-year plan to a six-month one, everyone else should take note, even without knowing what they found.

The nearest risk is old encryption. 1,024-bit RSA keys still turn up in internal systems, old certificates and devices nobody updated, and today they are within reach of anyone with a data center full of graphics processors. For a mid-sized company, that is the concrete problem.

The replacement already exists: NIST published its first post-quantum cryptography standards in August 2024. What is missing is adoption.

There is also a risk that is running now. An attacker can store encrypted information today and wait until it can be decrypted, so a contract or a client database that has to stay secret in 2032 is already exposed.

## How close are we?

My reading is that we are still far from a disaster, though closer than in September. So far nobody has shown how to read a transfer or a card payment protected with current keys. At the same time, two of the companies that know the field best saw something that made them move their own migration up by years, and chose not to say what it was. That worries me more than any headline.

The closest precedent I can think of is the year 2000. The millennium bug was supposed to shut down banks, planes and power grids, and it shut down almost nothing, which is why many people remember it as a false alarm. It went well because governments and companies spent years fixing systems before December 31, 1999. Cryptography has no such date. Nobody knows when current encryption will stop being enough, and whoever gets there first may not announce it.

An individual can do little more than keep phone, computer and browser up to date, since that is how new algorithms arrive. The big work lies with institutions that keep data for decades: banks, identity registries, medical records, the tax system, the courts. In Paraguay many of those systems are old and updated on tight budgets, so the migration ends up being a public policy decision. Better to make it early than after an incident.

A company can start with something modest: find out where it uses encryption, check the oldest systems first, and ask its bank, payment processor, ERP vendor and cloud provider by what date they will migrate. It is not an emergency, but being among the last is not a good idea either.
