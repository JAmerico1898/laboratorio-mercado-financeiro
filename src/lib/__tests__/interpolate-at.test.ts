import { applyMethod, interpolateAt } from "../interpolation";
import { flatForward } from "../interpolation/flat-forward";
import { METHOD_ORDER } from "../types";

const x = [21, 63, 126, 252, 504, 756, 1260];
const y = [0.105, 0.108, 0.111, 0.113, 0.118, 0.12, 0.122];

describe("interpolateAt", () => {
  it("evaluates flat-forward exactly at the queried maturity", () => {
    const q = [100, 300, 1000];
    expect(interpolateAt("flat-forward", x, y, q)).toEqual(flatForward(x, y, q));
  });

  it.each(METHOD_ORDER)("%s matches applyMethod on its own grid", (method) => {
    const { xSmooth, ySmooth } = applyMethod(method, x, y);
    const picks = [0, 137, 251, 499];
    const direct = interpolateAt(method, x, y, picks.map((i) => xSmooth[i]));
    picks.forEach((i, k) => expect(direct[k]).toBeCloseTo(ySmooth[i], 10));
  });
});
