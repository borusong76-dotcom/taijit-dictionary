/**
 * 台語白話字(POJ)、臺羅(TL)、數字調與混寫輸入容錯正規化函式
 * 與 taijit_search_normalizer.py 規則完全一致
 */
export function normalizeTaiwanesePinyin(text) {
  if (!text) return "";
  let s = text.toLowerCase().trim();
  s = s.replace(/o͘/g, "oo").replace(/ou/g, "oo").replace(/ⁿ/g, "nn");
  s = s.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  s = s.replace(/chh/g, "tsh").replace(/ch/g, "ts");
  s = s.replace(/ek\b/g, "ik").replace(/eng\b/g, "ing");
  s = s.replace(/oa/g, "ua").replace(/oe/g, "ue");
  s = s.replace(/[1-9]/g, "");
  s = s.replace(/[-–—_/]+/g, " ");
  s = s.replace(/\s+/g, " ").trim();
  return s;
}
