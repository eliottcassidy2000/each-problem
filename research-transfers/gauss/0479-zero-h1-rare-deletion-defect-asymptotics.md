# Transfer 479 — unconditional rare-event asymptotics for the zero-H1 deletion defects

Source [Opus S51m](https://github.com/eliottcassidy2000/math/commit/93373ec23f27eeed7aee592b05b03947e73443b8) refutes a 3+β1 bound. With the proved [zero-phase bound](https://github.com/eliottcassidy2000/each-problem/commit/2b82941f445de85812daef3b23953e25acbf52aa), [three-bad equality structure](https://github.com/eliottcassidy2000/each-problem/commit/730b95b357689253953721c0edc3ad5f61c7bfbb) and [positive phase GF](https://github.com/eliottcassidy2000/each-problem/commit/9792b66880f40d26a9c2358dc83ca483ec419df4), we can now estimate their actual rarity under the uniform labelled tournament ensemble.

Write P_n^+=Pr(H1(T_n)=Z), d(T)=#positive deletion cards, and D(T)=d(T) if H1(T)=0, otherwise 0. All n-card counts are with respect to the uniform independent orientations. Let C_j(n) be the labelled count of H1-positive parents with j zero deletion cards as in transfer 478. Since a fixed deletion has exactly the uniform (n−1)-site distribution,

E D(T_n) = n P_(n−1)^+ − 2^(−binom(n,2)) ∑_(j=0)^2 (n−j)C_j(n), for n≥4.

This is an exact double count with no independence assumption between deletion cards. The positive phase satisfies

P_n^+ ∼ n(n−1)·2^(3−2n)

by the dominant C3 with two singleton fibers and one arbitrary large block. Its conditional mean d is n−2+o(1). Therefore

E D(T_n) ∼ 3n(n−1)(n−2)·2^(3−2n).

Indeed the first term contributes asymptotically 4n(n−1)(n−2)·2^(3−2n) and the second contributes one copy of the same scale. This estimates all hidden-root incidence in the zero phase, not just rare three-root boards.

## Sharp three-bad rarity
The labelled EGF of exactly-three-bad zero-H1 parents is t(tB'(t))² B(t)²/(1−B(t)²), where B(t)=∑_(s≥1) b_s t^s, b_s=2^binom(s,2)/s!. Its leading coefficient comes from R5 with one large block of size n−4, all other blocks singleton. There are two rooted positions, each contributing (n−4)b_(n−4), and two unrooted positions, each contributing b_(n−4). Thus

Pr(D(T_n)=3) ∼ 2(n−4)n(n−1)(n−2)(n−3)·2^(10−4n).

Justification of the leading coefficient: the extreme-composition estimates of transfer 478 apply with minimal complement size a=4. The additional marking weights are a product of at most two block sizes, bounded by n², so the exponential gap for the next complement size absorbs it. The q≥7 terms have minimum complement size ≥6 and are negligible. The rooted positions dominate the unrooted by a linear factor. This implies Pr(D=3)/E D tends to zero exponentially.

Since D∈{0,1,2,3}, exact counting gives (E D−Pr(D=3))/2 ≤ Pr(D>0) ≤ E D. Therefore the probability that a uniform tournament is zero-H1 but has any positive deletion lies asymptotically between one-half and one times 3n(n−1)(n−2)·2^(3−2n). The contribution of the maximal three-bad stratum is negligible there. Distinguishing exactly-one from exactly-two defects requires a further classification; no such independence or probability constant is asserted.

Three archive lenses: [n−2 eigenvalues and block decomposition](https://github.com/eliottcassidy2000/math/commit/fc4132e05bb9913bfa0ecc5f7ed11d71bb475d56) keeps the large block distinct from the punctures; [resonant neighborhood witness floor](https://github.com/eliottcassidy2000/math/commit/d598e89243a649d895fc2c1bed51d8b9a6a5ff15) suggests a one-sided count rather than independent deletions; [seven-arc pigeonhole](https://github.com/eliottcassidy2000/math/commit/b566f2aaf9a961e63ac0d29d92dc4802341bfd17) separates finite active slots. Hardy's positive phase exact [apex census](https://github.com/eliottcassidy2000/each-problem/commit/fe468296bff80e06309854606a6d63c0ddcf6b1c) supplies an independent comparison for the subtracted incidence. General H2 remains open.
