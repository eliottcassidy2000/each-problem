# S110f: the scalar extrapolation fails with a sharp quantitative gap
[Actual archived S110f receipt](https://github.com/eliottcassidy2000/math/commit/40255026a46306b575a5eb78c2f4e14f23ec5ec6) reports agreement at f=1 and blames a mismatch at f>1 on free-vertex placements. The corrected even-path support count is already exact; the extrapolated energy identity, not the forest enumeration, is the failure.

Use g=n-2k>=1. By the [even-path component count](https://github.com/eliottcassidy2000/each-problem/commit/afb346826c35a5e12b14bdda5e89922686552d18), the normalized energy is S_k(g)/(n)_(2k), where
```
S_k(g)=[z^k]((1+z)/(1-z))^g
      =sum_r 2^r binom(g,r) binom(k-1,r-1).
```
Indeed sum_count 4^r=(n)_(2k) S_k(g); the archived receipt also inconsistently introduces a second f! in its proposed sum. There is NO further free-placement division: those choices are already accounted for in |N|=2^r g!, not in the distinct supports.

## Sharp relative gap
For g>=2, k>=3:
```
2^(k-1)/k! < S_k(g)/(2g^k) <= k/2^(k-1).
```
The right equality occurs exactly g=2. The left is the exact infimum as g→∞, never attained for finite g. At g=1 any k>=1 gives equality with the old scalar expression; at k=1,2 any g>=1 gives equality. These are ALL the cases.

Proof: expand exp(2g atanh z). Coefficients of S_k(g) as a polynomial in g are nonnegative, with powers k,k-2,...; leading coefficient 2^k/k!, and the g^(k-2) coefficient strictly positive for every k>=3 (choose one cubic atanh term and k-3 linear terms). Hence S_k(g)/(2g^k) is strictly decreasing in positive g. At g=2, S_k(2)=4k for every k>=1, from the rational generating function (or two-box count). This proves both bounds and sharp equality. At g=1 each coefficient is 2. k=1,2 follow directly.

An independent combinatorial comparison explains the sign of the failure without the generating function: for a weak composition of k into g slots with r occupied slots, weighted S_k counts 2^r colorings. Twice the number of words with that occupancy is 2*k!/prod c_i!, at least 2*r! >= 2^r. Strictness occurs whenever r=2 with k>=3 and unequal positive occupancies; for g>=2 that composition is available. Thus summing ordered words (the old scalar model) systematically overcounts the physical signed-support energy. This is a relative bound, not an assertion about total Hamilton count.

The best old/true ratio over all g>=2 at k=3 is 4/3; for larger k the underestimate of the gap grows at least exponentially as 2^(k-1)/k. Thus the coincidence of the first two levels and every top-shell g=1 case cannot inductively force the other degrees. The arbitrary g,k polynomial obeys a different occupancy law, with exact Jacobi zeros from the preceding transfer.

Three archive lenses: [support/complement overlaps](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0), [finite support projection](https://github.com/eliottcassidy2000/math/commit/bcbdbf95fe64e6974093414dfa7971f7b714932e), [first-return isolation](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md). The order in the word is a genuine extra register; correcting it does not prove unrestricted Chan–Pak.
