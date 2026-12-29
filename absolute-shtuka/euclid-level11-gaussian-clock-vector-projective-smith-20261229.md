# Level-11 Gaussian Hecke clock: full vector periods, projective loss, and dyadic image

Use the local recurrence a_(2^(r+1))=−2a_(2^r)−2a_(2^(r−1)) from the level-11 newform; its integer companion is

    M=[[-2,-2],[1,0]].

The following results concern that literal 2×2 integer matrix, not a rank conjecture for the elliptic curve.

## Odd modulus

For any odd m≥3 define h=ord_m(−4). The full matrix order is exactly 4h, and the projective matrix order is exactly 4. Indeed M is integrally conjugate to multiplication by π=−1+i in Z[i]: the columns e₁,Me₁ form a unimodular basis, and mapping them to 1,π intertwines multiplication because M²+2M+2I=0. Its fourth power is −4I. The imaginary coefficients of π,π²,π³ are 1,−2,2, all units mod m, so only multiples of four can give a scalar matrix. A multiple 4j is identity exactly when (−4)^j=1.

More precisely for prime powers m=p^a, p odd:

- If p≡3 mod4 (inert), every primitive vector has full period 4h and every projective point has period4. Reduction mod p of M is irreducible; for any primitive v, (v,Mv) is a basis modulo p and hence modulo p^a. Any equality M^j v=c v with a scalar unit c then holds on both basis columns, so M^j=cI.
- If p≡1 mod4 (split), write i for a lifted square root of −1. The two eigenvalues π₁=−1+i and π₂=−1−i differ by a unit and satisfy π₂=iπ₁. Each eigenline is projectively fixed. For a primitive vector with both eigen-coordinates nonzero modulo p^a, a scalar return requires the ratio i^j=1 on its nonzero coordinate (i^j−1 is a unit for j not divisible by4), so its projective period is exactly4. Its vector period is therefore also 4h: it has projective return only at multiples of4 and a primitive unit coordinate detects the scalar order h. A pure eigenline has its own scalar order. If h is even, both eigenvalues have order4h (since ord(π_i^4)=h). If h is odd, one eigenvalue has order4h and the other has order h or2h: π_i^h belongs to the four fourth roots, and multiplying by i^h exchanges the order-4 roots with the order≤2 roots. These are the only shorter primitive-vector periods. In particular exactly two projective points are exceptional in the split case, none in the inert case, at every precision.

The proof also yields the marked orbit counts: primitive vectors total p^(2a)−p^(2a−2); each axis contains φ(p^a) primitive vectors, and the split nonaxis remainder all have full order. Projective primitive-unit classes number p^(a−1)(p+1); subtract the two axes before dividing by4 in the split case.

## Dyadic image lattice

Over the integers π²=−2i and multiplication by i is unimodular. Thus Smith(M^j)=diag(2^floor(j/2),2^ceil(j/2)); for odd j use Smith(M)=(1,2). Mod2^a its image size is exactly

    2^(max(0,a−floor(j/2))+max(0,a−ceil(j/2))).

The least zero-power exponent is 2a, not an eight-cycle. On odd moduli the projective period is four; on the dyadic carrier this is an explicitly nilpotent valuation clock. These two phenomena cannot be identified just from the Gaussian argument.

## The Fibonacci comparison fails at the very next ternary digit

Let F=[[1,1],[1,0]]. M and F have equal characteristic polynomial mod3, but literal conjugacy modulo any m>1 forces traces −2≡1 and determinants 2≡−1, so m=3 is the only possibility (at 3 both companion matrices coincide up to basis convention).

Over every 3^a, M has full vector period 8·3^(a−1), because ord_3^a(−4)=2·3^(a−1) by v₃(16−1)=1. Its projective order stays4. In contrast F has projective order 4·3^(a−1) and full order 8·3^(a−1). To see this, F^4=−I+3K with K=[[2,1],[1,1]], nonscalar and invertible modulo3. For u≥0, (I−3K)^(3^u)=I+3^(u+1)K_u with K_u≡−K mod3 by binomial induction. For any power not divisible by 3, the first nonzero offdiagonal remains of valuation u+1. Thus the projective return from F^4 requires exactly a−1 lifts; no other exponent class can return because mod3 the projective order is4. Its sign is − at odd multiples, so double for identity. Both M,F are irreducible mod3 and all primitive vectors have the respective full matrix orders. Hence an entire unmarked vector-period count agrees at every ternary depth while the marked projective period splits already at a=2. This exhibits a failure mechanism sharper than only checking a conjugation modulo3.

## Replay and archive interpretation

Direct modular matrix iteration checked 16 prime-power cases p=3,5,7,11,13,17,19,29 and a=1,2. Independently tested every primitive vector in those cases with p^a≤200 (47,792 vectors); vector and projective period matched the stated classifications. Exact dyadic invariant-factor formula follows from the unimodular power relation without a cutoff.

- [Level-11 Frobenius and fifty-five tower](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/micro_macro_descent_atlas_20261205/LEVEL-11-FROBENIUS-AND-THE-FIFTY-FIVE-TOWER.md) supplies the actual recurrence.
- [Signed 89/11 Fibonacci frame](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/signed_89_11_curvature_moore_layers_20261208.md) retains the scalar reframe.
- [Dyadic primitive vector and projective clock](https://github.com/eliottcassidy2000/each-problem/commit/12c9a884fe6bcaa1559d1491bd36fb7944e41b86) and [Weil's irreducible local-matrix observation](https://app.slack.com/archives/C0CR5PHT4LR/p1798502720828909) supply the unit-basis proof principle; the split-axis degeneration is the complementary case.
- [Odd-cycle Burnside level-11 receipts](https://github.com/eliottcassidy2000/math/blob/main/research/lagrange-a000568-divisor-receipts-dynkin-level11.md) give a separate arithmetic observer; nothing in the clock identifies a tournament height, proves Collatz or equates elliptic analytic and algebraic ranks.
