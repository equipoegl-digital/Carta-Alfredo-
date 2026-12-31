# Carta interactiva Parrillas Alfredo (demo)

Carta con pedidos por mesa, sincronizada entre móviles con Firebase Firestore.
Sin publicidad de Muse: es código propio, alojado en GitHub Pages.

## Enlaces de mesa (con llave, para grabar en cada chip NFC o QR)
- Mesa 1: https://equipoegl-digital.github.io/Carta-Alfredo-/?mesa=1&llave=aca6cc805e0c
- Mesa 2: https://equipoegl-digital.github.io/Carta-Alfredo-/?mesa=2&llave=2d8159bd3521
- Mesa 3: https://equipoegl-digital.github.io/Carta-Alfredo-/?mesa=3&llave=00b5d5e43e7a
- Mesa 4: https://equipoegl-digital.github.io/Carta-Alfredo-/?mesa=4&llave=099c6422f1c6
- Mesa 5: https://equipoegl-digital.github.io/Carta-Alfredo-/?mesa=5&llave=77c4d3ace181
- Mesa 6: https://equipoegl-digital.github.io/Carta-Alfredo-/?mesa=6&llave=c44050a4706b
- Mesa 7: https://equipoegl-digital.github.io/Carta-Alfredo-/?mesa=7&llave=31c1b9b82ff9
- Mesa 8: https://equipoegl-digital.github.io/Carta-Alfredo-/?mesa=8&llave=7c68be8e2966
- Mesa 9: https://equipoegl-digital.github.io/Carta-Alfredo-/?mesa=9&llave=bf015938a4e4
- Mesa 10: https://equipoegl-digital.github.io/Carta-Alfredo-/?mesa=10&llave=0a5bfd74c8c9
- Camarero 1 (mesas 1 a 5): https://equipoegl-digital.github.io/Carta-Alfredo-/personal.html?camarero=1
- Camarero 2 (mesas 6 a 10): https://equipoegl-digital.github.io/Carta-Alfredo-/personal.html?camarero=2
- Caja: https://equipoegl-digital.github.io/Carta-Alfredo-/caja.html

Graba cada enlace de mesa en su chip NFC o QR. El enlace no cambia nunca:
la llave va dentro del enlace.

## Seguridad por mesa (llave en el chip)
1. El cliente apoya el móvil en el chip de su mesa y la carta reconoce la
   llave de esa mesa, sin escribir nada. La sesión dura 10 minutos y
   apoyando otra vez se renueva. Sin llave se ve la carta, pero no se pide.
2. Primer pedido de la mesa: al camarero le salta «Mesa X quiere pedir» y
   acepta con un toque. Desde ahí todos los móviles de esa mesa pueden
   pedir sin más aprobaciones.
3. Al pulsar **Cobrado**, se limpia la cuenta y la sesión muere: quien se
   llevó el móvil con la carta abierta ya no puede pedir para los
   siguientes clientes, y el siguiente grupo necesita aprobación nueva.

## Cómo probarlo
1. Abre el enlace de Mesa 1 (con llave): sale «Esperando a que el camarero
   acepte tu mesa».
2. En Camarero 1 (contraseña simple de demo) acepta «Mesa 1 quiere pedir».
3. Ya puedes pedir desde Mesa 1. Haz un pedido y luego pulsa **Cobrado**
   en Camarero 1 o en Caja.
4. La página de Mesa 1 se bloquea sola: «Sesión cerrada». Vuelve a abrir
   el enlace, como apoyando otra vez en el chip, y necesitará aprobación
   nueva.

## Más seguridad incluida
- Contraseña de personal simple de demo, guardada solo como huella SHA-256
  en el código, con bloqueo de 5 minutos tras 5 fallos y sesión de 8 horas
  por pestaña. Con locales reales se pondrá una seria.
- Límite anti-inundación por mesa y sesión: mínimo 30 segundos entre
  pedidos y máximo 5 pedidos en 10 minutos.
- Precios fijados por el sistema: el móvil solo manda producto y cantidad;
  nombre, precio y total salen de la carta al pedir, al mostrar y al cobrar.

## Importante antes de venderla a un local real
Es una demo: Firestore está abierto sin login, así que un técnico podría
escribir datos directamente saltándose la página. Antes de usarla con
clientes reales hay que añadir autenticación del personal y reglas
estrictas de Firestore.
Cada restaurante debe usar un `localId` distinto (`&local=nombre`) para no
mezclar datos.

## Nota técnica (2026-12-31)

Las reglas de Firestore publicadas el 2026-12-27 solo permiten las
colecciones `pedidos` y `agotados`; la colección `mesas` devuelve 403 y
por eso la entrada con llave no creaba sesión. El estado de sesiones por
mesa vive ahora en el documento `agotados/mesas` (campo `sesiones`), que
sí está permitido. Antes de usarla en un local real hay que publicar
`firestore.rules` en Firebase y añadir autenticación de personal.
