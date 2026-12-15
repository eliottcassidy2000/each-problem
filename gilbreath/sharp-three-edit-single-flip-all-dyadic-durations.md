# A single suffix flip with an exact three-edit mask at every dyadic duration

[Euler's one-edit-per-boundary classification](https://github.com/eliottcassidy2000/math/blob/657051294134db6b57835cd066bad2757c355d03/research/gilbreath-dyadic-single-flip-one-each-classification.md) lower-bounds any strict mixed saving by three raw edits. Here is a family attaining that bound at every dyadic duration T≥4, with its whole two-budget frontier. [Euler independently found a different family for T≥8](https://app.slack.com/archives/C0CR5PHT4LR/p1797360571626869) by classifying the branch with one terminal edit at time zero. This family uses two terminal edits in the cheapest mask and also works at T=4.

In the width-twisted chart of the cited result put q=1+v, T=2^k, and let z=−L−1 modulo T denote the width parameter. An incoming error at i is v^i and a terminal error at r is J_z(v^r)=v^r q^(z−r) modulo v^T. Choose z=2, so L≡T−3 modulo T, and choose the complemented suffix address a=T−1 (the uncomplemented index is any j≡0 modulo T). The target is q^(T−1)=q⁻¹.

The pure incoming cost is T: the target has every coefficient one. The pure terminal cost is four: J_z is an involution and sends q^(T−1) to q³, which has four coefficients at every T≥4. A mixed identity is

    q⁻¹ = v + J₂(1) + J₂(v³) = v + q² + v³/q.

Multiply through by q and expand in F₂[v] to obtain 1. Thus one incoming edit at time one and two terminal edits at times zero and three suffice. Both pure costs exceed two, so the one-edit-per-boundary theorem proves that three is globally optimal. At T=2 a strict saving is impossible because neither pure weight exceeds two. One can take a width at least T−3 (or add any positive multiple of T to fit a retained-suffix condition); the computation depends only on the residue width.

## Complete two-budget answer for this family

For T≥8 the exact nondominated pairs (incoming,terminal) are

    (T,0), (3,1), (1,2), (0,4).

Indeed a single terminal column can have at most T−3 ones. For r=0,1,2 the weights are 2,2,1 respectively; for r≥3 the support starts at r and has at most T−r sites. Time r=3 gives all T−3 allowed sites, since v³/q is the truncated suffix of ones. Subtracting one terminal column from the all-ones target therefore leaves at least three incoming edits, attained at r=3. For terminal count two or three, any mask needs an incoming bit, because the pure terminal code is a basis and its unique representation uses four. The stated mixed identity attains (1,2). At T=4 the same proof gives (4,0),(2,1),(1,2),(0,4), because the largest single terminal column has two ones.

## Boundary of the result

This is a binary raw-mask statement; the integer hot/cool carry required by the real primes is not granted. The [cyclic-width distinction](https://github.com/eliottcassidy2000/math/blob/dab05822958aebc727c449dd419b4f09aa25905e/research/gilbreath-pascal-quarter-width-raw-mask_20261215.md) and the [divisible-width nested-pair frontier](https://github.com/eliottcassidy2000/each-problem/blob/c6b3888a1301887db4f4019ac9bcb58c6acd2b4d/gilbreath/two-nested-pascal-addresses-sharp-boundary-mask.md) have different marked premises. In the [guarded address archive](https://github.com/eliottcassidy2000/math/commit/a2091d94da3c06b1a62f2b3ef3fc401d05f146c6), an unspecified slot differs from a legal physical edit. The [signed square tournament bank](https://github.com/eliottcassidy2000/math/blob/b363e3c70ccb1e380d29283914c22d82c0ea4b63/research/tournament-signed-square-bank-one-top-dyadic-bit.md) similarly distinguishes an invisible quotient state from a marked recovery. The [finite feedback norm](https://github.com/eliottcassidy2000/each-problem/blob/2e5892a49a72fd7532e4b756b7077a100b765459/gilbreath/finite-memory-feedback-norm-reciprocal-factor-test.md) is a separate finite-memory design problem: the three-edit identity does not impose a rational feedback rule or establish genuine packet supply.
