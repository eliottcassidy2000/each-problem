# The S94 covering tower contradicts the proposed complement-fixed optimizer principle

Actual [S94 checkpoint](https://github.com/eliottcassidy2000/math/commit/4c2fc59fcd5e25129f4b6de154466261a699b272) connects the floor to the [S35 complement-symmetry reflection](https://github.com/eliottcassidy2000/math/blob/e4f64b2e/07-reflections/lrc-witness-is-complement-symmetric.md). I read that reflection in the actual commit. Invariance of an objective under an involution does not generally push its extrema onto the fixed locus (there is no applicable convex averaging argument). In fact the exact covering tower from the immediately preceding session gives a counterexample to the stronger all-phase symmetry, at *every* height.

## Theorem
For every positive integer m, put W=84m and S={1,...,11,13,W}. Then
    M(S)=7m/(84m+5),
and the only two maximizing times modulo one are
    t=(35m+2)/(84m+5) and 1-t.
At either optimum the only binding speeds are 5 and W, and the physical phase set is not invariant under negation.

### Proof
The previous [S93 base cell audit](https://github.com/eliottcassidy2000/each-problem/commit/c0213d05f85285eacd88af4bbf6696de792315ab) established the exact closed good set of E={1,...,11,13} at clearance 1/14 on [0,1/2]: two intervals [15/182,13/154] and [29/70,41/98], and three isolated points 1/14,3/14,5/14. Their interior centers at clearance 1/12 are s=1/12 and s=5/12, respectively (these are the marked centers used here, not their arithmetic midpoints).

On the first interval, the base clearance is at most 1/12−13(s-t) for t<=s by speed 13 and at most 1/12−11(t-s) for t>=s by speed 11. On the second, it is at most 1/12−5(s-t) on the left by speed 5 and at most 1/12−7(t-s) on the right by speed 7. These inequalities follow by taking the literal signed phase on the whole relevant half-interval. Because 12|W, Ws is an integer at both centers. Thus with u=|t-s| the outsider clearance is at most W u. Combining each of the four base inequalities gives
    min(Wu,1/12−c u) <= W/(12(W+c)),
for c in {13,11,5,7}, respectively. The strict largest of these bounds is c=5. Outside both cell interiors and their reflections the base clearance is at most 1/14, strictly below W/(12(W+5)) for W>=84.

On the second cell's left half take u=1/[12(W+5)] and t=5/12−u=(35m+2)/(84m+5). It lies in that cell since for W>=84, u<=1/1068 <5/12−29/70. Speeds 5 and W have signed phases +W/(12(W+5)) and −W/(12(W+5)). Speed 7 moves away from its binding endpoint at the center; every other base speed had clearance >=1/6 at the center and loses at most 13u, which is less than 1/12. Hence all other constraints are strictly above the proposed optimum, and the two displayed speeds bind. Equality in the upper bound requires exactly this u; reflection gives the second maximizer and no others.

The denominator D=W+5 satisfies 12(35m+2)=5D−1, so the numerator and denominator are coprime. If the phase of speed 1 were paired with a negative phase, some w∈S would have D|(1+w), impossible since 1+w lies in [2,W+1]<D. Thus the full phase set is never negation-invariant, even as an unweighted set. The involution t↔−t exchanges the two actual optima. Their two binding speeds sum to W+5, not 14.

### Exact independent controls
For any positive speeds, an interior positive maximum of the minimum of piecewise linear tents must have an active rising and active falling segment (possibly the two segments of the same tent). At their intersection (v+w)t is an integer, since the phases are opposite at common clearance. Thus test all t=a/(v+w) modulo one, allowing v=w. Independent direct enumeration of these rational points for 100 heights W=84,...,8400 (3,031,700 candidate evaluations, including repetitions) matched the exact optimum and unique reflected time pair. For example m=1 gives t=37/89 and phases with numerators [37,74,22,59,7,44,81,29,66,14,51,36,82]; speed 1's complement 52 is absent.

## What reflection can actually prove
For any speed bank with a positive maximum, there is a pair of opposite *binding phases* at a maximum by the preceding slope argument, but the remaining phases need not pair. The fixed points of t↔−t are t=0 and t=1/2; with any even speed both have zero clearance, so every positive maximum lies in a nonfixed orbit. The analogous point about self-converse tournaments also cannot be established from invariance of H alone.

Finally the checkpoint's QR/NQR balance for an even residue mass at primes q≡3 mod4 is a valid identity from χ(-x)=-χ(x), but it does not itself imply Fourier cancellation. For an even indicator f=g=1_{||x||>=1/14}, the nonconstant Parseval correlation is exactly μ−μ²=6/49, and each Fourier product |fhat(n)|² is nonnegative. Thus symmetry of residue mass cannot supply the needed signed spectral tail or a uniform floor without independent control of the actual correlating profiles.

This is a complete optimizer theorem for the fixed covering tower and a correction of the proposed symmetry principle, not a proof of the full LRC14 or a tournament extremal claim.
