const SESSION_MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000

function getSecret() {
  return process.env.SESSION_SECRET || 'dev-secret-change-in-production'
}

async function getKey() {
  const encoder = new TextEncoder()
  return crypto.subtle.importKey(
    'raw',
    encoder.encode(getSecret()),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign', 'verify']
  )
}

function bufferToHex(buffer: ArrayBuffer) {
  return Array.from(new Uint8Array(buffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
}

export async function createSessionToken() {
  const issuedAt = Date.now().toString()
  const key = await getKey()
  const encoder = new TextEncoder()
  const signature = await crypto.subtle.sign('HMAC', key, encoder.encode(issuedAt))
  return `${issuedAt}.${bufferToHex(signature)}`
}

export async function verifySessionToken(token: string | undefined) {
  if (!token) return false
  const [issuedAt, signature] = token.split('.')
  if (!issuedAt || !signature) return false

  const age = Date.now() - Number(issuedAt)
  if (age < 0 || age > SESSION_MAX_AGE_MS) return false

  try {
    const key = await getKey()
    const encoder = new TextEncoder()
    const sigBytes = new Uint8Array(signature.match(/.{2}/g)!.map((byte) => parseInt(byte, 16)))
    return crypto.subtle.verify('HMAC', key, sigBytes, encoder.encode(issuedAt))
  } catch {
    return false
  }
}
