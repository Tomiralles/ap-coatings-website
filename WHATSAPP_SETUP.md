# 🤖 WhatsApp AI Bot Setup Guide

## ✅ Sistema Implementado

Se ha integrado un **agente de IA profesional** con WhatsApp Cloud API (Meta) y OpenAI GPT-4.

### 📋 Características:

- ✅ **Respuestas automáticas 24/7** con inteligencia artificial
- ✅ **Contexto conversacional** (recuerda mensajes anteriores)
- ✅ **Conocimiento especializado** sobre AP Coatings y productos industriales
- ✅ **Rate limiting** para prevenir spam
- ✅ **Seguridad** con validación de firmas HMAC-SHA256
- ✅ **Costos económicos** (~$5-15/mes para uso normal)

---

## 🚀 Configuración Paso a Paso

### **1. Crear App en Meta Developers** (15 minutos)

1. Ve a https://developers.facebook.com/apps
2. Clic en **"Create App"** → Selecciona **"Business"** → Continuar
3. Nombre: "AP Coatings WhatsApp Bot"
4. En el dashboard, clic en **"Add Product"** → Selecciona **"WhatsApp"**

### **2. Obtener Credenciales de WhatsApp**

#### **App Secret:**
1. En el menú lateral: **Settings** → **Basic**
2. Copia el **"App Secret"** (haz clic en "Show")
   - Guarda esto como: `WHATSAPP_APP_SECRET`

#### **Phone Number ID:**
1. En el menú lateral: **WhatsApp** → **Getting Started**
2. Busca la sección **"Phone Number ID"**
3. Copia el número de ID (no el número de teléfono)
   - Guarda esto como: `WHATSAPP_PHONE_NUMBER_ID`

#### **API Token (Permanente):**
1. Ve a **Business Settings** (icono de engranaje arriba a la derecha)
2. Menú lateral: **Users** → **System Users**
3. Clic en **"Add"** → Nombre: "WhatsApp API User" → Role: Admin
4. Clic en el usuario creado → **"Add Assets"**
5. Selecciona **"Apps"** → Marca tu app → **"Full Control"** → Save
6. Clic en **"Generate New Token"**
   - Selecciona tu app
   - Permisos: Marca **"whatsapp_business_messaging"** y **"whatsapp_business_management"**
   - Expiration: **"Never"** (nunca expira)
   - **Copia el token** (solo se muestra una vez - guárdalo de forma segura)
   - Guarda esto como: `WHATSAPP_API_TOKEN`

### **3. Obtener API Key de OpenAI** (5 minutos)

1. Ve a https://platform.openai.com/account/api-keys
2. Clic en **"Create new secret key"**
3. Nombre: "AP Coatings WhatsApp Bot"
4. Copia la clave (solo se muestra una vez)
   - Guarda esto como: `OPENAI_API_KEY`

**Nota:** Necesitarás añadir saldo a tu cuenta OpenAI (~$5-10 es suficiente para empezar)

### **4. Configurar Rate Limiting (Opcional pero Recomendado)**

Para evitar spam y controlar costos:

1. Ve a https://console.upstash.com
2. Crea una cuenta gratuita
3. Crea un nuevo **Redis Database** (región: más cercana a tus usuarios)
4. En el dashboard del database, copia:
   - **UPSTASH_REDIS_REST_URL**
   - **UPSTASH_REDIS_REST_TOKEN**

---

## 🔐 Variables de Entorno

Agrega estas variables a tu archivo `.env.local`:

```env
# WhatsApp Cloud API (Meta)
WHATSAPP_PHONE_NUMBER_ID=tu_phone_number_id_aqui
WHATSAPP_API_TOKEN=tu_api_token_permanente_aqui
WHATSAPP_APP_SECRET=tu_app_secret_aqui
WHATSAPP_WEBHOOK_VERIFY_TOKEN=cualquier_string_aleatorio_seguro

# OpenAI
OPENAI_API_KEY=sk-proj-xxxxxxxxxxxxx

# Upstash Redis (Opcional - Rate Limiting)
UPSTASH_REDIS_REST_URL=https://xxxxx.upstash.io
UPSTASH_REDIS_REST_TOKEN=tu_token_aqui
```

**Genera el `WHATSAPP_WEBHOOK_VERIFY_TOKEN`:**
```bash
# En tu terminal, genera un token aleatorio:
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

---

## 🌐 Configurar Webhook en Meta

### **Opción A: Usando tu dominio de producción** (Recomendado)

1. Despliega tu app a producción (Vercel, Railway, etc.)
2. En Meta Dashboard: **WhatsApp** → **Configuration** → **Webhook**
3. Clic en **"Edit"**
4. Callback URL: `https://tu-dominio.com/api/webhooks/whatsapp`
5. Verify Token: (el que generaste como `WHATSAPP_WEBHOOK_VERIFY_TOKEN`)
6. Clic en **"Verify and Save"**
7. En **"Webhook fields"**, suscríbete a:
   - ✅ **messages**
   - ✅ **message_status** (opcional)

### **Opción B: Testing local con ngrok** (Desarrollo)

1. Instala ngrok: https://ngrok.com/download
2. En tu terminal:
   ```bash
   ngrok http 3000
   ```
3. Copia la URL pública (ej: `https://abc123.ngrok.io`)
4. En Meta Dashboard, usa: `https://abc123.ngrok.io/api/webhooks/whatsapp`

**Nota:** Con ngrok, cada vez que lo inicies cambiará la URL y tendrás que actualizarla en Meta.

---

## 🧪 Verificar Configuración

### **Test 1: Verificar Variables de Entorno**

1. Ve a: `https://tu-dominio.com/api/webhooks/whatsapp/test`
2. Deberías ver algo como:
   ```json
   {
     "status": "ready",
     "configuration": {
       "webhookVerifyToken": true,
       "appSecret": true,
       "phoneNumberId": true,
       "apiToken": true,
       "openaiKey": true
     }
   }
   ```

Si alguno dice `false`, revisa que la variable esté correctamente en `.env.local`

### **Test 2: Verificar Webhook**

1. En Meta Dashboard: **WhatsApp** → **Configuration** → **Webhook**
2. Debería mostrar: ✅ **Connected**
3. Si no está conectado, verifica:
   - La URL del webhook es correcta
   - El Verify Token coincide con tu `.env.local`
   - Tu servidor está corriendo y accesible públicamente

### **Test 3: Enviar Mensaje de Prueba**

1. En Meta Dashboard: **WhatsApp** → **API Setup**
2. Busca la sección **"Send and receive messages"**
3. Añade tu número de teléfono personal
4. Envía un mensaje de prueba desde tu WhatsApp al número business
5. Deberías recibir una respuesta automática del bot 🤖

---

## 📱 Número de WhatsApp Business

### **Durante Testing:**
- Meta te proporciona un número de prueba
- Puedes enviar mensajes SOLO a números que hayas verificado manualmente
- Límite: ~50 mensajes/día

### **Para Producción:**
1. Verifica tu número de teléfono business real
2. Ve a **Business Verification** en Meta Business Manager
3. Completa el proceso de verificación de negocio (2-3 días)
4. Una vez aprobado, podrás recibir mensajes de cualquier persona

**Documentación:** https://developers.facebook.com/docs/whatsapp/cloud-api/get-started/

---

## 💰 Costos Estimados

### **WhatsApp Cloud API:**
- **Primeras 1,000 conversaciones/mes:** GRATIS 🎉
- **Después de 1,000:** ~$0.005 - $0.03 por mensaje (según país)
- **Mensajes de soporte (dentro de 24h):** GRATIS

### **OpenAI (GPT-4o-mini):**
- **Input:** $0.15 por 1M tokens (~$0.00015 por mensaje)
- **Output:** $0.60 por 1M tokens (~$0.00060 por mensaje)
- **Estimado:** ~$5-15/mes para 1,000-5,000 mensajes

### **Upstash Redis (Rate Limiting):**
- **Plan Free:** 10,000 comandos/día - GRATIS 🎉
- Suficiente para la mayoría de negocios pequeños/medianos

**Total Estimado:** ~$5-20/mes (muy económico para un agente 24/7)

---

## 🎯 Personalización del Bot

### **Editar el Prompt del AI:**

Archivo: `src/lib/whatsapp-processor.ts`

```typescript
const SYSTEM_PROMPT = `Eres el asistente virtual de AP Coatings...`;
```

Puedes personalizarlo para:
- Añadir más información sobre productos
- Cambiar el tono (más formal/casual)
- Añadir instrucciones específicas de negocio
- Incluir precios, horarios, etc.

### **Cambiar Modelo de OpenAI:**

En el mismo archivo:
```typescript
model: 'gpt-4o-mini', // Cambia a 'gpt-4o' para mejor calidad (más caro)
```

**Opciones:**
- `gpt-4o-mini` - Económico y rápido (recomendado)
- `gpt-4o` - Mejor calidad (+4x más caro)
- `gpt-3.5-turbo` - Más barato pero menos inteligente

---

## 🔍 Debugging

### **Ver Logs en Tiempo Real:**

En tu terminal (desarrollo):
```bash
npm run dev
```

Busca mensajes como:
- `📩 Mensaje de...` - Mensaje recibido
- `✅ Respuesta enviada...` - Respuesta enviada
- `❌ Error...` - Errores

### **Errores Comunes:**

**"Invalid signature":**
- Verifica que `WHATSAPP_APP_SECRET` sea correcto
- Asegúrate que el webhook esté verificado en Meta

**"Missing signature or app secret":**
- Revisa tus variables de entorno en producción
- En Vercel: Settings → Environment Variables

**"Rate limit exceeded":**
- Demasiados mensajes en poco tiempo
- Configura Upstash Redis para rate limiting

**"OpenAI API error":**
- Verifica que `OPENAI_API_KEY` sea válido
- Revisa que tengas saldo en tu cuenta OpenAI

---

## 📊 Monitoreo y Analytics

### **Ver Estadísticas en Meta:**
1. Business Manager → WhatsApp → **Insights**
2. Puedes ver:
   - Mensajes enviados/recibidos
   - Tiempo de respuesta promedio
   - Tasa de respuesta

### **Monitorear Costos OpenAI:**
1. https://platform.openai.com/usage
2. Puedes ver uso diario y establecer límites

---

## 🆘 Soporte

### **Documentación Oficial:**
- WhatsApp Cloud API: https://developers.facebook.com/docs/whatsapp/cloud-api/
- OpenAI API: https://platform.openai.com/docs/
- Next.js API Routes: https://nextjs.org/docs/app/building-your-application/routing/route-handlers

### **Comunidad:**
- Meta Developer Community: https://developers.facebook.com/community/
- OpenAI Community: https://community.openai.com/

---

## ✅ Checklist Final

Antes de ir a producción, verifica:

- [ ] Todas las variables de entorno están configuradas
- [ ] El webhook está verificado y conectado en Meta
- [ ] Has probado enviar y recibir mensajes
- [ ] El número de WhatsApp Business está verificado
- [ ] Has añadido saldo a OpenAI ($5-10 mínimo)
- [ ] Rate limiting está configurado (Upstash)
- [ ] Has personalizado el prompt del AI según tu negocio
- [ ] El botón de WhatsApp en la web apunta al número correcto

---

¡Listo! Tu agente de IA en WhatsApp está configurado y listo para atender a tus clientes 24/7 🚀
