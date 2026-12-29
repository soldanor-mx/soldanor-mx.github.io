# SOLDANOR — Soldadura del Noroeste

Sitio público de servicios de herrería y soldadura en Mazatlán, Sinaloa.

## Arquitectura

- HTML, CSS y JavaScript estáticos publicados mediante GitHub Pages.
- Formulario industrial y residencial con envío por correo mediante una Edge Function de Supabase y una integración privada con Google Apps Script.
- Contacto alternativo por WhatsApp con mensaje preparado; el visitante debe confirmar el envío.
- La clave publicable de Supabase es la única clave del cliente. No almacenar credenciales privadas, archivos de clientes ni información de solicitudes en este repositorio.

## Implementación

Publicar la rama principal desde la raíz del repositorio. Las solicitudes electrónicas se gestionan en el backend privado del negocio. Los secretos de correo se mantienen en Supabase y Google Apps Script.

Las imágenes ilustrativas no representan trabajos reales de SOLDANOR.
