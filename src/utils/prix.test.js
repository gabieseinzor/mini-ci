import { describe, it, expect } from "vitest";
import { prixTTC, appliquerRemise } from "./prix.js";

describe("prixTTC", () => {
  it("ajoute 20 % de TVA par défaut", () => {
    expect(prixTTC(100)).toBe(120);
  });

  it("accepte un autre taux", () => {
    expect(prixTTC(100, 5.5)).toBe(105);
  });
});

describe("appliquerRemise", () => {
  it("retire 10 % du prix", () => {
    expect(appliquerRemise(200, 10)).toBe(180);
  });

  it("ne change rien avec 0 % de remise", () => {
    expect(appliquerRemise(50, 0)).toBe(50);
  });
});
