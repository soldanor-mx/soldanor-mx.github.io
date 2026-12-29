# Taller de Herrería y Soldadura Industrial del Noroeste

Sitio estático dirigido por Celso David Benavidez Ochoa, con inicio dividido por audiencia, páginas de servicios industriales y residenciales, galería filtrable y formularios que preparan solicitudes para WhatsApp.

## Abrir el sitio

Abre `index.html` en un navegador o ejecuta desde esta carpeta:

```bash
python3 -m http.server 8000
```

Después visita `http://localhost:8000`.

## Datos que debes completar antes de publicar

Edita `business-config.js`:

- Agrega los teléfonos oficiales de WhatsApp en formato internacional, solo con dígitos y sin `+`, espacios ni guiones.
- Añade años de experiencia y cantidades de proyectos únicamente cuando el taller los haya confirmado.
- Si no se configuran los números, las solicitudes no se envían; la página muestra un aviso.

Reemplaza las fotografías de referencia por imágenes propias o con licencia adecuada, y actualiza textos de ubicación, alcance, servicios, reseñas, garantías, certificaciones y políticas con información comprobable. La galería y el comparador están marcados como ilustrativos.

La página industrial identifica a Celso David Benavidez Ochoa según la información proporcionada, pero su retrato, trayectoria, calificaciones, normas aplicables, certificaciones AWS/ASME, capacidades NDT y garantías necesitan confirmación documental antes de presentarse como verificadas. Actualmente no hay un dossier de certificados descargable.

La cotización residencial es un recorrido frontend de tres pasos que solicita tipo de proyecto, ubicación, descripción y datos de contacto con validación de correo y teléfono. Prepara un mensaje para el WhatsApp residencial configurado. No calcula presupuestos, envía mensajes automáticamente ni guarda los datos introducidos; el usuario revisa y envía el mensaje desde WhatsApp.

## Límites de esta versión

Es un prototipo frontend: no tiene backend, base de datos, envío de correo ni almacenamiento de solicitudes. El formulario industrial pide empresa, contacto, teléfono, correo, descripción y fecha; valida localmente archivos PDF, DWG y ZIP de hasta 25 MB, pero no los sube. Si se contacta por WhatsApp, los archivos deben adjuntarse manualmente. Los recursos descargables son archivos de texto generados en el navegador, no documentos técnicos certificados.
