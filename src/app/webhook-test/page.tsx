'use client';

import { useState } from 'react';

export default function WebhookTestPage() {
  const [result, setResult] = useState<string>('');
  const [loading, setLoading] = useState(false);

  const testWebhook = async () => {
    setLoading(true);
    setResult('Probando webhook...');

    try {
      const verifyToken = '179e1c889ccc40b4796c2c982b25c573ba4fb2d88919dd5f6f029397214ae117';
      const challenge = 'test_challenge_12345';
      
      const url = `/api/webhooks/whatsapp?hub.mode=subscribe&hub.verify_token=${encodeURIComponent(verifyToken)}&hub.challenge=${encodeURIComponent(challenge)}`;
      
      const response = await fetch(url, {
        method: 'GET',
      });

      const text = await response.text();
      
      if (response.ok && text === challenge) {
        setResult(`✅ ¡WEBHOOK FUNCIONANDO CORRECTAMENTE!\n\nRespuesta: ${text}\nStatus: ${response.status}\n\n✓ El webhook está listo para Meta`);
      } else {
        setResult(`❌ Error en webhook\n\nStatus: ${response.status}\nRespuesta: ${text}\n\nDebería devolver: ${challenge}`);
      }
    } catch (error) {
      setResult(`❌ Error: ${error instanceof Error ? error.message : 'Unknown error'}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-lg p-8 border-2 border-gray-200">
          <h1 className="text-4xl font-black text-gray-900 mb-4">
            🔍 Prueba de Webhook WhatsApp
          </h1>
          <p className="text-gray-600 mb-8">
            Esta página prueba que tu webhook está configurado correctamente antes de conectarlo con Meta.
          </p>

          <div className="space-y-6">
            <div className="p-6 bg-gray-50 rounded-xl border border-gray-200">
              <h2 className="text-xl font-bold text-gray-900 mb-3">📋 Configuración Actual</h2>
              <div className="space-y-2 text-sm font-mono">
                <div className="flex gap-2">
                  <span className="text-gray-600">Verify Token:</span>
                  <span className="text-gray-900">179e1c88...ae117</span>
                </div>
                <div className="flex gap-2">
                  <span className="text-gray-600">Webhook URL:</span>
                  <span className="text-gray-900">/api/webhooks/whatsapp</span>
                </div>
              </div>
            </div>

            <button
              onClick={testWebhook}
              disabled={loading}
              className="w-full px-8 py-4 bg-gray-900 text-white font-bold uppercase tracking-wider rounded-xl hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 hover:scale-105 hover:shadow-xl"
            >
              {loading ? '🔄 Probando...' : '🚀 Probar Webhook'}
            </button>

            {result && (
              <div className={`p-6 rounded-xl border-2 font-mono text-sm whitespace-pre-wrap ${
                result.includes('✅') 
                  ? 'bg-green-50 border-green-200 text-green-900' 
                  : 'bg-red-50 border-red-200 text-red-900'
              }`}>
                {result}
              </div>
            )}

            <div className="p-6 bg-blue-50 rounded-xl border border-blue-200">
              <h3 className="text-lg font-bold text-blue-900 mb-3">📝 Próximos Pasos</h3>
              <ol className="space-y-2 text-blue-800 text-sm">
                <li>1️⃣ Haz clic en "Probar Webhook" arriba</li>
                <li>2️⃣ Si ves ✅, tu webhook está listo</li>
                <li>3️⃣ Usa Ngrok para exponer tu servidor localmente</li>
                <li>4️⃣ Configura el webhook en Meta con tu URL de Ngrok</li>
              </ol>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
