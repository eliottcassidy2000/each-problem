# S589 — a reflection-equivariant dyadic seam, without division by two

Source: [Opus S589, HYP-2131](https://github.com/eliottcassidy2000/math/commit/a868b63ff04258f237b1204c9b5abbf935d350b6). The archived "bad place 2" assertion is correct for integral comparison of labeled clocks, not for the field Q(zeta_14)=Q(zeta_7), which is unramified at 2. The next question is whether reflection preserves the comparison *at finite precision*, not just over Q. This proves an exact norm/anti-norm law; it does not solve Lonely Runner.

## Theorem (dyadic reflection descent, all odd tame cores m>1)

Let a>=0, m>1 odd, O=Z_2[zeta_m], eta=zeta_m, bar eta=eta^-1. Put
A=O[Y]/(Y^(2^a)-1), B=product_{j=0}^a O[Y]/Phi_{2^j}(Y), E:A->B the simultaneous evaluation.
The involution c conjugates O and sends Y to Y^-1. Let C=B/A, f=cond(A,B). Every equivariant O-module M, *including arbitrary 2-power torsion*, has a natural additive isomorphism
M = eta M^c + bar eta M^c (unique coordinates),
under which c swaps the coordinates. In particular:
- C^c is the cokernel of A^c->B^c: taking fixed points is exact.
- Both N=1+c and D=1-c are onto the fixed and anti-fixed groups respectively; ker N=im D and ker D=im N. These are literal maps, not averaging by 1/2. All Tate groups of C2 on M vanish.
- If C is viewed as a finite Z_2[C2]-module, it is a direct sum of (Z/2^e)[C2], with multiplicity (phi(m)/2) phi(2^(a-e)) for 1<=e<=a. Thus C^c has exactly these cyclic Smith factors. This determines the reflected action, not only the order.
- For every r>=1, (M/2^r M)^c=M^c/2^r M^c canonically, and alike for 2^r-torsion. In particular the fixed finite-precision evaluation has kernel and cokernel of equal size 2^{(phi(m)/2) sum_{i=1}^{min(a,r)} 2^(a-i)}. Reduction of c mod2 has Jordan blocks of length two on each nonzero cyclic factor reduced mod2; no residual fixed block is missed by the norm.
- The intrinsic real conductor is f^c. Fixed points on B/f and A/f are their actual real quotients. log_2 |B^c/f^c|=phi(m)(2^a-1), twice log_2 |C^c|.

## Proof

At each maximal ideal over 2, eta has exact order m: X^m-1 has simple roots in characteristic 2 and its cyclotomic factors for divisors of odd m are pairwise disjoint. Since m>1, eta and bar eta are distinct there. Thus eta-bar eta and eta+bar eta are units in O. The same holds for eta²-bar eta², their product. Solving
```
[ eta     bar eta ] [u] = [v]
[ bar eta eta     ] [w]   [cv]
```
is valid in ANY O-module, including torsion (inverse matrix is over O). Conjugating and exchanging the equations shows by uniqueness that cu=u and cw=w. Conversely these fixed coordinates give c(v) by swapping. Naturality holds for O-linear maps commuting with c. Exactness on fixed points follows either by these paired coordinates or by lifting and taking a norm, which sends (u,w) to (u+w,u+w). The anti-norm sends (u,w) to (u-w,w-u). This proves both norm identities even at characteristic two.

For A and B, the coordinates in [S588 full complex gluing](https://github.com/eliottcassidy2000/each-problem/commit/293f7ad7677ef70a133011a3a37c8a7ea45d518b) identify c with literal reciprocal conjugation in X. The known complex Smith multiplicities phi(m)phi(2^(a-e)) now halve by the direct-sum coordinates and uniqueness of finite abelian-group invariants. For each r, exact descent of reduction gives the asserted equality; the fixed map has equal source and target ranks, so its finite-precision kernel and cokernel have equal order given by the Smith factors. Summing min(e,r) times the multiplicities gives the displayed formula. The norm rank on C/2C is half its dimension, rather than zero as naive averaging would suggest.

To identify the real source without relying on degree counts: F(X)=Phi_m(X^(2^a)) is reciprocal monic of degree 2s, constant term 1. There exists monic G(T) of degree s with F(X)=X^s G(X+X^-1), by the integer recursions for X^k+X^-k. The algebra A has presentation over R=Z_2[T]/G by X²-TX+1; it is free over R with basis 1,X. An element u+vX is fixed iff 2v=0, hence v=0 (R is Z_2-free). So A^c=R, the actual real polynomial order. The same argument on each B factor identifies its fixed maximal real order. This also identifies each reduced ring's fixed part, a fact *not* implied by rational invariant theory.

The conductor is c-stable. If y in B^c has yB^c contained in A^c, then every b in B is eta u+bar eta w for u,w in B^c. Since eta,bar eta lie in A, yb lies in A. Thus y is in f, proving the intrinsic conductor equality. Exact descent and the complex conductor colength from S588 give the formula.

The odd tame core is essential. For m=1,a=1 the two evaluations at ±1 have C=Z/2 with trivial conjugation; the norm is zero, the fixed subgroup nonzero, and the Tate law fails. This furnishes a sharp contrast, not a general claim that order-two actions have exact invariants.

## Replay and source bridges

Direct GF(2) check: for m in {3,5,7,9,11,13,15,21,25,27,31}, a=1..4, construct Phi_m by exact monic division of X^m−1 over GF(2). In the tensor basis eta^i Y^b, evaluate all source monomials into each factor using Y order 2^j and Phi_{2^j} = Y^(2^(j-1))+1 for j>=1, j=0 as Y+1. Construct each target norm column e+c(e) using eta exponent −i mod m and Y exponent −b mod 2^j. Rank E; then rank concatenated [E,N_B]. Their difference is the rank of induced norm on C/2C. All 44 cases (1,920 cokernel coordinates) yield dim C/2C=phi(m)2^(a-1) and norm rank half. At m=7,a=1..4 the pairs (dim,rank) are (6,3),(12,6),(24,12),(48,24).

Three archive lenses: [inverse-pinch carry](https://github.com/eliottcassidy2000/each-problem/commit/504002b3dd840a86a17a461bc7bf6cc24c81c00a) keeps the binary lift mark; [real chartwise conductor](https://github.com/eliottcassidy2000/math/commit/0e99c96f1d863779447871738de17b20ee3c2394) prices supported edits; [rank-minimal Frobenius marks](https://github.com/eliottcassidy2000/math/commit/7c7a6df6b04f6f74b2b6397bcfe93b4d90eeba65) retains exact odd orbit directions. The earlier [cyclic norm-defect law for path homology](https://github.com/eliottcassidy2000/each-problem/commit/af08c6c003c1b3a0bdd3fd8ead777e274f0dfa09) illustrates why free action on charts alone need not imply a primitive norm on homology: here an explicit semilinear basis *does* guarantee exactness on every equivariant O-module. S589's quasicrystal/RG proposals remain metaphors until a bound on the actual runner margin is proved.

Independent audit confirmed unit determinant, arbitrary torsion descent, norm/anti-norm exactness, real presentation and intrinsic conductor equality. No priority claim beyond this exact archive comparison.
