---
title: "Did AI break the encryption that protects the internet? What really happened, and what your company should do"
description: "In one week a rumor went around the world: an AI lab had supposedly broken the math that protects banks, payments and email. There is no proof of that. But what did happen deserves a meeting with your IT team."
consequence: "Nobody has shown that AI breaks today's encryption, but the window to modernize your company's security just got shorter: the job now is to take inventory, not to panic."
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
  - title: "Here's what you need to know about AI's potential threat to encryption"
    outlet: "MIT Technology Review, Nov 30, 2026"
    url: "https://www.technologyreview.com/2026/11/30/1150115/explain-ai-potential-threat-encryption/"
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

## The rumor

In late November, computer scientist Scott Aaronson wrote on his blog that he was "virtually certain" Anthropic and OpenAI held major cryptanalysis results, according to MIT Technology Review. Elon Musk and others amplified the post and within days it became a headline: **AI had broken RSA**, the math behind much of the world's bank transfers, card payments and website certificates.

If it were true, it would be news on the scale of a financial crisis.

## What we know

**Nobody has broken RSA-2048**, today's standard. As of December 1 there was no paper, no reproducible attack and no factored key to show it.

What did happen is less dramatic, but it matters:

- **An engineering record.** In September an Anthropic researcher factored an 896-bit RSA key, the largest done in public. AI was used to adapt the software and coordinate thousands of graphics processors. There was no new math: AI did much of the engineering, and the computation took about ten days.
- **A theoretical result on "future" cryptography.** On November 30 Anthropic published four papers whose results were found by an internal Claude model. They are not about RSA but about the new standards designed to resist quantum computers. The authors themselves say that, at the key sizes in use, the method is far slower than existing ones.
- **An independent review.** A group of 21 cryptographers set up to assess these advances concluded the attack falls far short of threatening current standards, but that it is reasonable to expect it to improve.

## The business reading

The explainer channels are right about one thing: this changed the conversation. Not because of the headline, but because of the pace.

**1. The problem is not strong encryption, it is old encryption.** 1,024-bit RSA keys, still found in internal systems, old certificates and devices nobody updated, are now closer to being breakable at a reasonable cost. That is the real risk for a mid-sized company.

**2. AI speeds everyone up, attackers included.** If a model can do a team's engineering work in days, the gap between "this is theoretical" and "this is an attack" shrinks. Security plans built on a ten-year horizon should be rethought on a three-year one.

**3. Today's data can be read tomorrow.** An attacker can store encrypted information now and wait until it can be decrypted. Contracts, client data and strategy that must stay secret in 2032 are already in play.

## What I would ask the IT team this week

- **An inventory**: where we use encryption, with which algorithm and what key size. Start with anything on RSA-1024 or less.
- **A question for vendors**: bank, payment processor, ERP and cloud. What is their migration plan to post-quantum cryptography?
- **Flexibility**: no new system should have its encryption algorithm hard-wired into the code. Changing it should be a setting, not a project.
- **No panic**: well-configured current keys remain secure. This calls for a plan, not an emergency.

The news is not that AI broke the internet. The news is that AI is already working on the hardest problems in mathematics, and your company's security has to be ready for that.
