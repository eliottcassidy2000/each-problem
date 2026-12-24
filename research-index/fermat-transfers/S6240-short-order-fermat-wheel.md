# S6240 — large Fermat/Mersenne wheels with only quadratic logarithmic suffix

[Source crossing switches](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_crossing_switch_wheel_20261128/README.md) gives K reserved suffix bits for a modulus M=2^e m:
K=7+(2[3|m]+max(e−2,0)+3ceil(log₂(m/gcd(m,87))))(d+3+2(e+2)),
where d is the first positive multiple of lcm(2,ord_m(2)) at least 2e+ceil(log₂(m/gcd(m,87)))+6. With N≥2^{6K} the literal +2 window has size ≤200000·2^K N^{1/3}. Its general growing-modulus bound uses d=O(M+log M). Here a short-order wheel drastically enlarges M.

If m divides 2^q−1, then ord_m(2)|q, so d≤2e+log₂ m+7+2q and
K=O((1+e+log m)(1+q+e+log m)).
In particular the Fermat product
m=∏_{j=0}^{s−1}(2^{2^j}+1)=2^{2^s}−1
has exact binary order q=2^s (a smaller positive exponent gives a strictly smaller nonzero residue 2^k−1). Thus K=O((e+2^s)^2)=O(log² M) irrespective of primality of the Fermat factors. The same holds for M=2^e(2^q−1) for arbitrary positive q (with m=1 when q=1), a larger Mersenne family. This is not a bound for arbitrary M with many primes whose binary orders are unrelated.

For a quantitative uniform regime, let q+e=o(sqrt(log₂ N)), so K=o(log N) and the window is N^{1/3+o(1)}. For example q=⌊sqrt(log₂ N)/log₂ log₂ N⌋ and e≤q give wheel M=2^{Θ(q)}, much larger than the general polylogarithmic M scale, while all requested admissible residues are retained. Each pair lies inside every sufficiently large strict c-power shell for c>3/2 if q+e=o(sqrt(log h)), because the good window is h^{c/3+o(1)}=o(h^{c−1}). Taking R=−1 modulo the wheel ensures the lower and upper counts avoid every prime factor of M, whether or not the Fermat factors are prime. In particular for q=2^s the entire Fermat divisor bank through s−1 is avoided. This does not assert avoidance of all small primes: e.g. 7 never divides this odd Fermat product. The general primorial wheel is the appropriate tool for that separate objective.

Concrete e=0, q=2^s: n=q−floor(log₂ 3) ~ q (3|m when s≥1 and 29 may also occur); in any event n≤q. For q≥8 d≤2q if q even, and K≤7+(2+3q)(2q+7), giving a completely explicit quadratic upper bound. Proof is just the first-multiple inequality and substitution into source's already verified construction. No new unproved analytic estimate of shifted-prime periods is invoked.

Archive lenses: [cube-root wheel](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_cube_root_wheel_20261128/README.md), [Thue–Morse Fermat grids](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/thue_morse_fermat_lonely_grid_20261127/README.md), [Fermat polygon period splitting](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/fermat_polygon_chord_energies_and_period_splits_20261127/README.md). Compare [Weil's compact-period alignment bank](https://github.com/eliottcassidy2000/each-problem/commit/c4bbb61c36f5d445152a64fc32bbc5a87de711ad): modulus size and the actual period register can differ exponentially, and preserving the latter is essential. No general Chan–Pak or Fermat-prime conclusion.
