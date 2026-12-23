# S287 — first-tangent cancellation resolves into an exact p-adic square branch

Source [inflation closure and Fermat-quotient tangent](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session287_padic_cores_20261112/wildcard/PROOF.md). Index 5342. For the C5 one-module physical family F(m)=-5+7*2^m+2*3^m, the source gives exact dyadic closure and open-ball phase tests at odd primes. This extension treats a whole class of previously unresolved first-tangent cancellations, with a complete 17-adic image.

Let p>=5, p!=7, L=p-1, alpha=2^L, beta=3^L, l=log(alpha), h=log(beta). Fix r=1,...,L and A=7*2^r, B=2*3^r. The phase f_r(t)=-5+A alpha^t+B beta^t on Z_p is the closure of the corresponding physical count phase. Assume q2=(alpha-1)/p and q3=(beta-1)/p are nonzero and distinct modulo p.

**Theorem.** If D=A q2+B q3 !=0 mod p, the phase image is f_r(0)+p Z_p by the source isometry. If D=0 mod p, there is exactly one critical t_* in Z_p; its phase image is exactly

    f_r(t_*) + p² u_* {x²:x in Z_p},
    u_* = f_r''(t_*)/(2p²) in Z_p^*,
    u_* mod p = (A q2²+B q3²)/2 mod p.

Thus a cancelled first tangent is not a dead phase: precisely a square branch replaces the usual ball. This theorem does not cover equal/zero Fermat-quotient cases.

Proof. D=0 makes f'_r(0) divisible by p², and f'_r(t)/p² has integral Taylor coefficients, linear coefficient (A l²+B h²)/p² = A q2²+B q3² mod p = A q2(q2-q3) nonzero. All coefficients of order j>=2 in this derivative are divisible by p, since j+1-2-v_p(j!)>=1 for p>=5. Consequently its difference quotient is the same unit mod p for every distinct pair; it is a surjective isometry of Z_p and has one zero t_*. Taylor-expand f_r about this point. With z=t-t_*,

    f_r(t)-f_r(t_*)=p² z² U(z),

where U(0)=u_* unit, U(z)/u_* is 1 modulo p, and all nonconstant coefficients of U are multiples of p (for degree j>=3 in f use j-2-v_p(j!)>=1). The unique square root R(z) of U(z)/u_* congruent to1 modulo p exists by Hensel; R(z)-R(w) is divisible by p(z-w) since (R(z)+R(w)) is a unit. Therefore z -> z R(z) has difference quotient1 modulo p and is an onto isometry. Its square gives exactly the claimed image. This coordinate change is defined on all Z_p, not merely a neighborhood of the critical point. No nonunit-mode transients arise at these primes since 2,3 are units.

**Complete p=17 specialization.** q2=13, q3=10 modulo17; precisely r=2 is critical among r=1..16. The other phases cover exactly the ten residue balls
 
    {0,2,3,4,5,8,12,13,14,15} + 17 Z_17.

The critical phase has residue 7 mod17, not shared with any regular phase. At r2, second coefficient u_*≡2 mod17, which is a square unit, so its image is c+17² Squares(Z_17), c=f_2(t_*). Digits certified by successive derivative lifting: t_* modulo17,17²,17³,17⁴,17⁵ is 1,222,4268,58311,810000; c modulo17³ through17⁷ is 4376,14202,181244,4440815,125128660. The whole physical closure is exactly the union of these disjoint regular and square components. In particular (normalized Haar probability) its measure is 10/17 + (1/17²)*(17/(2*18)) = 361/612. The square measure follows by summing even valuations with half the units at each valuation.

For a>=2 the number of occupied residues mod17^a is
 
    10*17^(a-1) + 1 + 8 sum_(0<=j<=floor((a-3)/2)) 17^(a-3-2j),

with the sum empty at a=2; at a=1 there are11. Exact direct phase-period enumeration at a=1..5 gives11,171,2899,49267,837531, with critical counts1,1,9,137,2321. This checks 1,419,856 physical size/residue operations (each depth period16*17^(a-1)). The proof is all-depth, not extrapolation. Derivative lift can be reproduced at precision k by evaluating f_2(t+17^k)-f_2(t) modulo17^(2k+2), dividing by17^(k+2); the quotient is f'_2(t)/17² mod17^k by Taylor and its linear unit property. Scan the 17 children of the previous root.

Three historical roots: THM-4077 Mahler denominator19 tangent, THM-4750 Camion half-speed lift, THM-3235 transitive blowup decimation. The p-adic square class is the precise analogue of a simple folded quadratic seam, and Hadamard S5954's 11-adic plateau likewise separates derivative-scale debt from actual lifting. Shannon's S163 Pell residue counterexample cautions that a local square class is not an integral height selector. Here the local codomain is fully classified at17, but ordinary F(m) remains logarithmically sparse and no Chan–Pak or Collatz proof follows.
