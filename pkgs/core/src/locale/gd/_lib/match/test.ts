import { describe, expect, it } from "vitest";
import { format } from "../../../../format/index.ts";
import { parse } from "../../../../parse/index.ts";
import { gd } from "../../index.ts";

describe("gd quarter parsing", () => {
  const reference = new Date(2000, 0, 1);

  it.each(["QQQQ yyyy", "qqqq yyyy"])(
    "round-trips all four quarter names with %s",
    (pattern) => {
      for (const month of [0, 3, 6, 9]) {
        const date = new Date(2024, month, 1);
        const text = format(date, pattern, { locale: gd });
        expect(parse(text, pattern, reference, { locale: gd })).toEqual(date);
      }
    },
  );

  it("still accepts numeric quarter labels", () => {
    expect(parse("3tr cairteal", "QQQQ", reference, { locale: gd })).toEqual(
      new Date(2000, 6, 1),
    );
  });
});
