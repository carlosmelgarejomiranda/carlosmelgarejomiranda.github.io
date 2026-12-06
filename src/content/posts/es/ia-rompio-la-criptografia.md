---
title: "¿La IA rompió la criptografía que protege internet? Lo que pasó de verdad y qué hacer en tu empresa"
description: "Un rumor recorrió el mundo en una semana: un laboratorio de IA habría roto la matemática que protege bancos, pagos y correos. No hay pruebas de eso. Pero lo que sí pasó merece una reunión con tu equipo de sistemas."
consequence: "Nadie demostró que la IA rompa el cifrado actual, pero el tiempo para modernizar la seguridad de tu empresa se acortó: hoy toca inventariar, no entrar en pánico."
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
  - title: "Here's what you need to know about AI's potential threat to encryption"
    outlet: "MIT Technology Review, 30 nov. 2026"
    url: "https://www.technologyreview.com/2026/11/30/1150115/explain-ai-potential-threat-encryption/"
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

## El rumor

A fines de noviembre, el informático Scott Aaronson escribió en su blog que estaba «virtualmente seguro» de que Anthropic y OpenAI tenían resultados importantes sobre criptoanálisis, según MIT Technology Review. Elon Musk y otros amplificaron la publicación y, en pocos días, se convirtió en un titular: **la IA habría roto RSA**, la matemática que protege buena parte de las transferencias bancarias, los pagos con tarjeta y los certificados de los sitios web.

Si fuera cierto, sería una noticia del tamaño de una crisis financiera.

## Lo que se sabe

**Nadie rompió RSA-2048**, el estándar actual. Al 1 de diciembre no había ningún paper, ningún ataque reproducible ni ninguna clave factorizada que lo demostrara.

Lo que sí pasó es menos espectacular, pero importante:

- **Un récord de ingeniería.** En septiembre, un investigador de Anthropic factorizó una clave RSA de 896 bits, la más grande lograda en público. Usó la IA para adaptar el software y coordinar miles de procesadores gráficos. No hubo una matemática nueva: la IA hizo buena parte del trabajo de ingeniería, y el cálculo tomó unos diez días.
- **Un resultado teórico sobre la criptografía «del futuro».** El 30 de noviembre, Anthropic publicó cuatro trabajos, descubiertos por un modelo interno de Claude. No tratan sobre RSA sino sobre los nuevos estándares pensados para resistir a las computadoras cuánticas. Los propios autores dicen que, para los tamaños de clave que se usan, el método es mucho más lento que los existentes.
- **Una revisión independiente.** Un grupo de 21 criptógrafos formado para evaluar estos avances concluyó que el ataque está lejos de amenazar los estándares actuales, pero que es razonable esperar que mejore.

## La lectura de negocio

Los canales de divulgación tienen razón en algo: esto cambió la conversación. Pero no por el titular, sino por el ritmo.

**1. El problema no es el cifrado fuerte, sino el viejo.** Las claves RSA de 1.024 bits, que todavía aparecen en sistemas internos, certificados viejos y equipos que nadie actualizó, quedaron más cerca de poder romperse a un costo razonable. Ahí está el riesgo real para una empresa mediana.

**2. La IA acelera a todos, también a los atacantes.** Si un modelo puede hacer en días el trabajo de ingeniería de un equipo, el tiempo entre «esto es teórico» y «esto es un ataque» se acorta. Los planes de seguridad pensados a diez años hay que pensarlos a tres.

**3. Los datos de hoy se pueden leer mañana.** Un atacante puede guardar hoy información cifrada y esperar a poder descifrarla. Contratos, datos de clientes y estrategias que tienen que seguir siendo secretos en 2032 ya están en juego.

## Lo que yo le pediría al equipo de sistemas esta semana

- **Un inventario**: dónde usamos cifrado, con qué algoritmo y de qué tamaño. Hay que empezar por todo lo que tenga RSA de 1.024 bits o menos.
- **Una pregunta a los proveedores**: banco, procesador de pagos, ERP y nube. ¿Cuál es su plan de migración a criptografía poscuántica?
- **Flexibilidad**: que ningún sistema nuevo tenga el algoritmo de cifrado «soldado» en el código. Cambiarlo tiene que ser un ajuste, no un proyecto.
- **Nada de pánico**: las claves actuales bien configuradas siguen siendo seguras. Esto se trata con un plan, no con una urgencia.

La noticia no es que la IA haya roto internet. La noticia es que la IA ya trabaja en los problemas más difíciles de la matemática, y que la seguridad de tu empresa tiene que estar preparada para eso.
