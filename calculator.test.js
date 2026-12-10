const { calculateDiscount, calculateVAT } = require("./calculator");
describe("calculateDiscount()", () => {
 test("powinien obliczyć rabat 10%", () => {
 expect(calculateDiscount(100, 10)).toBe(90);
 });
 test("powinien obliczyć rabat 50%", () => {
 expect(calculateDiscount(200, 50)).toBe(100);
 });
 test("rabat 0% powinien pozostawić cenę bez zmian", () => {
 expect(calculateDiscount(150, 0)).toBe(150);
 });
 test("rabat 100% powinien dać cenę zero", () => {
 expect(calculateDiscount(150, 100)).toBe(0);
 });
 test("powinien zaokrąglać wynik do dwóch miejsc", () => {
 expect(calculateDiscount(19.99, 10)).toBe(17.99);
 });
 test("nie powinien akceptować ujemnej ceny", () => {
 expect(() => calculateDiscount(-100, 10))
 .toThrow("Cena nie może być ujemna.");
 });
 test("nie powinien akceptować rabatu większego niż 100%", () => {
 expect(() => calculateDiscount(100, 150))
 .toThrow("Rabat musi być z zakresu 0-100.");
 });
 test("nie powinien akceptować ujemnego rabatu", () => {
 expect(() => calculateDiscount(100, -10))
 .toThrow("Rabat musi być z zakresu 0-100.");
 });
 test("nie powinien akceptować tekstu jako ceny", () => {
 expect(() => calculateDiscount("100", 10))
 .toThrow("Cena musi być liczbą.");
 });
 test("nie powinien akceptować wartości NaN", () => {
 expect(() => calculateDiscount(NaN, 10))
 .toThrow("Cena musi być liczbą.");
 });


 test("powinien obliczyć rabat 25% dla produktu o cenie 80zl", () => {
 expect(calculateDiscount(80, 25)).toBe(60);
 });


  test("owinien obliczyć cenę z domyślnym VAT 23%", () => {
 expect(calculateVAT(100)).toBe(123);
 });
//  test("powinien obliczyć rabat 50%", () => {
//  expect(calculateDiscount(200, 50)).toBe(100);
//  });
 test("vat 0% powinien pozostawić cenę bez zmian", () => {
 expect(calculateVAT(150, 0)).toBe(150);
 });
//  test("rabat 100% powinien dać cenę zero", () => {
//  expect(calculateDiscount(150, 100)).toBe(0);
//  });
//  test("powinien zaokrąglać wynik do dwóch miejsc", () => {
//  expect(calculateDiscount(19.99, 10)).toBe(17.99);
//  });
 test("nie powinien akceptować ujemnej ceny", () => {
 expect(() => calculateVAT(-100))
 .toThrow("Cena netto nie może być ujemna.");
 });
//  test("nie powinien akceptować rabatu większego niż 100%", () => {
//  expect(() => calculateDiscount(100, 150))
//  .toThrow("Rabat musi być z zakresu 0-100.");
//  });
//  test("nie powinien akceptować ujemnego rabatu", () => {
//  expect(() => calculateDiscount(100, -10))
//  .toThrow("Rabat musi być z zakresu 0-100.");
//  });
//  test("nie powinien akceptować tekstu jako ceny", () => {
//  expect(() => calculateDiscount("100", 10))
//  .toThrow("Cena musi być liczbą.");
//  });
 test("nie powinien akceptować wartości NaN jako ceny", () => {
 expect(() => calculateVAT(NaN))
 .toThrow("Cena musi być liczbą.");
 });



 test("nie powinien akceptować null, undefined oraz Infinity dla ceny", () => {
  expect(() => calculateDiscount(null, 10)).toThrow("Cena musi być liczbą.");
  expect(() => calculateDiscount(undefined, 10)).toThrow("Cena musi być liczbą.");
  expect(() => calculateDiscount(Infinity, 10)).toThrow("Cena musi być liczbą.");
  expect(() => calculateDiscount(-Infinity, 10)).toThrow("Cena musi być liczbą.");
});

test("nie powinien akceptować null, undefined oraz Infinity dla rabatu", () => {
  expect(() => calculateDiscount(100, null)).toThrow("Rabat musi być liczbą.");
  expect(() => calculateDiscount(100, undefined)).toThrow("Rabat musi być liczbą.");
  expect(() => calculateDiscount(100, Infinity)).toThrow("Rabat musi być liczbą.");
});


test.each([
  [100, 10, 90],
  [200, 50, 100],
  [80, 25, 60],
  [150, 0, 150],
  [150, 100, 0],
  [19.99, 10, 17.99],
])(
  "dla ceny %p i rabatu %p%% powinien zwrócić %p",
  (price, discount, expected) => {
    expect(calculateDiscount(price, discount)).toBe(expected);
  }
);



test("powinien zastosować rabat 20% dla kodu STUDENT20", () => {
  expect(calculateDiscount(100, 0, "STUDENT20")).toBe(80);
  expect(calculateDiscount(100, 10, "student20")).toBe(80);
});

test("powinien zgłosić błąd dla nieznanego kodu rabatowego", () => {
  expect(() => calculateDiscount(100, 0, "BRAK_KODU")).toThrow(
    "Nieprawidłowy kod rabatowy."
  );
});

test("powinien zgłosić błąd, gdy kod rabatowy nie jest tekstem", () => {
  expect(() => calculateDiscount(100, 0, 123)).toThrow(
    "Kod rabatowy musi być tekstem."
  );
});

})