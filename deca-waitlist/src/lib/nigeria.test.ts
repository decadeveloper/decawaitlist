import { describe, expect, it } from "vitest";
import { AREA_KEYS, STATES, areasFor, lgasFor } from "./nigeria";

const COUNTS: Record<string, number> = { Abia: 17, Adamawa: 21, "Akwa Ibom": 31, Anambra: 21, Bauchi: 20, Bayelsa: 8, Benue: 23, Borno: 27, "Cross River": 18, Delta: 25, Ebonyi: 13, Edo: 18, Ekiti: 16, Enugu: 17, "FCT Abuja": 6, Gombe: 11, Imo: 27, Jigawa: 27, Kaduna: 23, Kano: 44, Katsina: 34, Kebbi: 21, Kogi: 21, Kwara: 16, Lagos: 20, Nasarawa: 13, Niger: 25, Ogun: 20, Ondo: 18, Osun: 30, Oyo: 33, Plateau: 17, Rivers: 23, Sokoto: 23, Taraba: 16, Yobe: 17, Zamfara: 14 };
describe("Nigerian locations", () => {
  it("has every state with its official number of LGAs and no duplicates", () => {
    expect([...STATES].sort()).toEqual(Object.keys(COUNTS).sort());
    for (const s of STATES) { expect(lgasFor(s).length, s).toBe(COUNTS[s]); expect(new Set(lgasFor(s)).size, s).toBe(COUNTS[s]); }
    expect(STATES.reduce((n, s) => n + lgasFor(s).length, 0)).toBe(774);
  });
  it("attaches area shortcuts only to real LGAs", () => {
    const all = new Set(STATES.flatMap((s) => lgasFor(s).map((l) => `${s}/${l}`)));
    for (const k of AREA_KEYS) expect(all.has(k), k).toBe(true);
    expect(areasFor("Delta", "Uvwie")).toContain("Effurun"); expect(lgasFor("Lagos")).toContain("Ikeja"); expect(lgasFor("Nowhere")).toEqual([]);
  });
});
