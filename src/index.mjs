/**
 * 德国电子发票 Leitweg-ID (BT-10) 校验器 — 零依赖 ISO 7064 Mod 97-10 实现。
 * 遵循 KoSIT 规范格式: <Grobadressierung>[-<Feinadressierung>]-<Prüfziffer>
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const GERMAN_LEITWEG_PREFIXES = JSON.parse(
  fs.readFileSync(path.join(__dirname, '..', 'data', 'german_leitweg_prefixes.json'), 'utf8')
);

function mod97(numStr) {
  let rem = 0;
  for (let i = 0; i < numStr.length; i++) {
    rem = (rem * 10 + (numStr.charCodeAt(i) - 48)) % 97;
  }
  return rem;
}

/**
 * 计算 ISO 7064 Mod 97-10 两位校验码
 */
export function calculateCheckDigits(base) {
  const clean = String(base || '').replace(/-/g, '').toUpperCase();
  if (!/^[0-9A-Z]+$/.test(clean)) {
    throw new TypeError(`Invalid Leitweg-ID base characters: ${base}`);
  }
  let expanded = '';
  for (let i = 0; i < clean.length; i++) {
    const code = clean.charCodeAt(i);
    expanded += code >= 48 && code <= 57 ? clean[i] : String(code - 55);
  }
  const cd = 98 - mod97(expanded + '00');
  return cd < 10 ? `0${cd}` : String(cd);
}

/**
 * 根据粗地址前缀匹配联邦或 16 个联邦州信息
 */
export function lookupRegion(coarseId) {
  const s = String(coarseId || '');
  return GERMAN_LEITWEG_PREFIXES.find((r) => s.startsWith(r.prefix)) || null;
}

/**
 * 校验完整的 Leitweg-ID（结构 + 校验码 + 州/联邦归属）
 */
export function validateLeitwegId(raw) {
  const normalized = String(raw || '').trim().toUpperCase();
  const m = normalized.match(/^([0-9]{2,12})(?:-([A-Z0-9]{1,30}))?-([0-9]{2})$/);
  if (!m) {
    return {
      valid: false,
      error: 'INVALID_FORMAT',
      normalized,
      expectedCheckDigits: null,
      region: null
    };
  }
  const coarse = m[1];
  const fine = m[2] || null;
  const checkDigits = m[3];
  const expected = calculateCheckDigits(coarse + (fine || ''));
  const valid = checkDigits === expected;
  return {
    valid,
    error: valid ? null : 'CHECK_DIGIT_MISMATCH',
    normalized,
    coarse,
    fine,
    checkDigits,
    expectedCheckDigits: expected,
    region: lookupRegion(coarse)
  };
}
