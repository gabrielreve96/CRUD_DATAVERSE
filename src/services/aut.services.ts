import { config } from '../config';

/* =====================================================
   CACHE SIMPLE DE TOKEN
===================================================== */

let cachedToken: string | null = null;
let tokenExpiresAt: number = 0;

/* =====================================================
   OBTENER TOKEN (CLIENT CREDENTIALS)
===================================================== */

export async function getAccessToken(): Promise<string> {
  const now = Date.now();

  // Si el token sigue siendo válido, reutilizarlo
  if (cachedToken && now < tokenExpiresAt) {
    return cachedToken;
  }

  const tokenUrl = `https://login.microsoftonline.com/${config.TENANT_ID}/oauth2/v2.0/token`;

  const body = new URLSearchParams();
  body.append("client_id", config.CLIENT_ID);
  body.append("client_secret", config.CLIENT_SECRET);
  body.append("grant_type", "client_credentials");
  body.append("scope", `${config.DATAVERSE_URL}/.default`);

  const response = await fetch(tokenUrl, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body,
  });

  const text = await response.text();

  if (!response.ok) {
    throw new Error(`TOKEN ERROR → ${text}`);
  }

  const json = JSON.parse(text);

  cachedToken = json.access_token;
  // expiración con margen de seguridad
  tokenExpiresAt = now + (json.expires_in - 60) * 1000;

  return cachedToken!;
}