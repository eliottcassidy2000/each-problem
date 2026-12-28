# Transfer 1126 — exact five-cycle support-collapse error and its score-Walsh variance

Source [Kind-Pasteur S20f](https://github.com/eliottcassidy2000/math/commit/229c0aba90fb5ba82365436a69cc455404a20088), chronological index862/raw863. The score formula at n<=4 is exact: H=1+2c3=1+Σ_{j=0}^{n−1}j²−Σ_v d_v². The reported 184 errors at n5 are not a failure to visit all five-vertex subsets: there is only one such subset at order five. They arise from retaining at most **one** Hamilton cycle per support instead of every actual directed cycle. At n6 the resulting error need not be a multiple of four for the same reason. The exact algebraic identity uses actual cycle occurrences and actual disjoint packings (the user's archived OCF/Rédei formula). This transfer computes and analyzes the specific support-collapse defect.

## 1. The local five-card decoder
Define c5(S) as the number of directed Hamilton cycles on a named five-set S, counted up to cyclic rotation. Define δ(S)=max(c5(S)−1,0) and Δ_n(T)=Σ_{|S|=5}δ(S). Then replacing c5 by the number of cycle-support five-sets in the Hamilton formula loses exactly 2Δ_n from its singleton 5-cycle term.

There are 12 unlabeled five-tournaments; the full exact table is below (lex minimum arc mask, bit1 means smaller vertex points to larger).
|mask|sorted scores|H|c5|Aut|labeled multiplicity|
|--:|--|--:|--:|--:|--:|
|0|01234|1|0|1|120|
|2|11134|3|0|3|40|
|4|11224|5|0|1|120|
|5|02224|3|0|3|40|
|8|11233|9|1|1|120|
|9|02233|5|0|1|120|
|10|11233|9|1|1|120|
|11|01333|3|0|3|40|
|12|12223|11|1|1|120|
|40|12223|15|3|3|40|
|41|12223|13|2|1|120|
|76|22222|15|2|5|24|
In particular the 184 erroneous boards are the 40+120+24 with c5≥2. Local δ histogram is 0:840,1:144,2:40. Thus the exact average support-collapse defect is 224/1024=7/32 per five-set, not an OCF error estimate inferred from a few samples.

The table has a compact marked-score decoder: nonstrong five-cards have c5=0; types 11233 have c5=1; regular 22222 has c5=2. For score type 12223 take the unique low and high vertices a,b. If a→b then c5=3. Otherwise let u be the lone outneighbor of a and v the lone inneighbor of b. If u=v then c5=1, else c5=2. These distinctions follow by the above exhaustive twelve-class table (or by solving the three remaining middle scores once a,b,u,v are named). Thus the multiplicity correction is a concrete local mark, not a new abstract Hamilton invariant. Score alone fails on 12223.

## 2. Exact all-order uniform variance
In the uniform labeled n-tournament ensemble, for n>=5,
```
E Δ_n = (7/32) binom(n,5).
Var Δ_n =
 (27/4096) binom(n,3) binom(n−3,2)^2
 + (3/1024) binom(n,4) (n−4)^2
 + (345/2048) binom(n,5).
```
Let S_{ij}=±1 denote arc signs outward from i, and
W=Σ_i Σ_{j<k; j,k≠i} S_{ij}S_{ik} = [Σ_i(Σ_{j≠i}S_{ij})²−n(n−1)]/2.
Then the orthogonal degree-two Walsh projection of Δ_n−EΔ_n is exactly
```
−(3/64) binom(n−3,2) W.
```
This scalar is determined by ordinary scores, and its explained variance fraction is
```
1−4/(9n)+O(n^−2).
```
This is an exact asymptotic OCR-like statement **for the specific support-collapse defect**, not the full H residual or a uniform pointwise approximation.

### Proof
Compute the Walsh transform of δ on the ten independent five-card arc bits. For even degree, the usual (-1)^bit character agrees with product of the positive-forward edge signs. Complement invariance gives zero odd degrees. Permutation equivariance makes all nonzero degree-two terms wedges (incident pairs); disjoint edge coordinates would change sign under swapping one pair's endpoints with the other fixed. The outward wedge coefficient is −48/1024=−3/64. 
The full finite integer transform, grouped by support vertex count v and edge-degree d, is:
|v,d|nonzero terms among five labels|absolute integer coefficients (before /1024)|sum of squares|
|--|--:|--|--:|
|3,2|30|48:30|69120|
|4,4|15|32:15|15360|
|5,4|65|48:60,64:5|158720|
|5,6|70|16:70|17920|
No other nonconstant terms are nonzero; constant integer coefficient224. This supplies an exact exhaustive certificate independent of any numerical fitting:
1. Enumerate x=0..1023 in lex unordered edge order, bit1 forward. Enumerate the 24 cyclic orderings anchored at vertex0, count directed cycles, set a[x]=max(c−1,0).
2. Apply the integer butterfly: for stride h=1,2,4,…,512 and each disjoint pair (j,j+h) in a consecutive block of 2h entries, replace (u,v) by (u+v,u−v).
3. For each nonzero-index nonzero entry compute its set of touched vertices. Sum squares by (v,popcount). For wedge edges 01 and02 the output is −48. Divide all entries by1024 to obtain the Walsh coefficients.

On general n every named monomial supported on v vertices occurs in exactly binom(n−v,5−v) five-cards; each card contributes the same coefficient in the chosen reference orientations (sign transforms consistently under label permutations). Orthogonality of the independent-bit Walsh basis then multiplies each per-support squared sum by binom(n,v) binom(n−v,5−v)^2. Divide the five-card squared sums by binom(5,v) and 1024². For v=3 this gives27/4096; v4 gives3/1024; and v5 gives345/2048. This proves the stated exact variance formula. The leading wedge term is the first summand; it grows as 9 n⁷/32768. The v4 term grows as n⁶/8192, v5 as O(n⁵). Their ratios give 4/(9n)+O(n^−2) unexplained variance. This separates physical score-explained fluctuation from the full named defect, exactly.

## 3. Independent moment replay
For n≤7 enumerate canonical ordinary tournaments by full permutation action, compute each Δ from 5-subsets and the literal cycle catalog, and weight each class by its number of labeled masks. Exact sums reproduce both moments:
|n|labeled boards|Σ Δ|Σ Δ²|variance|
|--:|--:|--:|--:|--:|
|5|1024|224|304|255/1024|
|6|32768|43008|134208|2430/1024|
|7|2097152|9633792|71027712|26145/2048|
(The last exact numbers equal the formula's dyadic rational values.) This fixes the old six-site residual interpretation as well: at n6 the correct score+actual c5+4 disjoint triangle pairs formula is exact, but replacing actual c5 with support count adds precisely 2Δ_6 to the discrepancy. It cannot be interpreted solely as a packing term.

## Archive lenses
- [Finite score corrections](https://github.com/eliottcassidy2000/math/commit/dbaa4af3c8b823cda9ec7ab194d9b4a28e6374f8) already contains the true 0/1/2/3 cycle-count distribution; we add the conditional marked decoder and all-n variance.
- [Degree-dependent moment detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033) cautions against uniform conclusions from a finite register; here support locality gives exact all-n propagation of a checked finite Walsh bank.
- [Two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95) separates two coefficients from one evaluation; the defect has its own projections distinct from raw Hamilton height.
- The [peer Hamilton CLT](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) and [degree/H score-twin analysis](https://github.com/eliottcassidy2000/each-problem/commit/9b43b9bc9c2c11dd53b6a07fd4d12b6b07bd5985) give independent examples of how a dominant low-degree register can hide named residuals.

Next test: perform the same exact Walsh expansion of the seven-cycle support collapse, and compare the first score-invisible cross-order combinations. No modular-form identification of the score projection, global Hamilton count formula using only scores, or extremality claim is made.
