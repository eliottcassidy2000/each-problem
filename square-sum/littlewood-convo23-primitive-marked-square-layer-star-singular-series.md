# Corpus 23: primitive square-sum stars have a shared-pivot singular series

The conversation relates the primitive fraction phi(k)/k on one square layer, the independent disjoint-pair density 36/pi^4, and the different common-vertex incidence density. We turn this into an exact local law on *actual square-sum stars*, not independent unconstrained integer pairs.

Fix distinct nonnegative integer offsets H={0=h_1,...,h_r}. At layer k>=2, choose a central vertex x from 1<=x<k² and neighbors y_j=(k+h_j)²−x. All neighbors are positive and distinct; exclude the at most r choices where x=y_j. All this is a literal star in the square-sum graph on [1,(k+max H)²]. Its r edges are primitive exactly when gcd(x,k+h_j)=1 for every j, since gcd(x,y_j)=gcd(x,(k+h_j)²). Thus we require gcd(x,R_k)=1 where R_k=prod_j(k+h_j).

Let A_H(k) count these stars (the pivot is marked; the layer assignment is fixed). By inclusion-exclusion on the distinct primes of R_k,
A_H(k)=(k²−1) prod_(p|R_k)(1−1/p)+O(2^omega(R_k)+r).

For a fixed r,H the error is O_H(k^(1/2)+r): for any epsilon>0, 2^omega(R)<=C_epsilon R^epsilon by paying a constant only for the finitely many primes with p^epsilon<2. Use epsilon=1/(2r). This yields a negligible O_H(X^(3/2)) accumulated counting error compared with X³ when k<=X.

## Exact limiting density

Write nu_p(H)=number of distinct residues of the offsets modulo p, and f_H(k)=prod_(p|R_k)(1−1/p). For any cutoff Y, the truncated product has exact periodic mean over the product of the primes <=Y:
S_Y(H)=prod_(p<=Y)(1−nu_p(H)/p²).
Indeed modulo p the union of forbidden k residues has size nu_p; on it the factor is 1−1/p, elsewhere 1. The Chinese remainder theorem makes the finite factors independent.

The average error from the omitted primes is bounded by
(1/X) sum_(k<=X) sum_(p>Y,p|R_k) 1/p
<= r sum_(Y<p<=X+maxH) [1/p²+1/(Xp)]
=O_r(1/Y+log(X+maxH)/X).
The union bound controls products as all factors lie in [0,1]. Passing first X and then Y to infinity proves
mean f_H(k) -> S(H)=prod_p(1−nu_p(H)/p²)>0.
For every fixed H this is positive because nu_p<=min(r,p), each factor positive, and sum_p nu_p/p² converges. Partial summation now yields
sum_(2<=k<=X) A_H(k) = (S(H)/3+o(1))X³.
The denominator, counting all allowed physical marked stars, is X³/3+O_H(X²). Hence the density of primitive stars is exactly S(H) even with the varying actual layer width and the shared pivot. No assertion about chosen Hamilton paths follows.

## Two-layer cusp and exact correlation sign

For H={0,d}, d>=1,
S_d=prod_(p|d)(1−1/p²) prod_(p not|d)(1−2/p²)
=S_1 prod_(p|d)(p²−1)/(p²−2).
This is strictly minimized at d=1; d=2 gains factor 3/2; d=3 gains factor 8/7; d=6 gains 12/7. The supremum over positive d is 1/zeta(2), not attained, approached along primorial multiples. In particular fixed consecutive square layers have density about 0.32263, *below* the disjoint independent-pair density 36/pi^4 about 0.36958, while the offset 2 layer density about 0.48395 lies above it. The common-vertex arithmetic correlation depends on the actual offset residue packet and can have either sign relative to the disjoint-pair product.

If instead d is also averaged uniformly over [1,D], finite CRT gives
lim_(D->infty) (1/D) sum_(d<=D) S_d = prod_p(1−2/p²+1/p³).
The infinite truncation error is uniform in d, O(sum_(p>Y)1/p²). This is exactly the shared-pivot gcd product from the conversation. In contrast two independent disjoint pivots give (prod_p(1−1/p²))². The apparent numerical collision at 36 therefore has a sharp incidence distinction. More generally average over r−1 independently chosen offsets and then let their range grow. For each prime, a residue of k is missed by all r offsets with probability (1−1/p)^r after averaging k. The same finite CRT and uniform tail show average S(H) -> prod_p[1−1/p+(1/p)(1−1/p)^r]; repeated or zero offsets have asymptotically zero frequency for a fixed r.

## Literal checks

Direct Euclid enumeration for k=2..140, excluding loops, produces:
```
d  all-primitive stars  total allowed  ratio
1 297256 924211 0.3216321813958068
2 447884 924212 0.484611755744353
3 341157 924214 0.3691320408476825
6 509686 924217 0.551478711168481
```
Products over primes <=100000 give respectively 0.3226346,0.4839519,0.3687253,0.5530879 (truncated estimates, not numerical exact equalities).

Archive lenses: [prime-square decoder and degree-two vertex attachment](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/decoder_prime_square_20260925.md), [one-eighth marked wedge](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/micro_macro_descent_atlas_20261205/THE-EIGHTH-WEDGE-AND-THE-CUBIC-COLLATZ-COORDINATE.md), [signed odd diagonals and Collatz rails](https://github.com/eliottcassidy2000/math/blob/main/research/fermat-offset-signed-odd-diagonals-and-collatz-rails.md). The [peer sharp square-sum gcd mean](https://github.com/eliottcassidy2000/each-problem/commit/68f27822bfe240b2a3b63842b2ac5d46cae83125) is a size-biased individual-edge law; our star count preserves the named common vertex and relative layer offsets. This supplies an exact arithmetic incidence transfer, not an unrestricted square-sum Hamiltonicity or Collatz proof.
