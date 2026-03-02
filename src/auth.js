const crypto = require("crypto");

const SCRYPT_KEYLEN = 64;

function scryptAsync(password, salt) {
  return new Promise((resolve, reject) => {
    crypto.scrypt(password, salt, SCRYPT_KEYLEN, (err, derivedKey) => {
      if (err) {
        reject(err);
        return;
      }
      resolve(derivedKey);
    });
  });
}

async function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString("hex");
  const derivedKey = await scryptAsync(password, salt);
  return `scrypt$${salt}$${derivedKey.toString("hex")}`;
}

async function verifyPassword(password, storedHash) {
  if (!storedHash || typeof storedHash !== "string") {
    return false;
  }
  const parts = storedHash.split("$");
  if (parts.length !== 3 || parts[0] !== "scrypt") {
    return false;
  }

  const [, salt, expectedHex] = parts;
  if (!salt || !expectedHex) {
    return false;
  }

  const expected = Buffer.from(expectedHex, "hex");
  const actual = await scryptAsync(password, salt);

  if (expected.length !== actual.length) {
    return false;
  }
  return crypto.timingSafeEqual(expected, actual);
}

function createSessionToken() {
  return crypto.randomBytes(32).toString("hex");
}

function normalizeUsername(value) {
  return String(value || "").trim();
}

function validateUsername(username) {
  if (username.length < 3 || username.length > 24) {
    return false;
  }
  return /^[A-Za-z0-9_\-\u0400-\u04FF]+$/.test(username);
}

function validatePassword(password) {
  if (typeof password !== "string") {
    return false;
  }
  return password.length >= 6 && password.length <= 128;
}

module.exports = {
  hashPassword,
  verifyPassword,
  createSessionToken,
  normalizeUsername,
  validateUsername,
  validatePassword
};
