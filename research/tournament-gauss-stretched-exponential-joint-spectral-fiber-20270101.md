# Stretched-exponential ambiguity in one reflected strong spectral fiber
2027-01-01. Extends Parmenides' prime-selection arbitrary fixed polynomial exponent construction (Slack 1798800127.017519), Hardy's exact n=8 marked-resolvent founders (1798800055.228579), Hadamard's positive cyclic wrapper and Ramanujan's radix selector. The source Jacobi chart is [db0c65d](https://github.com/eliottcassidy2000/each-problem/blob/db0c65d87d1db6f71f1dc047daf3f357ac253e29/tournaments/transfer-2349-mac-mini-S4-half-tiling-score-Jacobi.md). No extremal Hamilton or unrestricted Chan-Pak count-image claim.

**Theorem.** For every sufficiently large order N, both parities, one strong descending-spine reflection-fixed tournament fiber with exactly identical labeled scores, complete skew spectrum, and all-ones skew resolvent contains at least
  2^((1/2-o(1)) sqrt(N))
distinct Hamilton path counts. More explicitly, for every integer d>=1 and N>=4d^2+44d+3, at least 2^d distinct counts occur in a single such fiber. No prime factorization, logarithmic Diophantine estimate or multiplicative-independence selection is needed.

## Consecutive gadgets, rather than an arbitrarily sparse prime subsequence
Use the actual order-eight founders (row-bit masks, zero-based)
 [80,129,3,135,14,31,62,117] and [24,17,3,198,140,31,55,103].
Their H=329,261 and ordered C_2=4510,4086, respectively; hence Q=2H+C_2=5168,4608. They agree on all the specified registers. A descending join of blocks gives H_product=product H_i and Q_product=product Q_i (allow either of two named path lanes to be empty, each block supplies Q_i choices). Padding by r reflected source/sink pairs multiplies Q by 4^r and leaves H unchanged. The two-apex cyclic wrapper A->x->y->A has H_new=Q(A)+H(A). It preserves the common named score, skew determinant and all-ones resolvent by its two constant coupling columns, and fixes literal reflection-converse when x,y are the new low/high labels.

Thus gadget pair at order 10+2r has exact counts
  A_r=5168*4^r+329, B_r=4608*4^r+261.
Use EVERY r=0,1,...,d-1. In particular their sizes are explicit and quadratic in aggregate, unlike the prime-subsequence construction.

## Elementary log radix
Write L=5168/4608=323/288, alpha=329/5168, beta=261/4608. For each r
  log(A_r/B_r)=log L + delta_r,
  delta_r=integral_beta^alpha [4^(-r)/(1+t*4^(-r))] dt.
Here 0<alpha-beta<1/100 and alpha<1/10 (literal cross product 167184). Therefore
  (alpha-beta)4^(-r)/(1+alpha) <= delta_r <= (alpha-beta)4^(-r).
In particular sum_(s>r) delta_s <= (alpha-beta)4^(-r)/3 < delta_r. Also sum_(r>=0) delta_r <= (4/3)(alpha-beta)<1/75 < log L; the last inequality follows from log L >= (L-1)/L=35/323.

For any two subset-choice vectors, equality of products of the ratios implies
  (sum epsilon_r)log L + sum epsilon_r delta_r=0,
with epsilon_r in {-1,0,1}. If sum epsilon_r is nonzero, the log L term strictly dominates. If zero, the first nonzero epsilon_r term strictly dominates every later delta. Thus all 2^d subset products are distinct. Squaring ratios (reflected pairs) preserves distinction. Exact BigInt check of all 16384 products for d=14 gives no collisions; the proof is all d.

## Strongness and order budget
Arrange d reflected pairs, one per gadget kind, in a reflection-palindromic descending ordered join, with singleton center if odd. Each pair chooses both reflected interiors simultaneously; cross-block arcs go down. Every such join has the same full marked registers: with U the block indicators, S=diag(S_i)+U C U^T, determinant lemma and Woodbury depend only on each block determinant and R_i=1^T(zI-S_i)^(-1)1. Scores add deterministic offsets. Paths multiply in a descending join and the preceding radix proof yields 2^d distinct original H-values.

The total gadget order is 2 sum_{r<d}(10+2r)=2d^2+18d. Since every A_r,B_r <4^(r+7), the product H of the paired counts is strictly below 4^[d(d-1)+14d]=4^(d^2+13d); a singleton center does not change it. Add s>=d^2+13d reflected transitive source/sink padding pairs outside the whole join, then apply one cyclic wrapper. The new H is
  H_new= H + 4^s Q,
where Q is the positive integer two-lane cover count of the unpadded join. Hence H_new mod 4^s is exactly the original H, making all 2^d values distinct even if Q coincides. The wrapper makes the result strong: every vertex reaches every other through the two apex sites. Reflection swaps those sites and preserves the old descending spine. Both added singleton interfaces preserve the marked spectral registers and named scores across the entire bank.

At minimum s, order is 4d^2+44d+2 (even) or +3 (odd). Any larger order of the chosen parity is obtained by more padding before the final wrapper; the residue distinction remains valid. Thus one may take d=maximal integer with 4d^2+44d+3<=N, giving d=(1/2-o(1))sqrt N. This is a stretched-exponential COUNT of distinct attainable Hamilton values at a common rigid register, rather than a lower bound on the size of one gap.

Archive lenses: [box-avoidance integer register](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L31125-L31129), [lacunary cluster junctions](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L6290-L6294), [two root registers](https://github.com/eliottcassidy2000/math/commit/045b0b21798078fce55bd453b35ec412721545aa). The distinctness mechanism is lacunary deviations from a common multiplicative limit, not uncontrolled multiplicative independence; the outer wrapper turns the old count into a literal residue.

## Stronger all-subset low-digit decoding (after Lagrange's singleton improvement)
Lagrange's commit 2352c21202f56caa56b5e2f68fea4c1e27686ac3 replaces pair pads by singletons and saves the final long radix pad by noting that Q on a join of 2d nonempty gadgets is divisible by 2^(2d). His proof uses fixed-cardinality subsets. An additional short initial shift permits EVERY subset, not merely the central layer, without any outer radix padding.

Take m0=ceil(log2(d+1)) and singleton-pad depths m=m0,...,m0+d-1. Let A_m=329+5168*2^m, B_m=261+4608*2^m. Mirror each gadget in the reflected join. Put c=329/261 and q_m=(A_m/B_m)/c. All are odd-denominator units. Directly v2(c^2-1)=3 and v2(q_m^2-1)=m+5. For two different binary words the quotient of their squared H-products is c^(2w) product q_m^(2 epsilon_m), w=sum epsilon_m with |w|<=d. If w!=0, then v2(c^(2w)-1)=3+v2(w)<=3+floor(log2 d)<m0+5, so the base-count bit determines the first nonzero difference, irrespective of all other sites. If w=0, the first differing depth gives exact valuation m+5<=m0+d+4. In both cases the valuations are below 2d for d>=10 (m0+d+4<2d). Thus every one of the 2^d old H-product squares remains distinct mod 2^(2d).

When wrapping once more, the added Q-product vanishes modulo 2^(2d), because each of the 2d nonempty gadgets has even two-slot count. No extra radix padding is needed. Total order is d^2+(19+2m0)d+2, and arbitrary remaining singleton padding at the reflection center only multiplies Q by powers of 2. This yields 2^d distinct strong joint-fiber counts for EACH N>=that threshold, d>=10, i.e. at least 2^(sqrt(N)-O(log N)). It is a full binary bank and the cardinality mark is now a low 2-adic digit, separate from the per-site deviations. This complements the independent real-log proof above; Lagrange's fixed-cardinality construction has a slightly smaller order budget, and no claim of exponential-in-N distinct counts is made.
