# Three arbitrary off-lattice outliers preserve the ten-speed progression margin

This answers the next case of the [two-outlier eleven-core result](https://github.com/eliottcassidy2000/each-problem/commit/2d614bdf625e6d456d2e3f4feedf8a39630b4d3c). Let p≥11 be prime and d≥1. Add at most three positive off-lattice speeds v (d does not divide v) to {d,2d,...,(p−1)d}. The maximum minimum distance to an integer remains exactly 1/p. In particular p=11 gives the ten-speed core with three arbitrary off-lattice speeds. No restriction on their sizes or distinct off-lattice residues is needed.

The p core circle points 0,dt,...,(p−1)dt give the usual spacing upper bound 1/p. Precisely the times t=k/(pd) with p not dividing k attain it: every gap between adjacent circle points must then equal 1/p, and conversely any nonzero residue k modulo p gives the full uniform grid.

## Odd-bank count

Sample k uniformly from the odd residues modulo 2pd with p not dividing k. For outlier v put g=gcd(v,d), D=d/g≥2, w=v/g, so vt=k w/(pD) is the value to test. The ratio uses the same k for all outliers.

If p does not divide w, multiplication by w permutes the admissible residues modulo pD, and preserves oddness if D is even. If D is odd, the projection from the odd bank onto residues modulo pD is uniform over residues not divisible by p. A bad residue has representative of absolute value strictly less than D. Its proportion is at most 2/(p−1): for odd D, at most 2(D−1) residues out of (p−1)D; for even D, at most D odd residues out of (p−1)D/2.

If p divides w, write w=pz. Then p does not divide D (since gcd(w,D)=1), so the p restriction is independent of the k residue mod D and of parity. Bad residues have |kz| modulo D, measured by least absolute representative, at most j=floor((D−1)/p).
- For odd D the bad proportion is (1+2j)/D≤1/3, with equality only D=3. If j≥1, 3+6j<11j+1≤D; if j=0 use D≥3.
- For even D the bad proportion is 4 ceil(j/2)/D≤1/3, since kz is odd and 12 ceil(j/2)≤11j+1≤D when j≥1. Equality is possible only p=11, D=12. For j=0 the proportion is zero.

Thus the odd-bank union bound is strict unless there are exactly three outliers and each is of the exceptional kind: p|w with D=3 or p=11 and D=12. In that case switch to the named even phase k=2. For D=3, ||2z/D||=1/3; for D=12 it is at least 2/12 because z is coprime to 12. All three and the core then meet the target. The even phase has not been used in the odd-bank counts; it is an independent escape at equality.

This argument concerns a specified dilated progression, not the unrestricted Lonely Runner problem.

## Archive lenses

- [S147 square-sum common-neighbor obstruction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S147.md): a finite bank needs a common surviving phase, not separate compatible pairs.
- [S170 holonomy and sheet sidecars](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S170.md): counting only the odd sheet is valid until equality; the even witness is a separate piece of state.
- [S259 delayed parity frontier](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S259.md): an exceptional parity boundary can carry the first successful hit rather than merely reducing the count.
