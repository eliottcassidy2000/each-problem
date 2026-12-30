# Five-site Fermat–Weber octic: exact real-root phase and golden ratio threshold

Dec 30 2026. Source: Kai Tang and Mingyang Li, [median.tex](https://github.com/Asctoneriko/fermat-weber-five-sites/blob/main/paper/median.tex), and their [classification](https://github.com/Asctoneriko/fermat-weber-five-sites). The source reports the degree set {1,2,6,8} for reflection-symmetric rational sites and squarefreeness of the octic. This deduction uses the squarefreeness theorem as stated, not a new Lean kernel run.

Write the two pairs (0,+-b),(k,+-c), b,c>0, (k,b-c) != (0,0), and axial site (z,0). Set p=t/sqrt(t²+b²), q=(t-k)/sqrt((t-k)²+c²), S=p+q, D=p-q. Source factorization of the normalized octic is (4S²-1)(4D²-1).

**Exact real signatures:** the octic has 2,4,or 6 distinct real roots, never 8. The equation S=+-1/2 always contributes the two distinct physical stationary endpoints t_-<t_+. The actual minimizer is exactly the clipping of z to [t_-,t_+], since S is strictly increasing and the derivative of |t-z| jumps by 2 at z. This gives the entire one-parameter axial-site variation without solving the octic repeatedly.

For the other roots, D tends to 0 at each infinity and its critical equation is
b^(4/3)((t-k)^2+c²)=c^(4/3)(t²+b²).
This is a nonzero polynomial of degree at most two under the parameter restriction. Thus D has at most two critical points and each horizontal line can be met at most three times. At levels +-1/2 the crossings are simple by the cited squarefreeness; because the limits at infinity lie on the same side of either level, each count is even and hence 0 or 2. The two factors cannot share a real root (again squarefreeness; directly p or q would have to be zero and the other have abs=1/2, forcing a nonzero rational ratio sqrt(3)). This proves the possible signatures.

### A literal golden cubing boundary
Take k=0, b>c, let r=b/c, s=r^(2/3)>1. The positive-half-line magnitude of D is maximal at t=c*s/sqrt(s+1), obtained from the critical equation. There p=1/sqrt(s²+s+1), q=s/sqrt(s²+s+1). Hence
 max |D|=(s-1)/sqrt(s²+s+1).
This is greater than 1/2 iff s²-3s+1>0, or r>phi³=2+sqrt(5). At rational r equality is impossible. So the signature is EXACTLY two real roots when 1<r<2+sqrt(5), six when r>2+sqrt(5). Rational examples r=2 and r=5 realize both. The latter has four spurious roots even though the minimizer is unique. Choose z=1 for actual noncollinear five sites.

### A complementary rational square threshold
For c=b,k>0, D is positive, symmetric about k/2 and strictly increases/decreases on its two sides. Its maximum is k/sqrt((k/2)^2+b²), greater than 1/2 iff b²<15 k²/4. Thus exactly four real roots below that threshold, and two above (equality again irrational for rational b/k). Example k=8,b=1 gives four. This rational comparison and the golden cubing comparison are distinct real phases of the same degree-eight elimination.

The real root count is not the algebraic degree; the paper's b=3 and b=7 examples pick different irreducible factors by the signed condition. The missing extra invariant for other problems is whether the mathematically admissible branch is the physical one, not whether a squared polynomial has a root. Three earlier mechanisms to compare: [quaternary golden crown](https://github.com/eliottcassidy2000/math/blob/34fd58028e7c907ebe1fc9dd787577b288a86572/research/cauchy-crypto086-quaternary-golden-degree-four-crown.md), [golden prefix versus rational precision](https://github.com/eliottcassidy2000/math/blob/34fd58028e7c907ebe1fc9dd787577b288a86572/05-knowledge/results/harmonic_bypass_exact_prefix_readout_golden_and_rational_20261210.md), and [golden Chan–Pak trace](https://github.com/eliottcassidy2000/math/blob/34fd58028e7c907ebe1fc9dd787577b288a86572/research/chan-pak-golden-trace.md). None is a proof of Chan–Pak or Collatz.
