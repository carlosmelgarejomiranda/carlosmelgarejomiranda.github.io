---
title: "¿La IA rompió la criptografía que protege internet? Lo que pasó de verdad y qué hacer en tu empresa"
description: "Un rumor recorrió el mundo en una semana. Ahora hay una confirmación a medias: Anthropic y OpenAI dicen que sus modelos encontraron debilidades en parte de la criptografía de internet, sin decir cuál. No es una amenaza inmediata, pero merece una reunión con tu equipo de sistemas."
consequence: "Nadie publicó un ataque contra el cifrado que usás, pero las empresas que encontraron las fallas adelantaron su propia migración a 2027: hoy toca inventariar, no entrar en pánico."
date: 2026-12-05T11:00:00
topic: ia
lang: es
key: ia-criptografia
slug: ia-rompio-la-criptografia
draft: false
image:
  src: "https://images.unsplash.com/photo-1508345228704-935cc84bf5e2"
  alt: "Cadena de acero con candado cerrando una puerta"
  credit: "https://unsplash.com/photos/bqGBbLq_yfc"
sources:
  - title: "OpenAI and Anthropic say newfound cryptography vulnerabilities 'aren't an immediate threat'"
    outlet: "TechCrunch, 5 dic. 2026"
    url: "https://techcrunch.com/2026/12/05/openai-and-anthropic-say-newfound-cryptography-vulnerabilities-arent-an-immediate-threat/"
  - title: "Anthropic, Microsoft and others urge post-quantum encryption push"
    outlet: "CNBC, 3 dic. 2026"
    url: "https://www.cnbc.com/2026/12/03/tech-microsoft-anthropic-quantum-crypto-nsa-warning.html"
  - title: "Here's what you need to know about AI's potential threat to encryption"
    outlet: "MIT Technology Review, 30 nov. 2026"
    url: "https://www.technologyreview.com/2026/11/30/1150115/explain-ai-potential-threat-encryption/"
  - title: "RSA-896 Factored With Claude, 16 Days After RSA-260"
    outlet: "PostQuantum.com"
    url: "https://postquantum.com/security-pqc/rsa-896-factored-claude-gpus/"
  - title: "\"AI Broke RSA\" Is a Garbled Story: What Was Actually Attacked Is Post-Quantum Crypto"
    outlet: "Lei Xia, 1 dic. 2026"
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

*Actualizado el 6 de diciembre con la declaración de Anthropic y OpenAI del día 5.*

## El rumor

A fines de noviembre, el informático Scott Aaronson escribió en su blog que estaba «virtualmente seguro» de que Anthropic y OpenAI tenían resultados importantes sobre criptoanálisis, según MIT Technology Review. Elon Musk y otros amplificaron la publicación y, en pocos días, se convirtió en un titular: **la IA habría roto RSA**, la matemática que protege buena parte de las transferencias bancarias, los pagos con tarjeta y los certificados de los sitios web.

Si fuera cierto, sería una noticia del tamaño de una crisis financiera.

## Lo que se sabe

**Nadie publicó un ataque contra RSA-2048**, el estándar actual. No hay ningún paper, ningún ataque reproducible ni ninguna clave factorizada que lo demuestre. Pero la historia avanzó en cuatro pasos:

- **Dos récords en 16 días.** El 3 de septiembre, un equipo que trabajaba con un agente de IA factorizó RSA-260, de 862 bits. El 19 de septiembre, un ingeniero de Anthropic factorizó una clave RSA de 896 bits, la más grande lograda en público. Usó Claude para adaptar el software a miles de procesadores gráficos, y el cálculo tomó unos diez días. No hubo una matemática nueva: la IA hizo el trabajo de ingeniería.
- **Un resultado teórico sobre la criptografía «del futuro».** El 30 de noviembre, Anthropic publicó cuatro trabajos sobre los nuevos estándares pensados para resistir a las computadoras cuánticas. Los propios autores dicen que, con los tamaños de clave que se usan, el método es mucho más lento que los que ya existen.
- **La alerta oficial.** Después de una advertencia de la NSA, ocho empresas (Amazon, Anthropic, Apple, Cloudflare, Google, Microsoft, OpenAI y Oracle) firmaron el 2 de diciembre una declaración conjunta. Piden a las organizaciones acelerar la migración a los algoritmos poscuánticos del NIST, el instituto de estándares de Estados Unidos.
- **La confirmación a medias.** El 5 de diciembre, Anthropic y OpenAI dijeron que investigadores de cada empresa, por separado, encontraron debilidades en la matemática de parte de la criptografía de internet mientras probaban modelos no publicados. No dijeron qué algoritmos ni cuándo las encontraron. Sí dijeron que no es una amenaza inmediata, que no afecta a los estándares poscuánticos del NIST y que no van a publicar sus métodos. Las dos adelantaron su propia migración: la planeaban a varios años y ahora apuntan al primer semestre de 2027.

## Lo que cambió

Los canales de divulgación exageraron el titular, pero acertaron en lo importante: el ritmo cambió.

**1. Las empresas que encontraron el problema están actuando.** Cuando Anthropic y OpenAI pasan de un plan de varios años a seis meses, el mensaje para el resto es claro, aunque no digan qué encontraron.

**2. El riesgo inmediato es el cifrado viejo.** Las claves RSA de 1.024 bits, que todavía aparecen en sistemas internos, certificados viejos y equipos que nadie actualizó, ya están al alcance de quien tenga un centro de datos con suficientes procesadores gráficos. Ahí está el riesgo real para una empresa mediana.

**3. La solución ya existe.** El NIST publicó en agosto de 2024 sus primeros estándares de criptografía poscuántica. No hay que esperar a que alguien invente el reemplazo: hay que adoptarlo.

**4. Los datos de hoy se pueden leer mañana.** Un atacante puede guardar hoy información cifrada y esperar a poder descifrarla. Contratos, datos de clientes y estrategias que tienen que seguir siendo secretos en 2032 ya están en juego.

## ¿Qué tan cerca estamos?

Ni del apocalipsis ni de la calma. Hasta hoy, nadie mostró una forma de leer una transferencia bancaria o un pago con tarjeta protegidos con las claves actuales. Pero dos de las empresas que más saben del tema vieron algo que las hizo pasar de un plan de varios años a uno de seis meses, y prefieren no contar qué. Esa combinación, silencio y prisa, es la señal que hay que leer.

El precedente más parecido es el del año 2000. El error informático que iba a apagar bancos, aviones y redes eléctricas no apagó casi nada, y por eso muchos recuerdan el Y2K como una falsa alarma. No lo fue: no pasó nada porque gobiernos y empresas dedicaron años a corregir sus sistemas antes de la fecha. Con la criptografía hay una diferencia incómoda: no hay fecha en el calendario. Nadie sabe cuándo el cifrado de hoy va a dejar de alcanzar, y quien lo logre primero tal vez no lo anuncie.

Eso pone el peso donde corresponde. Una persona tiene poco para hacer, además de mantener actualizados el celular, la computadora y el navegador, que es por donde llegan los algoritmos nuevos. El trabajo de verdad está en las instituciones que guardan datos por décadas: bancos, registros de identidad, historias clínicas, el sistema tributario, la justicia. En un país donde muchos de esos sistemas son viejos y se actualizan con presupuestos cortos, la migración no es un tema técnico. Es una decisión de política pública, y conviene tomarla antes de que la tome un incidente.

Para una empresa, el primer paso es modesto: saber dónde usa cifrado, empezar por lo más viejo y preguntarles a sus proveedores con qué fecha migran. No hace falta una emergencia. Hace falta no llegar último.

La noticia no es que la IA haya roto internet. Es que la confianza sobre la que funciona internet ahora tiene fecha de revisión, aunque nadie sepa todavía cuál es.
