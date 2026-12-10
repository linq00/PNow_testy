
const PROMO_CODES = {
  STUDENT20: 20,
};

/**
* Oblicza cenę produktu po uwzględnieniu rabatu.
* @param {number} price - Cena produktu
* @param {number} discount - Rabat w procentach (0-100)
* @returns {number} Cena po rabacie
*/
function calculateDiscount(price, discount, promoCode = null) {
 if (typeof price !== "number" || !Number.isFinite(price)) {
 throw new Error("Cena musi być liczbą.");
 }
 if (typeof discount !== "number" || !Number.isFinite(discount)) {
 throw new Error("Rabat musi być liczbą.");
 }
 if (price < 0) {
 throw new Error("Cena nie może być ujemna.");
 }
 if (discount < 0 || discount > 100) {
 throw new Error("Rabat musi być z zakresu 0-100.");
 }

let effectiveDiscount = discount;

  if (promoCode !== null && promoCode !== undefined) {
    if (typeof promoCode !== "string") {
      throw new Error("Kod rabatowy musi być tekstem.");
    }
    const normalizedCode = promoCode.trim().toUpperCase();
    if (normalizedCode.length > 0) {
      if (!(normalizedCode in PROMO_CODES)) {
        throw new Error("Nieprawidłowy kod rabatowy.");
      }
      effectiveDiscount = PROMO_CODES[normalizedCode];
    }
  }

  const result = price * (1 - effectiveDiscount / 100);
  return Math.round(result * 100) / 100;


}

function calculateVAT(price, vat = 23){
 if (typeof price !== "number" || !Number.isFinite(price)) {
 throw new Error("Cena musi być liczbą.");
 }
 if (typeof vat !== "number" || !Number.isFinite(vat)) {
 throw new Error("vat musi być liczbą.");
 }
 if (price < 0) {
 throw new Error("Cena netto nie może być ujemna.");
 }
 if (vat < 0 || vat > 100) {
 throw new Error("vat musi być z zakresu 0-100.");
 }
 if (typeof price !== "number" || !Number.isFinite(price)) {
  throw new Error("Cena musi być liczbą.");
}
if (typeof price !== "number" || !Number.isFinite(price)) {
  throw new Error("Cena musi być liczbą.");
}
 const result = price * (1+ vat / 100);
 return Math.round(result * 100) / 100;
}

module.exports = { calculateDiscount, calculateVAT };
