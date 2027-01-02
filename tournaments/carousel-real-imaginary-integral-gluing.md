# Real/imaginary integral gluing of the carousel cyclotomic staircase

AI-assisted theorem, extending the [carousel ordinary/skew order](https://github.com/eliottcassidy2000/each-problem/commit/110255cf7afc7297d998094e1b5cc1849f918cd0). Fix odd d>1, f=phi(d)=2g, primitive w, mu=-w/(1+w), lambda=1+2mu. Let O=Z[mu]=Z[w] and R=Z[lambda]. Conjugation sends mu to -1-mu, lambda to -lambda. Set nu=mu*conj(mu) = w/(1+w)^2, so mu^2+mu+nu=0 and lambda^2=1-4nu.

## Separate integral parity shores

The real integer ring O^+=Z[w+w^-1]=Z[nu]: indeed nu=1/(2+w+w^-1) is a unit, and its inverse belongs to Z[nu] by the integral unit polynomial. Both equality and unit status also follow from the ordinary spectral magnitude theorem. Since mu satisfies the monic quadratic above, O=O^+ direct_sum mu O^+; uniqueness follows from independence over the real field. If a+b mu is anti-invariant, then conjugate =a-b-b mu, hence b=2a, so O^-=lambda O^+. Consequently O^++O^- is the sublattice O^+ + 2 mu O^+, and
```
O/(O^++O^-) = O^+/2O^+ = (Z/2)^g (additively).
```
The two eigenspaces are a direct sum over Q but not over Z.

By uniqueness of the lambda power basis, conjugation invariants in R consist exactly of the even powers, and anti-invariants exactly of the odd powers. Hence
```
R^+ = Z[lambda^2] = Z[4nu],
R^- = lambda R^+,
R = R^+ direct_sum R^-.
```
Each marked parity inclusion R^+⊂O^+ and R^-⊂O^- has Smith factors 4^j for j=0,...,g-1. The real order conductor (R^+:O^+) is exactly 4^(g-1)O^+: top-coefficient functional on the nu power basis gives the unimodular multiplication pairing, so any multiplier into R^+ is divisible coefficientwise by 4^(g-1); the reverse inclusion is immediate. This is the parity refinement of the independently computed full conductor 2^(f-1)O.

## Reconstruct the full staircase and conjugation action

Use the integral basis (nu^j, mu nu^j) on each two-coordinate cell j. R is generated in that cell by 4^j nu^j and 4^j lambda nu^j; subtracting the first from the second yields 2*4^j mu nu^j. Thus the full quotient O/R splits as cells
```
Q_j = (Z/4^j) × (Z/(2*4^j)),   j=0,...,g-1.
sigma(a,b) = (a-b,-b) in these modular coordinates.
```
This recovers factors 1,2,4,8,...,2^(f-1) and identifies WHICH parity copies the gluing extends. The kernel of O/R→O/(O^++O^-) is two copies of O^+/R^+, but the extension of each nontrivial cell is not split as an additive group (one cyclic factor is doubled rather than adding an independent order-two factor).

An exact check of the involution register: with m=4^j, invariants of Q_j have b=0 or m and arbitrary a, hence size 2m. The norm 1+sigma maps (a,b) to (2a-b,0), surjecting onto the first coordinate. Therefore ker(sigma-1)/im(1+sigma) is Z/2. Likewise ker(1+sigma) has size 2m (b=2a mod m), and im(sigma-1) has size m, so the odd Tate quotient is Z/2. Including the trivial m=1 first coordinate gives the same statement. In either parity the full Tate cohomology therefore is (Z/2)^g, rather than a zero contribution predicted by rational direct-sum reasoning.

The calculation uses the [marked integral lattice atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-integral-lattice/README.md). Historical lenses: [separating the endpoint AP stratum](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L22643-L22651), [guarded emission sidecar](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L37457-L37465), [physical versus coarse pressure SCC](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L58933-L58941): the integral parity seam is a genuinely missing adjacent-coordinate mark. This is not a proof about arbitrary tournament integer orders or Hamilton count.
