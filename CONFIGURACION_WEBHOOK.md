# 🚀 Configuración del Webhook de WhatsApp para AP Coatings

## ✅ Estado Actual: Credenciales Configuradas

Tu archivo `.env.local` ya está configurado con:
- ✅ WHATSAPP_PHONE_NUMBER_ID
- ✅ WHATSAPP_API_TOKEN  
- ✅ WHATSAPP_WEBHOOK_VERIFY_TOKEN
- ✅ OPENAI_API_KEY

---

## 📋 PASO 1: Obtener la URL Pública del Webhook

Necesitas una URL pública para que Meta pueda enviar los mensajes a tu servidor.

### Opción A: Usando Ngrok (Desarrollo/Pruebas) - RECOMENDADO

1. **Instalar Ngrok** (si no lo tienes):
   ```bash
   # macOS
   brew install ngrok
   
   # Windows (con Chocolatey)
   choco install ngrok
   
   # O descarga desde: https://ngrok.com/download
   ```

2. **Ejecutar tu servidor Next.js**:
   ```bash
   npm run dev
   # o
   bun dev
   ```

3. **En otra terminal, ejecutar Ngrok**:
   ```bash
   ngrok http 3000
   ```

4. **Copiar la URL HTTPS** que te da Ngrok (algo como: `https://abc123.ngrok.io`)

5. **Tu webhook URL será**:
   ```
   https://abc123.ngrok.io/api/webhooks/whatsapp
   ```

### Opción B: Desplegar en Producción (Vercel/Netlify)

Si ya tienes tu sitio desplegado, tu URL será:
```
https://tu-dominio.com/api/webhooks/whatsapp
```

---

## 🔧 PASO 2: Configurar el Webhook en Meta

1. **Ve a tu App de Meta**:
   - https://developers.facebook.com/apps
   - Selecciona tu app

2. **Ir a WhatsApp → Configuración**:
   - Menú lateral → **"WhatsApp"** → **"Configuración"** (o "Configuration")

3. **Sección "Webhook"**:
   - Busca la sección **"Webhook"**
   - Clic en **"Editar"** o **"Edit"**

4. **Configurar Callback URL**:
   - **Callback URL**: `https://tu-url.ngrok.io/api/webhooks/whatsapp`
   - **Verify Token**: `179e1c889ccc40b4796c2c982b25c573ba4fb2d88919dd5f6f029397214ae117`
   
5. **Clic en "Verificar y Guardar"** (Verify and Save)

6. **Suscribirse a Eventos**:
   - Después de verificar, verás opciones para suscribirte a eventos
   - Marca: **"messages"**
   - Clic en **"Suscribir"** (Subscribe)

---

## 🧪 PASO 3: Probar el Bot

### Prueba Manual:
1. Abre WhatsApp en tu teléfono
2. Envía un mensaje al número de prueba de Meta (que te dieron en la configuración)
3. El bot debería responder automáticamente con información de AP Coatings

### Ejemplos de mensajes para probar:
```
Hola
¿Qué productos tienen?
Necesito barniz para madera
Información sobre recubrimientos en polvo
¿Tienen certificaciones?
Quiero cotización
```

---

## 📊 PASO 4: Monitorear el Bot

### Ver logs en tu terminal:
Deberías ver mensajes como:
```
📨 Webhook recibido: {...}
📱 Mensaje de +34XXX: Hola
✅ Mensaje enviado correctamente
```

### Verificar en Meta:
- Ve a tu app → WhatsApp → Webhooks
- Verás un historial de webhooks enviados y sus respuestas

---

## ⚠️ IMPORTANTE: Webhook Temporal (Ngrok)

Si usas Ngrok para pruebas:
- La URL cambia cada vez que reinicias Ngrok
- Debes actualizar la URL en Meta cada vez
- Para URL permanente: considera Ngrok Pro o despliega a producción

---

## 🎯 PRÓXIMOS PASOS

Una vez funcionando:

1. **Personalizar Respuestas**:
   - Edita el prompt del sistema en `src/app/api/webhooks/whatsapp/route.ts`
   - Añade más información específica de productos
   - Ajusta el tono y estilo de las respuestas

2. **Añadir Funcionalidades**:
   - Envío de imágenes de productos
   - Botones interactivos
   - Listas de productos
   - Integración con CRM

3. **Desplegar a Producción**:
   - Vercel, Railway, o tu servidor
   - Actualizar webhook URL en Meta
   - Configurar dominio personalizado

---

## 🆘 Solución de Problemas

### El webhook no se verifica:
- ✅ Verifica que el servidor esté corriendo
- ✅ Confirma que la URL de Ngrok sea HTTPS
- ✅ Verifica el WHATSAPP_WEBHOOK_VERIFY_TOKEN

### Los mensajes no llegan:
- ✅ Confirma que estás suscrito al evento "messages"
- ✅ Revisa los logs de tu terminal
- ✅ Verifica las credenciales en .env.local

### El bot no responde:
- ✅ Verifica que OPENAI_API_KEY sea válida
- ✅ Confirma que tengas saldo en tu cuenta de OpenAI
- ✅ Revisa los logs para ver errores específicos

---

## 📞 Contacto para Soporte

Si necesitas ayuda adicional:
- Documentación oficial: https://developers.facebook.com/docs/whatsapp
- OpenAI API: https://platform.openai.com/docs

---

**¡Tu bot está listo para funcionar! Solo necesitas configurar el webhook en Meta y empezar a probar.** 🎉
