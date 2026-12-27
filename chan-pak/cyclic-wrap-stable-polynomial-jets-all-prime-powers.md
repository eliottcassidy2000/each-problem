# All-precision stable group of the cyclic wrap on polynomial jets

Let M_(p,s)^ε be the module of functions on Z/p^s obtained by evaluating integral p-adic polynomials f of parity ε∈{+1,−1} with f(0)=0. Put Lf(x)=x²f(x)+x[f(x+1)−f(x−1)]. For p=3 the eventual image under L has additive invariant factors
```
stable M_(3,s)^ε  ≅  direct sum over j≥0 with (−1)^j=ε and w(j)<s
                         Z/3^(s−w(j)),
w(j)=j+v₃(j!).
```
At s=2 this gives 9 even states and 3 odd states, matching the [literal mod-nine atlas's wrap collapse](https://github.com/eliottcassidy2000/each-problem/commit/1ab8aff758dd991ec3c2be217af0efceffe06149). At s=3 the even factors are 27 and 3, and the odd factor is 9. At large s each parity has log₃ stable cardinality s²/6+O(s log s), not a single perpetually surviving scalar. This concerns the polynomial module, not whether each high-precision state is a single tournament's jet.

## Local charts and module weights

Use centered representatives r mod p with −r also represented, and write x=r+pt. On each disk expand in e_j(t)=p^j(t)_j. The coefficients are integral because a polynomial in x is an integral polynomial in pt whose powers expand by Stirling numbers into this basis. Conversely every finite set of chart polynomials in pt can be prescribed modulo p^s: use the polynomial CRT for pairwise comaximal powers (x−r)^s in Z_p[x]. Terms of local degree ≥s evaluate to zero on the disk. Evaluation of e_j gives p^j j! binom(t,j); binomial inversion on t=0,1,… shows that its coefficient is independent modulo p^(s−w_p(j)), with w_p(j)=j+v_p(j!), and that these are all the relations. Impose parity by projection (p odd) and delete the constant at center zero. This gives the evaluation module, not a merely formal truncated polynomial ring.

## Reduction of L on each graded layer

Use the graded layers p^iM/p^(i+1)M. A coefficient at j is present iff w_p(j)<s−i. In each layer, moving x by ±1 moves its representative disk and replaces t by t plus an integer; the shift of e_j has the same top coefficient, and all lower coefficients are multiples of p. Multiplication by x=r+pt preserves or raises j at this level: pt e_j=e_(j+1)+pj e_j. Thus L is triangular by degree on the layer. At a fixed j the chart vector satisfies g(−r)=ε(−1)^j g(r), and the diagonal block is
```
g(r) → r² g(r)+r[g(r+1)−g(r−1)]  over F_p.
```
The zero coordinate maps to zero (and is absent already for j=0). Restricting to g(0)=0 changes no stable dimension, even when that coordinate exists, since the induced map on its quotient is zero.

At p=3 the two unit coordinates both become g(1)+g(−1) on this restricted block. It follows that the stable rank of each j block is one if ε(−1)^j=+1, and zero otherwise. For a finite module with endomorphism, sufficiently high image and kernel are complementary. Taking stable image is exact for invariant submodules and quotients (equivalently use a sufficiently high power of L that is identity on the invertible part). Apply this first to triangular degree blocks and then to the p^i layers. Also stable(p^i M)=p^i stable(M). Thus the dimension at layer i is the number of eligible j with w(j)<s−i. These layer dimensions give exactly the elementary divisors stated above.

This also yields an all-odd-prime reduction: in the same direct sum use w_p(j), and repeat each cyclic factor by the stable rank of the (p−1)/2 dimensional unit block of parity ε(−1)^j over F_p. No claim is made here that these finite base ranks have a common closed form.

## Independent finite replay

Use monomials of the specified parity below D=min{d : v_p(d!)≥s}, because (x)_D is monic and vanishes everywhere modulo p^s. Evaluate on every residue, apply L by circular shifts on the value row, and obtain image invariant factors by modular elimination with minimum-valuation pivots. Iterate until cardinality stops decreasing. At s=1,…,6 the base-3 logarithms of stable sizes (even,odd) are (1,0),(2,1),(4,2),(6,3),(8,5),(11,7), and all the invariant factors match. For s=6 the full even size exponents are 23,21,19,17,16,15,14,13,12,11 before stabilizing; the eventual factors have exponents 6,4,1. The published positive-integer [wrap balancing](https://github.com/eliottcassidy2000/each-problem/commit/03d0c33975f397e69038a41c5a09577438189b8c) uses a different filtration and is compatible.

Three archive lenses: [Cayley Newton Smith resonance](https://github.com/eliottcassidy2000/math/blob/2f348cea914c57b99b5ab980891f254fb7808e5f/05-knowledge/results/ramanujan_full_root_cayley_first_resonance_and_newton_smith_20261211.md) tracks factorial valuation after scaling, [shifted Ferrers diagonal](https://github.com/eliottcassidy2000/math/blob/2f348cea914c57b99b5ab980891f254fb7808e5f/research/shannon-bsd-short-jet-all-powers-shifted-ferrers-diagonal.md) separates determinantal data from a single surviving coefficient, and [widened wrap aperture](https://github.com/eliottcassidy2000/math/blob/2f348cea914c57b99b5ab980891f254fb7808e5f/research/collatz-widened-absolute-code-thirteen-step-aperture-frontier.md) separates adding observation precision from physically reaching every value.
