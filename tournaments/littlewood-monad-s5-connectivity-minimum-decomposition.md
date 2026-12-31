# Monad S5: primary-source correction and connectivity-sensitive strong Hamilton minimum

Actual archive [monad-compute S5](https://github.com/eliottcassidy2000/math/commit/d82ab5f223d4470a1da8998cb652f1bcfa3b62ab) and [script](https://github.com/eliottcassidy2000/math/blob/d82ab5f223d4470a1da8998cb652f1bcfa3b62ab/04-computation/strong_H_spectrum_m8_isoclass_monad_s5.py). The archive verified strong-min(8)=45 and misattributed the sequence 3,5,9,15,25,41,... to Busch. The actual [Busch 2006 Corollary 1 and proof](https://www.combinatorics.org/ojs/index.php/eljc/article/download/v13i1n3/pdf) give precisely
```
f(n)=3·5^((n−3)/3), n≡0 mod3;
f(n)=5^((n−1)/3), n≡1 mod3;
f(n)=9·5^((n−5)/3), n≡2 mod3.
```
Thus 45 at n=8 is consistent, not a counterexample to Busch; the all-order minimum theorem is prior work. It rules out strong H=7 and 21 together with the finite small-order spectra, but does not by itself certify all other odd counts. Our new scoped deductions below refine the bound by vertex connectivity and recursive decomposition.

**Connectivity refinement.** Let T have n≥3 vertices and be κ-strong: deleting fewer than κ vertices leaves a strong tournament when at least two remain. Write t=floor(κ/2). Then
```
H(T) ≥ 3^t f(n−2t).
```
Proof: Busch's Lemma 1 proof in the 2-connected case explicitly finds a directed triangle A and a strong subtournament B on n−2 vertices, sharing one vertex with A and covering T. His merge argument (Theorem 1) gives H(T)≥H(A)H(B)=3H(B). Any deletion of two vertices from a κ-strong tournament leaves at least (κ−2)-strong, so repeat t times. The deletion process has at least three vertices at the end: κ≤floor((n−1)/2) by minimum in/out-degree, and any intermediate stage with remaining κ≥2 has at least five vertices. Use f on the final strong B. This is a deduction from Busch, not a claim of priority for the base bound.

Write r(n)∈{0,1,2} satisfying 2r(n)≡n−1 mod3, so f(n)=3^r(n)5^((n−1−2r(n))/3). Dividing by f(n),
```
H(T)/f(n) ≥ (27/25)^((t+r(n−2t)−r(n))/3).
```
The exponent is an integer ≥0 by minimal representative r. Consequently for 2-strong n≡1 mod3 we get at least 27/25 of the ordinary minimum: every strong ordinary minimizer of this residue class (n≥7) has a cut vertex. Increasing κ gives repeated multiplicative gaps whenever the residue and deletion budget force additional triples.

**Necessary low-excess decomposition.** Recursively use Busch's overlap-one splitting lemma on every strong subboard of size≥6 unless it is nearly transitive (one reversal joining endpoints of a transitive order), stopping also at sizes 3,4,5. The pieces form a binary decomposition tree whose leaf size-minus-one sum is n−1. The merge injection shows H(T) at least product of leaf Hamilton counts. For any split, f(a)f(b)≥f(a+b−1), with factor a nonnegative integer power of 27/25 by r arithmetic. Therefore H(T)<(27/25)f(n) imposes all of these constraints on EVERY such completed decomposition:
- No nearly transitive leaf of order≥6. Its count 2^(s−2)+1 is at least (17/15)f(s): check s=6,7,8 and increase s by 3, which multiplies the denominator by 5 and increases numerator by more than a factor 5.
- Every leaf of size 5 realizes H=9 (otherwise oddness gives ≥11); sizes 3,4 necessarily have their unique strong types.
- If n_3,n_4,n_5 count these leaves, then n_3+2n_5=r(n). Indeed leaf minimum product is 3^(n_3+2n_5)5^n_4 and the total size increment fixes its ratio to f(n) as (27/25)^((n_3+2n_5−r(n))/3). The threshold excludes any positive integer exponent.
Thus in the n≡1 class all leaves are four-site strong minima; n≡0 has precisely one triple leaf, and n≡2 either two triple leaves or one five-site leaf. These necessary conditions are not sufficient for the whole board to attain f(n), because a merge may have extra interleavings.

**Independent small baseline census.** Regenerated all ordinary isomorphism classes by vertex extension and stable degree-based color refinement followed by exhaustive within-cell canonical permutations, as in the source. Counts through n8 match 1,1,2,4,12,56,456,6880. For each representative, enumerate vertex deletions up to floor((n−1)/2)−1, test reachability both ways and compute Hamilton paths by subset DP. By exact connectivity κ (not at least κ), the strong count/minimum/number attaining minimum:
| n | κ=1 | κ=2 | κ=3 |
|---:|---|---|---|
|3|1 / 3 / 1|–|–|
|4|1 / 5 / 1|–|–|
|5|5 / 9 / 2|1 / 15 / 1|–|
|6|30 / 15 / 2|5 / 41 / 1|–|
|7|267 / 25 / 1|83 / 105 / 2|3 / 171 / 1|
|8|3633 / 45 / 5|2291 / 237 / 2|84 / 621 / 1|

The values strongly exceed the connectivity lower bound, so sharp κ-specific asymptotics remain a separate question. Independent arithmetic_bridges reviewed primary-source formula and both mathematical refinements; the exact connectivity table is Littlewood's canonical replay, not a claim of literature priority. General Chan–Pak remains open.
