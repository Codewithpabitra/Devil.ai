const sharp = require("sharp");
const crypto = require("crypto");

const MAGIC = Buffer.from("DVL1");
const HEADER_LEN = 8; // magic (4 bytes) + payload length (4 bytes)
const PNG_SIG = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

const isPng = (buf) => buf.subarray(0, 8).equals(PNG_SIG);

// Draw the encrypted bytes as the pixels of an RGB PNG (looks like TV static)
const bytesToNoiseImage = async (payload, aspect = 1) => {
  const pixels = Math.ceil((HEADER_LEN + payload.length) / 3);
  const width = Math.max(1, Math.round(Math.sqrt(pixels * aspect)));
  const height = Math.ceil(pixels / width);

  // unused pixels are filled with random bytes, so they look like noise too
  const raw = crypto.randomBytes(width * height * 3);
  MAGIC.copy(raw, 0);
  raw.writeUInt32BE(payload.length, 4);
  payload.copy(raw, HEADER_LEN);

  return sharp(raw, { raw: { width, height, channels: 3 } })
    .png({ compressionLevel: 1 })
    .toBuffer();
};

// Read the pixels back and recover the encrypted bytes
const noiseImageToBytes = async (pngBuffer) => {
  const { data, info } = await sharp(pngBuffer)
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  if (info.channels !== 3 || !data.subarray(0, 4).equals(MAGIC)) {
    throw new Error("Not a Devil.ai encrypted image");
  }
  const len = data.readUInt32BE(4);
  if (HEADER_LEN + len > data.length) throw new Error("Corrupted encrypted image");
  return data.subarray(HEADER_LEN, HEADER_LEN + len);
};

// Guess the file extension of the decrypted bytes
const detectExt = (buf) => {
  if (buf.subarray(0, 3).equals(Buffer.from([0xff, 0xd8, 0xff]))) return "jpg";
  if (isPng(buf)) return "png";
  if (buf.subarray(0, 3).toString() === "GIF") return "gif";
  if (buf.subarray(0, 4).toString() === "RIFF" && buf.subarray(8, 12).toString() === "WEBP") return "webp";
  return "bin";
};

module.exports = { bytesToNoiseImage, noiseImageToBytes, detectExt, isPng };