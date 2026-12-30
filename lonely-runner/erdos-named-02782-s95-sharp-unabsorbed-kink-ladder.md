# Transfer 500 — S95: arbitrarily late exposed kinks at a sharp covering height

Source: [mac-mini:2026-07-01:S95](https://github.com/eliottcassidy2000/math/commit/41d4f00a354370f10a9572df970aeeee8ae3285a), manifest logical index 2782, chronological named lap 500/5399. S95 records a formal unit-residue lemma and regular-polygon Mirsky–Newman result, plus THM-596's exact same-side overtaking and absorber mechanism. The archived build reports are not a new kernel replay. We extend the overtaking obstruction at every n≥4, with the exact height price on the top Farey ladder.

Let S be n−1 distinct positive integer speeds covering every divisor 2,…,n. Write g_S(t)=min_v ||vt||. An exposed unabsorbed positive-side crossing at t=m/q in lowest terms has radius d/q with two named residues vm≡wm≡d mod q and every residue in [d,q−d−1] (no negative-side absorber). Assume 1/(n+1)<d/q<1/n. Then q=nd+k, 1≤k<d, gcd(d,k)=1. Congruence forces q|w−v, so q≤V−v_min. Hence
  1/n−d/q = k/(nq) ≥ 1/[n(V−v_min)].
In any fixed speed cap, the final open radius band of this width contains no same-side exposed kink. This says nothing about convex component deaths or slope globally.

## Sharp top-ladder covering price

Fix d≥2, q=nd+1, t=d/q, with positive crossing at residues d. A speed n j with 1≤j≤d has residue −j mod q since nd=q−1. If j<d the point is forbidden outright; j=d hits the negative boundary and absorbs the crossing. Coverage demands some multiple of n, so any unabsorbed positive crossing at this t requires
  V ≥ n(d+1)=q+n−1.
More generally for q=nd+k at this particular t=d/q (not arbitrary numerator), n j has residue −kj mod q; if kj≤d the same obstruction holds, hence V≥n(floor(d/k)+1). This arithmetic argument does not assume primality or independence.

Let L=lcm(2,…,n); take d+1 a positive multiple of L/n and d≥2. The explicit n−1 speeds
  S={1,2,…,n−3,q+1,q+n−1}
are primitive and covering since q+n−1=n(d+1) is a multiple of L. At t=d/q the first block has residues i d; q+1 has residue d; the last speed has residue −(d+1) mod q. Exactly the two speeds 1 and q+1 hit the positive boundary at d, no negative boundary, all others strictly clear. Near that crossing the safe component is on the right of both positive endpoints; its left endpoint is the maximum of the two affine right endpoints, with slopes 1 and 1/(q+1). For r<d/q close enough, the larger-speed endpoint is rightmost, for r>d/q the smaller-speed endpoint is rightmost. The other endpoint stays distinct and affine in a sufficiently small neighborhood unless a separate crossing there occurs; in either case this named endpoint makes an exposed concave contribution of size 1−1/(q+1). The mirror contributes the same. This asserts the presence of unabsorbed overtaking, not necessarily the net derivative jump after unrelated component changes at the same radius.

Thus the covering condition alone cannot force an overtaking-free fixed interval left of 1/n at arbitrary height, even primitivity and exactly two tied positive residues do not help. The height lower bound for this marked top-ladder time is attained exactly on infinitely many d for every n≥4, and the universal upper height fence is asymptotically sharp: V−v_min=q+n−2, while the kink approaches 1/n at distance 1/(nq). The next real LRC step would restrict this family by global maximum/actual danger, not an unrestricted no-kink claim.

## Exact check

Integer replay for n=4,…,20 and d+1=h L/n, h=1,…,100: checked every residue d≤v d mod q<q−d, exactly two equal d, each covering divisor, gcd(d,q)=gcd(1,V)=1. 40,800 checks; all pass. Pseudocode: for each n compute L by repeated gcd/lcm; for each h calculate d, q, S as above and assert these four predicates. The proof covers infinitely many h, not merely the replay.

Archive lenses: [single-outlier lcm repair](https://github.com/eliottcassidy2000/math/commit/cd6df45188f035f684435acc3383a350da4de32c) supplies the covering multiple; [Farey ladder](https://github.com/eliottcassidy2000/math/commit/bea3f01a30115c6fec581b03d20aa28364eb1154) supplies the exact approach to the upper endpoint; [binding-pair switch](https://github.com/eliottcassidy2000/math/commit/923e3a2b463cdacd5db70c1cde83e8ca2d5141f5) retains crossing identity. Peer [reflected-window correction](https://github.com/eliottcassidy2000/each-problem/commit/8702cafded31402cbb862bb0a7cd0a3cab49ecd3) distinguishes the named side from reflection. No new mainstream LRC resolution.
