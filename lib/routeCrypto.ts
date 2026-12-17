import CryptoJS from "crypto-js";

const SECRET_KEY =process.env.NEXT_PUBLIC_ROUTE_SECRET!;

const toBase64Url = (base64: string) => {
  return base64
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, ""); 
};

const fromBase64Url = (base64Url: string) => {
  let base64 = base64Url?.replace(/-/g, "+")?.replace(/_/g, "/");

  while (base64.length % 4) {
    base64 += "=";
  }

  return base64;
};

export const encryptParam = (data: any) => {
  const encrypted = CryptoJS.AES.encrypt(
    JSON.stringify(data),
    SECRET_KEY
  ).toString();

  return toBase64Url(encrypted);
};

export const decryptParam = (cipherText: any | null) => {
  if (!cipherText) return null;

  try {
    const base64 = fromBase64Url(cipherText);

    const bytes = CryptoJS.AES.decrypt(base64, SECRET_KEY);
    const decrypted = bytes.toString(CryptoJS.enc.Utf8);

    return decrypted ? JSON.parse(decrypted) : null;
  } catch (err) {
    console.error("Decrypt failed:", err);
    return null;
  }
};
