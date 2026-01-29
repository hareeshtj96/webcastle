export function normalizePhone(phone?: string) {
    if (!phone) return null;
    if (phone.startsWith('+')) return phone;
    return `+91${phone}`;
}