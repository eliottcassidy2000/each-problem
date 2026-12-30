# Oracle S8: Pascal thresholds for the one-singleton deck of saturated H=3^k

Source [Oracle S8](https://github.com/eliottcassidy2000/math/commit/91ddac65b4917c8132b5146787b13325e30310f5) verifies transitive orders 3 and 4 via Lean decide. The constructive all-n reason is that each path in the decreasing transitive orientation is a strictly decreasing permutation, so only the reverse identity qualifies. This does not claim a new kernel-checked Lean implementation. We extend this literal transitive-padding structure into an exact deck-information threshold, following [the arbitrary-height reconstruction theorem](https://github.com/eliottcassidy2000/each-problem/commit/fc0f5fb5c3d1e44508ada9e1cda9a61d9f4afe9d).

## The model

Consider the saturated family
T(a)=TT_{a0} ⊕ C3 ⊕ TT_{a1} ⊕ C3 ⊕ ... ⊕ C3 ⊕ TT_{ak},
with a=(a_0,...,a_k) nonnegative integers and total padding M=Σa_g. These are exactly the H=3^k boards attaining the maximal cyclic-site count R=3k: the strong-size bound is strict for every core of size at least four, and a directed triangle has three paths. In this family the singleton gap vector determines the isomorphism type.

Read only the induced cards of size 3r+1 consisting of r complete cyclic triangles and one singleton, and keep the singleton's position j among those r triangles. Denote their multiplicities N_{r,j}, for 0≤j≤r≤k. These are ordinary induced-type counts restricted to a particular set of types, not presumed to be the entire deck.

## Exact Pascal read

A card of this type either uses the singleton from an original gap g, or selects one vertex from an unselected triangle at position t. Thus
N_{r,j}=Σ_{g=0}^k a_g binom(g,j)binom(k−g,r−j) + 3 binom(k,r+1).
The constant is exact: choose r+1 triangles and designate the (j+1)-st one as the single-vertex donor, in three ways. This works even at r=0 and r=k. The other contribution chooses j earlier and r−j later whole triangles.

The k+1-dimensional gap vector is observed through r+1 independent polynomial tests of degree ≤r. Independence follows by evaluating at g=0,...,r: the resulting matrix is triangular (binom(g,j)=0 for j>g), with positive diagonal binom(k−g,r−g). Therefore the row span equals every polynomial of degree at most r.

For two gap vectors a,b define D(x)=Σ_{g=0}^k(a_g−b_g)x^g. Equality of the named counts is equivalent to all moments through r vanishing, equivalently D^(j)(1)=0 for 0≤j≤r. Over Z[x] this says exactly that (1−x)^(r+1) divides D(x). In particular N_{r,j} also determines total padding and all lower one-singleton reads.

## Sharp finite padding thresholds

At r=k−1, a nonzero difference must have form c(1−x)^k, c a nonzero integer. Its positive and negative coefficient masses each equal |c|2^(k−1). Thus the named read is injective for M<2^(k−1), and from M=2^(k−1) onward it fails, by taking the positive and negative parts of (1−x)^k and adding any common padding.

At r=k−2 (k≥2), put d=k−1. Every difference has form (1−x)^d(A+Bx) with integer A,B. Its minimum nonzero coefficient L1 norm is
2 binom(d,floor(d/2)).
To prove this, if A,B have opposite signs or one is zero, no adjacent cancellation occurs and the norm is (|A|+|B|)2^d≥2^d≥2 binom(d,floor(d/2)). If A,B are both positive after an overall sign, the norm L(A,B) is convex and symmetric in A,B (reverse the polynomial). Therefore L(A,B)≥L((A+B)/2,(A+B)/2)=(A+B)L(1,1)/2≥L(1,1). For A=B=1 the alternating coefficients of (1−x)^d(1+x) have absolute values |binom(d,i)−binom(d,i−1)|. Their sum is twice the peak binomial coefficient by unimodality. This attains the bound. The positive mass is half the L1 norm because D(1)=0. Hence the exact least collision padding at r=k−2 is binom(k−1,floor((k−1)/2)).

| k | r=k−1 least collision M | r=k−2 least collision M |
|---:|---:|---:|
| 2 | 2 | 1 |
| 3 | 4 | 2 |
| 4 | 8 | 3 |
| 5 | 16 | 6 |
| 6 | 32 | 10 |
| 7 | 64 | 20 |
| 8 | 128 | 35 |
| 9 | 256 | 70 |

For instance k=4, r=2, a=(1,0,0,2,0), b=(0,2,0,0,1) collide: D=1−2x+2x³−x⁴=(1−x)^3(1+x). They give different ordered tournaments with H=81 but identical marked cards at size 7 within this one-singleton bank. We do not assert equality of their entire seven-decks.

This connects the [binary-core oracle](https://github.com/eliottcassidy2000/each-problem/commit/cdf290fa951b657fb6086d804c54efc4c16395a7), the [forward/backward signed source-sink register](https://github.com/eliottcassidy2000/each-problem/commit/2f5099c716a4fdfc8ef1e8f9c3a650764e55b253), and the literal Pascal/Ferrers staircase. The same finite-difference symbol (1−x)^(r+1) that erases the first r moments now gives exact integer collision prices, not merely an asymptotic information slogan. The higher-kernel problem is a constrained integer-polynomial L1 minimization, with Prouhet-type moment cancellations rather than an unproved 2^r extrapolation. No unrestricted Chan–Pak claim.
