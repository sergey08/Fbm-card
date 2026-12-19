# **FBM Card 0.2.26b2 · Corrección «Illegal constructor» en Próximos partidos (beta)**

## English

- Fix over v0.2.26b1: the **Próximos partidos** card failed in the editor with "Illegal constructor (custom element class must be registered...)". The next-matches view class extended `HTMLElement` but was never registered and was constructed directly; it is now registered as `fbm-next-matches-card` and created with `document.createElement`, like the competition view. A regression test covers the registration. Everything else from v0.2.26b1 is unchanged.

Beta for validation in Home Assistant. The stable release is still v0.2.25.

After updating from HACS, restart Home Assistant and reload the panel.

## Español

- Corrección sobre la v0.2.26b1: la tarjeta **Próximos partidos** fallaba en el editor con «Illegal constructor (custom element class must be registered...)». La vista de próximos partidos extendía `HTMLElement` pero nunca se registraba y se construía directamente; ahora se registra como `fbm-next-matches-card` y se crea con `document.createElement`, como la vista de competición. Un test de regresión cubre el registro. El resto de la v0.2.26b1 queda igual.

Versión beta para validación en Home Assistant. La estable sigue siendo v0.2.25.

Tras actualizar desde HACS, reinicia Home Assistant y recarga el panel.
