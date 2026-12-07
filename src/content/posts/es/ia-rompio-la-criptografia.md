---
title: "¿La IA rompió la criptografía que protege internet? Lo que pasó de verdad"
description: "Lo que empezó como un rumor terminó en una confirmación a medias: Anthropic y OpenAI dicen que sus modelos encontraron debilidades en parte de la criptografía de internet. No dijeron cuál, y aseguran que no hay una amenaza inmediata."
consequence: "Nadie publicó un ataque contra el cifrado que usás, pero las empresas que encontraron las fallas adelantaron su migración a 2027. Conviene empezar por un inventario."
date: 2026-12-05T11:00:00
topic: ia
lang: es
key: ia-criptografia
slug: ia-rompio-la-criptografia
draft: false
image:
  src: "/img/covers/cripto-es.webp"
  alt: "Candado con cadena sobre la palabra CIFRADO, con el texto «¿La IA rompió el cifrado?»"
  caption: "Diseño: Beyond Capital."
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

A fines de noviembre, el científico de la computación Scott Aaronson escribió en su blog que estaba «virtualmente seguro» de que Anthropic y OpenAI tenían resultados importantes de criptoanálisis, según MIT Technology Review. Elon Musk y otros compartieron el post y en pocos días ya era titular: la IA habría roto RSA, la matemática detrás de buena parte de las transferencias bancarias, los pagos con tarjeta y los certificados de los sitios web. De ser cierto, estaríamos ante algo comparable a una crisis financiera.

## Lo que se sabe

Nadie publicó un ataque contra RSA-2048, que es el estándar actual. No hay paper, ni un ataque que se pueda reproducir, ni una clave factorizada que lo pruebe. Esto es lo que sí pasó, en orden:

- El 3 de septiembre, un equipo que trabajaba con un agente de IA factorizó RSA-260, un número de 862 bits. El 19, un ingeniero de Anthropic factorizó una clave RSA de 896 bits, la más grande lograda en público. Usó Claude para adaptar el software a miles de procesadores gráficos y el cálculo tardó unos diez días. La matemática era la de siempre; la IA aportó la ingeniería.
- El 30 de noviembre, Anthropic publicó cuatro trabajos sobre los estándares nuevos, los pensados para resistir a las computadoras cuánticas. Los autores aclaran que, con los tamaños de clave que se usan, su método es mucho más lento que los que ya existen.
- Después de una advertencia de la NSA, ocho empresas firmaron el 2 de diciembre una declaración conjunta: Amazon, Anthropic, Apple, Cloudflare, Google, Microsoft, OpenAI y Oracle. Piden acelerar la migración a los algoritmos poscuánticos del NIST, el instituto de estándares de Estados Unidos.
- El 5 de diciembre, Anthropic y OpenAI dijeron que investigadores de cada empresa, por separado, encontraron debilidades en la matemática de parte de la criptografía de internet mientras probaban modelos que todavía no publicaron. No dijeron qué algoritmos ni cuándo. Sí dijeron que no es una amenaza inmediata, que los estándares poscuánticos del NIST no están afectados y que no van a publicar sus métodos. Las dos tenían planeada su propia migración a varios años y ahora apuntan al primer semestre de 2027.

## Lo que cambió

Los canales de divulgación exageraron el titular, aunque acertaron en que el ritmo cambió. Si dos empresas pasan de un plan de varios años a uno de seis meses, el resto debería tomar nota aunque no sepa qué encontraron.

El riesgo más cercano está en el cifrado viejo. Las claves RSA de 1.024 bits siguen apareciendo en sistemas internos, certificados antiguos y equipos que nadie actualizó, y hoy están al alcance de cualquiera con un centro de datos lleno de procesadores gráficos. Para una empresa mediana, ahí está el problema concreto.

El reemplazo ya existe: el NIST publicó sus primeros estándares de criptografía poscuántica en agosto de 2024. Lo que falta es adoptarlos.

Hay además un riesgo que corre desde ahora. Un atacante puede guardar hoy información cifrada y esperar a tener cómo descifrarla, así que un contrato o una base de clientes que tiene que seguir siendo secreta en 2032 ya está expuesta.

## ¿Qué tan cerca estamos?

Mi lectura es que seguimos lejos de un desastre, aunque más cerca que en septiembre. Hasta hoy nadie mostró cómo leer una transferencia o un pago con tarjeta protegidos con las claves actuales. Al mismo tiempo, dos de las empresas que más saben del tema vieron algo que les hizo adelantar varios años su propia migración, y eligieron no contar qué fue. Eso me preocupa más que cualquier titular.

Lo más parecido que recuerdo es el año 2000. El famoso error del milenio iba a apagar bancos, aviones y redes eléctricas, y no apagó casi nada, por eso mucha gente lo recuerda como una falsa alarma. Salió bien porque gobiernos y empresas pasaron años corrigiendo sistemas antes del 31 de diciembre de 1999. Con la criptografía no hay una fecha así. Nadie sabe cuándo el cifrado actual va a dejar de alcanzar, y quien lo logre primero quizá no lo anuncie.

Una persona puede hacer poco más que mantener al día el celular, la computadora y el navegador, que es por donde llegan los algoritmos nuevos. El trabajo grande está en las instituciones que guardan datos durante décadas: bancos, registros de identidad, historias clínicas, el sistema tributario, la justicia. En Paraguay muchos de esos sistemas son viejos y se actualizan con presupuestos cortos, así que la migración termina siendo una decisión de política pública. Mejor tomarla con tiempo que después de un incidente.

En una empresa alcanza con empezar por algo modesto: saber dónde usa cifrado, revisar primero lo más antiguo y preguntarles al banco, al procesador de pagos, al proveedor del ERP y a la nube con qué fecha migran. No es una emergencia, pero tampoco conviene quedar entre los últimos.
