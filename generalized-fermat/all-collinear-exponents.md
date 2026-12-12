# All collinear exponents over a fixed number field

**Decided slice.** Given an explicit number field K, return a finite list of all noncyclotomic solutions t^n+(1−t)^n=1 with t(1−t)≠0 and n≥3, and the primitive-sixth-root family with exponent n≡±1 mod 6 if K contains it. This includes composite and even exponents as well as every prime exponent.

The local bound |v(t)|,|v(1−t)|≤floor(e/(ℓ−1)) gives one finite set of possible bad places. In its S-unit group, compute x+y=1 once and enumerate common roots by the gcd of the free coordinates and the two torsion congruences. At exponent 9 a ratio really is a nonunit, showing why the extension is needed.

[Full proof](https://github.com/eliottcassidy2000/math/blob/d3159a83c58f6ea68773cf82b71c948b8fb3e351/research/lagrange_fermat_line_all_exponents_finite_valuation_support_20261212.md). No decision procedure for arbitrary off-line Fermat solutions follows.
