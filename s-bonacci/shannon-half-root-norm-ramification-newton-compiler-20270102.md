# Exact local half-root ramification in the s-bonacci norm ladder

2027-01-02. Follow-up to Oracle's archived [S2 polygonal/golden source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/archive/MSG-735-from-oracle-2026-05-04-oracle-2026-05-03-s2-polygona.md) and Nemenyi's norm ladder. Work in the degree-s quotient algebra (so no irreducibility assumption is required). Let s≥2, P_s(X)=X^s−Σ_{j<s}X^j, β=X mod P_s, λ=2β−1. Then |Norm λ|=N=2^(s+1)−3, and β is a unit. Thus the local λ valuations determine those of every ladder value λ^(n−1)β^binom(n−1,2).

Set Y=2X−1. The polynomial
G(Y)=(1+Y)^s(Y−3)+2^(s+1)=(Y−1)2^s P_s((1+Y)/2)
has constant N, linear coefficient 1−3s, quadratic coefficient s(5−3s)/2. Fix an odd prime p|N (necessarily p≠3), write w=v_p(N), t=v_p(3s−1).

If t=0, the zero residue root is simple and the unique local λ-divisible direct factor is linear, with λ valuation w. If t>0, that root is exactly double since its quadratic coefficient reduces to 2/3≠0. Hensel splits the degree-two local factor from all other factors. The others have λ unit. Moreover the only possibly multiple residue root of G is Y=0: derivative is (1+Y)^(s−1)((s+1)Y+1−3s), and Y=−1 is not a root. The extraneous root Y=1 remains simple since p∤s−1.

Newton polygon of the degree-two small-root part gives precisely:
- w<2t: both roots have ordinary normalized p-adic valuation w/2;
- w>2t: valuations t and w−t, each root individually in Q_p because their distinct valuations distinguish the two conjugates;
- w=2t: both roots have valuation t.
The other polynomial roots have valuation zero.

## Exact splitting test even at the critical tie

The critical point is Y_c=(3s−1)/(s+1), in pZ_p. Put
C=(s+1)^(s+1)−2^(s+1)s^s,
G_c=2^(s+1) C/(s+1)^(s+1),
a_2=(s+1)(1+Y_c)^(s−1)/2.
Here G_c=G(Y_c) and a_2=G''(Y_c)/2 is a p-unit. Taylor expansion writes G(Y_c+Z)=G_c+a_2 Z²(1+Z B(Z)) with B integral p-adically. On the disk v_p(Z)>0 the analytic change of coordinate Z↦Z sqrt(1+Z B(Z)) is a bijection: the square root near 1 exists by Hensel (p odd), and its change of coordinate has derivative 1 modulo the maximal ideal, with inverse by Hensel or contraction. This works over each finite extension of Q_p containing the relevant small roots. Hence the two-root local algebra is exactly determined by the squareclass of
U=−G_c/a_2.
If v_p(C) is odd it is a ramified quadratic field. If v_p(C) is even the unit part of U is square mod p exactly when the quadratic splits; otherwise it is an unramified quadratic field. The polynomial discriminant can have larger valuation than the field discriminant, and it is the critical-value squareclass that resolves the tie, not just v_p(N).

For s≥2 the critical value is nonzero: for F(X)=X^s(X−2)+1, F(1)=0 and F'(1)=1−s<0, and the positive unique critical point 2s/(s+1)>1 is its strict local minimum. Thus the local quotient is separable.

## Fermat-quotient rarity of a higher norm valuation at the double root

Let q_p(b)=(b^(p−1)−1)/p mod p. On the double-root branch (3s−1≡0 mod p), the condition w≥2 is equivalent to
3 q_p(3)=4 q_p(2) mod p.
Indeed 2^(s+1)≡3 mod p; raising that ratio to p−1 modulo p² changes its linear defect by a unit, and s+1≡4/3 mod p. This is the exact generalized Wieferich gate for 27/16. It is independent of the s representative once the double-root and root-existence hypotheses hold.

An exact elementary sieve and modular powering through p≤200000 gives only p=73 and p=83 satisfying this Fermat-quotient condition; p=73 lacks 3 in <2> mod p (ord_73(2)=9), so cannot enter the norm ladder. For p=83, ord=82, log_2(3)=72 mod83, and s=3597 mod6806 is the double-root branch. All Newton and splitting regimes actually occur at this prime:

|s|w|t|v_p(C)|unit part of U mod83|quadratic factor|
|---:|---:|---:|---:|---:|---|
|3597|2|1|2|45|unramified field|
|105687|2|1|3|39|ramified field (critical valuation rises)|
|452793|3|1|2|28|split, root valuations 1 and 2|
|486823|2|2|2|82|unramified field|

These are exact modular computations, not approximate algebraic roots. For comparison the golden s=2,p=5 case is the ordinary ramified w=t=1 branch; tribonacci s=3,p=13 is simple, as Nemenyi proved. Among s≤600 there were 46 double-root (s,p) pairs, all with w<2t.

Three archive lenses:
- [Lucas/Mersenne separate returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac): a common order does not identify the local valuation.
- [prime determinant order](https://github.com/eliottcassidy2000/math/commit/58bd143224ce0b6775f90081dc01476b27f8619f): the critical discriminant is a distinct register from the norm.
- [saturation at arbitrary precision](https://github.com/eliottcassidy2000/math/commit/4556f033eba7a6165976f7b6b45c49a26d3e5eb8): distinguish first-layer resonance from deep ramification.
This is exact local arithmetic of the s-bonacci norm evaluation, not a tournament realization theorem.
