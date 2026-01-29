import crypto from 'crypto';

const algorithm = 'aes-256-cbc';
const key = Buffer.from(process.env.TOKEN_ENCRYPTION_KEY!, 'hex');
const ivLength = 16;

export function decrypt(text: string) {
    const [ivHex, encryptedHex] = text.split(':');
    const iv = Buffer.from(ivHex, 'hex');
    const encrypted = Buffer.from(encryptedHex, 'hex');

    const decipher = crypto.createDecipheriv(algorithm, key, iv);
    return Buffer.concat([
        decipher.update(encrypted),
        decipher.final(),
    ]).toString();
}
