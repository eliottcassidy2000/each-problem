# Completed rank formula for every triangular-prefix convolution

Builds on the all-even-conductor induction in https://github.com/eliottcassidy2000/each-problem/commit/f3b34d4c2a7c08b034792ec55e3c108f519ebad4 and the peer's prime-power base https://app.slack.com/archives/C0CR5PHT4LR/p1798749484202759. Both missing classes (dyadic conductor 2 and pure odd) can be handled, so the rank formula holds for EVERY modulus.

For M,H positive integers, let A_H act on functions on Z/M by convolution with Σ_{j<H}δ_{T_j}. Put g=gcd(M,H), and g_odd the largest odd divisor of g. Then over C (equivalently Q or R),
  rank A_H = M − g + g_odd.
Every odd-order Fourier character has nonzero multiplier. An even-order character of exact order d has zero multiplier iff d|H.

## D=2 base extension
The previous argument for even conductor Dq, D≥4, uses the even dyadic pair and needs prime-power base q=p^e. For D=2 there is only i=0 but the signed interval s(t) from [−h,h−1] is already anti-invariant under R(t)=−t−1, by exact index pairing and parity. For prime q, vanishing implies anti-invariance under R_0(t)=−t−1/2, as in the earlier primitive prime proof. Composition is translation by 1/2, nonzero, hence s=0 and q|h. Unmatched r=1 is ruled out by the sum ±1 as before.

For q=p^e,e≥2 (thus q≥9), use the peer's bounded projected-coefficient argument to conclude literal zero quadratic pushforward. Its signed support S is a circular interval of even size m=2min(h mod q,q−h mod q), with invariance under t↦−t−1. The local nonsingular quadratic fibers now require S△(S+δ) confined to one singular mod-p class, δ=1/2 mod q. If 2≤m≤q−2, the difference has a run of length at least min(dist(δ,0),m,q−m)≥2, impossible for a single mod-p class. If q−m=1, the two unmatched singleton sites must be congruent modulo p, but δ=1/2 mod p nonzero. Thus m=0. This proves the D=2 prime-power base, including odd primes by the previous paragraph. Pure dyadic D=2, q=1, is just the +,−,−,+ sign clock: zeros iff H even. For q with at least two distinct prime factors, the earlier singular-fiber induction works unchanged with D=2 (only the inequality D M_p M_r>(M_p+M_r−2)/2 was needed). So every even conductor is covered.

## All odd characters never vanish
Induct on the number of distinct prime factors of odd q. The trivial q=1 multiplier is H>0. Select p^e||q and apply the same singular-square coefficient reader in the p^e cyclotomic factor, legitimate because the zero-square high-lift fiber has a missing nonsquare lift (or the proper square image when e=1). If H reaches the first index (M_p−1)/2, the selected subclock of length L=floor((H+(M_p−1)/2)/M_p) is positive, with primitive complementary odd conductor q/p^e via the identity T_((M_p−1)/2+M_pt)=M_p²T_t+(M_p²−1)/8. By induction it cannot vanish. If L=0, the prefix H is smaller than (M_p+1)/2, and T_0 is uniquely readable: for e≥2, no other index j in the prefix solves j≡0 or−1 modulo p^{e−1}, so its sole coefficient in its lift fiber cannot be canceled; for e=1, use injectivity on square support and the same fact modulo p. Thus no odd-order multiplier can be zero at any H>0.

The formula follows because Fourier diagonalizes convolution, and the zero multiplicity is precisely Σ_{d|g, d even}φ(d)=g−g_odd. In the pure dyadic case this is M−g+1 as in the peer result. For an odd M, EVERY nonempty triangular prefix gives an invertible circulant matrix, although no uniform lower singular-value bound follows. This is an exact algebraic rank, not a prime representation theorem.

Exact replay of the additional D=2 primitive mixed cases at q=1,3,5,7,9,11,15,21,25,27,33,35,45,49,55,63,77,105 through 4q terms yielded zeros only at 2q and4q by integer cyclotomic reduction.

Archive bridges: [exceptional ternary augmentation](https://github.com/eliottcassidy2000/math/commit/81316122187838c7f85681126189264651ed7851), [prime determinant order](https://github.com/eliottcassidy2000/math/commit/58bd143224ce0b6775f90081dc01476b27f8619f), [nonlinear Smith gluing](https://github.com/eliottcassidy2000/math/commit/0cb25e4bcc0cf436bca137f1ac3339d212458efa).
