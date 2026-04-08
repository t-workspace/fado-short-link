import * as CRC32 from 'crc-32';

const BASE62 = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';

export function encodeBase62(num: number): string {
  if (num === 0) return BASE62[0];
  let res = '';
  while (num > 0) {
    res = BASE62[num % 62] + res;
    num = Math.floor(num / 62);
  }
  return res;
}

export function generateShortHash(
  longUrl: string,
  collisionCount: number = 0,
): string {
  const textToHash =
    collisionCount > 0 ? `${longUrl}[collision:${collisionCount}]` : longUrl;
  const hashInt = CRC32.str(textToHash) >>> 0;
  return encodeBase62(hashInt);
}
