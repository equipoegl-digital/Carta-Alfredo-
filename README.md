# Carta Alfredo independiente (sin Muse)

## Enlaces (Netlify de Enol)
- Mesa 1: https://gleeful-travesseiro-fa118c.netlify.app/?mesa=1
- Mesa 2: https://gleeful-travesseiro-fa118c.netlify.app/?mesa=2
- Mesa 3: https://gleeful-travesseiro-fa118c.netlify.app/?mesa=3
- Mesa 4: https://gleeful-travesseiro-fa118c.netlify.app/?mesa=4
- Mesa 5: https://gleeful-travesseiro-fa118c.netlify.app/?mesa=5
- Camareros/cocina: https://gleeful-travesseiro-fa118c.netlify.app/personal.html

Graba cada enlace en su chip NFC con NFC Tools (Escribir → Añadir un registro → URL).

## Actualizar la carta en Netlify
1. Entra en netlify.com con Google.
2. Abre tu sitio `gleeful-travesseiro-fa118c`.
3. Pestaña **Deploys** → arrastra la carpeta `carta-alfredo` descomprimida (con index.html, personal.html y datos.js dentro).
4. Espera a que ponga **Published** y prueba los enlaces de arriba.

## Importante: datos entre móviles
Esta versión usa localStorage: el pedido solo llega si cliente y camarero usan el mismo navegador.
Para que el pedido del móvil del cliente llegue al móvil del camarero hay que conectar Firebase (Firestore) o Supabase, gratis para empezar. En `datos.js` está marcado: `CONECTAR FIREBASE/SUPABASE AQUÍ`.
Cada restaurante debe usar un `localId` distinto (`&local=nombre`) para no mezclar datos.

Sin publicidad de Muse: es código tuyo, alojado en tu cuenta.

## GitHub Pages
- Mesa 1: https://enolcito.github.io/Carta-Alfredo-/?mesa=1
- Mesa 2: https://enolcito.github.io/Carta-Alfredo-/?mesa=2
- Mesa 3: https://enolcito.github.io/Carta-Alfredo-/?mesa=3
- Mesa 4: https://enolcito.github.io/Carta-Alfredo-/?mesa=4
- Mesa 5: https://enolcito.github.io/Carta-Alfredo-/?mesa=5
- Camareros: https://enolcito.github.io/Carta-Alfredo-/personal.html

## Firebase Firestore
Código listo en datos.js (pedidos/agotados por locales/{localId}, tiempo real con onSnapshot).
Falta pegar FIREBASE_CONFIG pública del proyecto carta-alfredo y publicar firestore.rules en Firebase Console → Firestore → Rules.
Sin configuración sigue en localStorage (mismo navegador).
