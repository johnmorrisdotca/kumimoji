// One cloth list across the family: the package's own table is held to the family's by this test.

import { FAMILY_CLOTHS } from "@johnmorrisdotca/kazoku-ui/family-template";
import { describe, expect, it } from "vitest";
import { clothVars, isCloth, KUMIMOJI_CLOTHS } from "./ui/cloth.ts";

describe("the cloths", () => {
  it("are the family's five, colour for colour", () => {
    expect(KUMIMOJI_CLOTHS).toEqual(FAMILY_CLOTHS);
  });
  it("name only what is a cloth, and a name that is not one changes nothing", () => {
    expect(isCloth("wood")).toBe(true);
    expect(isCloth("toString")).toBe(false);
    expect(clothVars("nothing")).toEqual({});
    expect(clothVars("blue")["--km-felt"]).toBe(KUMIMOJI_CLOTHS.blue.felt);
  });
});
