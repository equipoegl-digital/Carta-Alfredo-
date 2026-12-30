# Carta interactiva Parrillas Alfredo (demo)

Carta con pedidos por mesa, sincronizada entre móviles con Firebase Firestore.
Sin publicidad de Muse: es código propio, alojado en GitHub Pages.

## Enlaces
- Mesas 1 a 10: https://equipoegl-digital.github.io/Carta-Alfredo-/?mesa=1
  (cambia el número final por la mesa, del 1 al 10)
- Camarero 1 (mesas 1 a 5): https://equipoegl-digital.github.io/Carta-Alfredo-/personal.html?camarero=1
- Camarero 2 (mesas 6 a 10): https://equipoegl-digital.github.io/Carta-Alfredo-/personal.html?camarero=2
- Caja: https://equipoegl-digital.github.io/Carta-Alfredo-/caja.html

Graba cada enlace de mesa en su chip NFC o QR. El enlace no cambia nunca.

## Seguridad por mesa (código de sesión)
Cada mesa tiene un código de 4 cifras:
1. El camarero y la caja ven el código de cada mesa en su pantalla.
2. Al sentarse, el cliente abre la carta de su mesa y escribe el código
   que le dice el camarero. Sin código puede ver la carta, pero no pedir.
3. Al pulsar **Cobrado**, se limpia la cuenta, la sesión se cierra y se
   genera un código nuevo. El código anterior deja de valer al instante:
   quien se llevó el móvil con la carta abierta ya no puede pedir para
   los siguientes clientes de esa mesa.
4. A los siguientes clientes se les dice el código nuevo.

## Cómo probarlo
1. Abre Camarero 1 y mira el código de la Mesa 1.
2. Abre Mesa 1, escribe ese código y haz un pedido.
3. En Camarero 1 o en Caja pulsa **Cobrado** en la Mesa 1.
4. La página de Mesa 1 se bloquea sola: «Sesión cerrada».
5. Escribe el código nuevo que muestra el camarero/caja y ya puedes pedir.

## Más seguridad incluida
- Contraseña de personal larga, guardada solo como huella SHA-256 en el
  código (no se lee en claro), con bloqueo de 5 minutos tras 5 fallos y
  sesión de 8 horas por pestaña.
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
