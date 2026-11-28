# MetroBus Lima — despliegue

La aplicación React se construye desde `Semana9_caja-main (2)/Semana9_caja-main/frontend` mediante el `vercel.json` de la raíz.

La API serverless usa `api/index.js` en la raíz para evitar nombres de función con espacios. La API conserva la conexión `DATABASE_URL` al proyecto Neon existente.

Los perfiles disponibles son cliente, empleado, administrador y cajero. El número de tarjeta se valida con exactamente 10 dígitos y la caja registra apertura, cobros, vuelto y cierre de turno.
