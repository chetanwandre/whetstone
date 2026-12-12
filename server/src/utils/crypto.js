import crypto from "crypto";

const ALGORITHM = "aes-256-gcm";

// Read the key from .env and turn it into 32 raw bytes
function getKey() {
  const hex = process.env.TOKEN_ENCRYPTION_KEY;
  if (!hex || hex.length !== 64) {
    throw new Error("TOKEN_ENCRYPTION_KEY must be 64 hex characters in server/.env");
  }
  return Buffer.from(hex, "hex");
}

// Turns a normal string into "iv:authTag:encryptedData" (all hex)
export function encrypt(plainText) {
  const iv = crypto.randomBytes(12); // fresh random value for every encryption
  const cipher = crypto.createCipheriv(ALGORITHM, getKey(), iv);

  const encrypted = Buffer.concat([
    cipher.update(plainText, "utf8"),
    cipher.final(),
  ]);
  const authTag = cipher.getAuthTag();

  return [iv, authTag, encrypted].map((part) => part.toString("hex")).join(":");
}

// Turns "iv:authTag:encryptedData" back into the original string
export function decrypt(payload) {
  const [ivHex, tagHex, dataHex] = payload.split(":");

  const decipher = crypto.createDecipheriv(
    ALGORITHM,
    getKey(),
    Buffer.from(ivHex, "hex")
  );
  decipher.setAuthTag(Buffer.from(tagHex, "hex"));

  const decrypted = Buffer.concat([
    decipher.update(Buffer.from(dataHex, "hex")),
    decipher.final(),
  ]);

  return decrypted.toString("utf8");
}