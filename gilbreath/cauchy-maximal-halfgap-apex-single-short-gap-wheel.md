# Maximal prime-half-gap apices reduce to a single short gap and a finite binary wheel

This is an exact arithmetic restriction on the highest possible apex in a bounded block of actual consecutive prime gaps. It develops the [marked maximum-lane theorem](https://github.com/eliottcassidy2000/each-problem/commit/56647fe94816ff513b1ea449e84ce4634b89bd4d) at the zero-deficit endpoint and attaches an explicit prime-adjacency condition. It is not an unrestricted Gilbreath proof.

Let p_0,...,p_{t+1} be consecutive primes, all greater than 3, with half-gaps g_i=(p_{i+1}-p_i)/2 in [1,M], M>=2; t>=1. Write D for adjacent absolute differences. Necessarily D^t(g)_0<=M-1.

## Exact equality classification

**Lemma:** D^t(g)_0=M-1 iff all g_i belong to {1,M} and their two-color word has odd Pascal/XOR top bit. Proof: Dg lies in [0,M-1]. Whenever an entire row consists of 0 and M-1 with at least one M-1, every parent entry in the preceding row is also 0 or M-1: one maximal adjacent difference fixes its two endpoints, and along adjacent zero or maximal differences one propagates that endpoint constraint to both sides. Induct backward from the maximal apex to Dg. Its at least one maximal difference fixes endpoints 1,M in g, and the same propagation gives g_i in {1,M}. Conversely on the two-color set all absolute differences are XOR times M-1, so Lucas's binomial parity rule gives the stated test.

Modulo 3 imposes a dramatic physical restriction. Primes p_i>3 have residues ±1. If M≡1 mod3, both half-gaps 1 and M give step 2 mod3; already two such steps are impossible. If M≡2 mod3, they give opposite nonzero steps and must alternate; then the first difference row is constant M-1, so maximal equality is impossible for t>=2. If 3 divides M, a long gap 2M preserves residue, while the short gap 2 can occur **at most once**: it must take 2 to 1 mod3 and another such step would hit zero. Equality needs at least one short and one long gap. Hence for t>=1 and 3|M the only possible extremal shape is
```
M^a 1 M^b,   a+b=t,  a & b = 0.
```
The last condition is exact: the short gap at position a contributes binom(t,a) mod2, which is odd precisely when a and b have no common binary one. It prohibits using merely the total number of long gaps. This is a named first-contact/XOR constraint.

## Finite prime-wheel certificate

Let ell be the least prime >=5 not dividing M and assume p_0>2ell, so the selected primes exceed all moduli needed below. Each uninterrupted long-gap run has at most ell-2 gaps, since ell consecutive terms of a nonzero arithmetic progression modulo ell include zero. Thus a,b<=ell-2 already, and t<=2ell-4.

For any odd prime l not dividing M, put d_l = M^{-1} mod l in {1,...,l-1}. Normalize physical prime residues by (2M)^{-1} mod l; let s be the normalized residue of the prime immediately before the short gap. Then every long step increments by one, and the short step increments by d_l. The exact nonzero-wheel test is existence of s in {1,...,l-1} such that s'=(s+d_l) mod l is nonzero and
```
a <= s-1,    b <= l-1-s'.
```
Indeed these are precisely the backward and forward lengths that avoid crossing zero on their respective consecutive residue intervals. If l divides M, the two shores are each constant, differing by 2 in unnormalized residues, and at least one nonzero choice exists for all l>=3. Both shores are odd at l=2. For l>t+2 the t+2 target prime positions cannot exhaust all l residues. Thus it suffices to test the finite primes l<=t+2 not dividing 2M; the ell bound remains valid even if ell lies beyond that finite test bank. This gives an exact finite wheel+Lucas classifier of *admissible extremal gap words*, not of their actual realization.

There is also a quick bound on the depth at each wheel: a,b each <=l-2, so a&b=0 forces t=a|b<=2^ceil(log2(l-1))-1. For l=5 this is t<=3. If d_l=1 there is no s+d_l wrap with both residues nonzero, so a+b<=l-3. In particular when 3|M but 5 does not divide M, the true prime-half-gap apex cannot equal M-1 beyond depth 3, and if M≡1 mod5 it cannot do so beyond depth 2, for p_0>10. Unlike a raw upper bound on prime gaps, this excludes a particular iterated-difference event using named binary carry and modular prime occupancy together.

The first periodic examples (finite wheel upper depths):
| M | least missing prime ell | max admissible t | maximizing (a,b) |
|---|---|---|---|
| 3 | 5 | 3 | (0,3),(1,2),(2,1),(3,0) |
| 6 | 5 | 2 | (0,2),(2,0) |
| 9 | 5 | 3 | (0,3),(1,2),(2,1),(3,0) |
| 12 | 5 | 3 | (0,3),(1,2),(2,1),(3,0) |
| 15 | 7 | 4 | (0,4),(4,0) |
| 30 | 7 | 7 | (2,5),(3,4),(4,3),(5,2) |

Actual consecutive-prime witnesses for the first four entries were found using exact sieve through 2,000,000:
- M=3: 47,53,59,61,67 gives half-gaps (3,3,1,3), depth 3 and apex 2.
- M=6: 197,199,211,223 gives (1,6,6), depth 2 and apex 5.
- M=9: 74453,74471,74489,74507,74509 gives (9,9,9,1), depth 3 and apex 8.
- M=12: 1659299,1659323,1659347,1659349,1659373 gives (12,12,1,12), depth 3 and apex 11.
All start above 10; hence those four upper depths are attained unconditionally in that range. The last two table rows are wheel-admissibility only, not claimed prime realizations.

## Conditional realization and exact scope

Assume Dickson's prime-tuple conjecture for admissible finite sets of affine linear forms. Every finite wheel-admissible word above is then realized infinitely often by **consecutive** primes: write its target offsets u_i from zero. For each non-target integer offset v in the finite interval 0..u_last choose a different prime q_v greater than u_last, and force starting p≡-v modulo q_v. CRT combines these requirements, and none of the target offsets is divisible by its corresponding q_v. On this progression every intermediate integer is composite for sufficiently large starts, while the target linear forms are still admissible: at the chosen auxiliary primes they are automatically nonzero, and at other primes the progression multiplier is a unit, so the original finite wheel admissibility applies. Dickson then supplies infinitely many such starts. Thus conditional on that conjecture the finite classifier determines the exact maximum depth of the extremal event (after the finite small-start exceptions). No such assumption is used for the unconditional upper bounds or first four actual examples.

Replay:
```python
from sympy import primerange
def good(M,a,b,l):
 if M%l==0:return True
 d=pow(M,-1,l)
 return any(s+d!=l and a<=s-1 and b<=l-1-(s+d)%l for s in range(1,l))
def bank(M):
 ell=next(l for l in primerange(5,1000) if M%l)
 return [(a,b) for a in range(ell-1) for b in range(ell-1)
         if a+b and (a&b)==0
         and all(good(M,a,b,l) for l in primerange(3,a+b+3))]
```
The actual sieve and wheel enumeration used elementary integer checks, not SymPy; this compact replay uses SymPy only for the prime iterator.

This is the prime-specific analogue of the [checkerboard boundary theorem](https://github.com/eliottcassidy2000/each-problem/commit/4dcc99a95c6c84818081cc624fccb9cf53295f80): the local XOR register is not enough unless the physical boundary contact is retained. Here the short gap is the unique named contact and the three-modulus constraint excludes almost all binary inputs at extremal height. See also [39 consecutive-prime gap-eight fence](https://github.com/eliottcassidy2000/each-problem/commit/96d719011d0c6577592f8ec4c7e6aa563418b54c), whose objective is a raw run length rather than the maximal apex. The original Gilbreath conjecture concerns the first wall and all heights, especially nonextremal rows; the finite wheel above does not control those. 

## Prior theorem comparison (provenance correction)

The complete archive search locates [Shannon's full-cone extremal certificate](https://github.com/eliottcassidy2000/math/blob/57541ac7215326b926a893e9b6622d48340fb0d0/research/shannon-gilbreath-cap-extreme-full-cone-certificate.md) and [the prior 105-wheel classification and Lucas matrix transfer](https://github.com/eliottcassidy2000/math/commit/670a0b949f3349381c434e275497e04e27be96fa), which already establish the algebraic equality lemma and the exact 105-wheel depth bins, including the initial table's wheel values and conditional realization for the endpoint-short template. We credit those results and do not present their rediscovery as new. The new extension here is the explicit single-short-gap address (a,b), the all-prime modular interval test for arbitrary M including multiples of 105, the disjoint-binary condition a&b=0, the resulting finite formula beyond any fixed wheel, and actual consecutive-prime attainment for the four small caps. The Dickson reduction extends the archived endpoint case to every admissible interior-short shape.

Other archive connections: [shared real prime, two adjacency outcomes](https://github.com/eliottcassidy2000/math/commit/27ecdbb3679f81ea5f09a53d21a6f904e8767474) shows why the composite-gap guards matter; [moving-front Pascal reserve](https://github.com/eliottcassidy2000/math/commit/2aba011792ffe2740ff71b1d26d96d26af53472a) is an all-height safe-append test, distinct from this exact top-height restriction.
