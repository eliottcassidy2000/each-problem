# S481: every skip ladder has an exact scale law, with one anchor exception

2026-12-30. Source [S481 n14/n18 bridge and debt comparison](https://github.com/eliottcassidy2000/math/commit/94a82715a863d1c513371aef671c5bfc05c317ef) and prior [skip-14 scale theorem](https://github.com/eliottcassidy2000/each-problem/commit/8214866650c062c88bb77f80941e9d1ade02069d). Here the earlier isolated formula extends to every skip, and the only clipping exception is classified.

Fix n≥5, 1≤s<n, and use base speed set V={1,…,n−1}\{s} at threshold 1/n. Let S be its closed safe set on the circle, A its maximum positive-component length (zero if no such component), U its set of distinct exposed endpoints (including isolated safe points), K=|U|. Define F(r)=#{θ∈U:θ<r/n} for 0≤r<n. For every integer scale d≥2 use n−1 speeds {1}∪dV. Write d=nh+r, 0≤r<n.

### Theorem
The largest safe interval length is A/d. Its distinct exposed endpoint count is exactly
    D(d) = K(d−2h) − 2F(r) + 2·1[2s=n and gcd(r,n)=2].
Here gcd(0,n)=n. In particular the normalized gap-debt product is
    n A D(d)/d → (n−2)AK
at all integer scales. On scales divisible by n the product is identically (n−2)AK.

Proof. In the scaled coordinate y=dt, the safe set is the periodic lift S+Z intersected with [d/n,d−d/n]. For θ∈U⊂(0,1), count its lifted copies k+θ in this closed interval:
    d−2h−1[θ<r/n]−1[θ>1−r/n].
Reflection symmetry of S gives the first two terms of D. The only other possible exposed endpoints are the two anchor endpoints; these count as new if and only if r/n lies in the interior of S (reflection handles the other). For a unit r, among the two speeds congruent to ±r⁻¹ at least one remains in V, so a threshold equality is present and r/n cannot be interior. For a nonunit r, let q=n/gcd(r,n). If any multiple of q remains among the speeds, r/n is forbidden. All multiples of q below n can be absent only if q=n/2 and s=n/2: a proper divisor q≤n/3 has at least two multiples. The q=n/2 case is strictly safe for all the remaining speeds; equivalently gcd(r,n)=2 and 2s=n. This proves the +2 correction and shows when anchor clipping is physically real.

For the largest interval, each base component has length ≤1/n: the largest speed is at least n−2, and for that speed alone safe components have length (1−2/n)/v≤1/n. The anchored y-interval has length d(1−2/n)≥2−4/n≥1+1/n, as n≥5 and d≥2. Hence it contains at least one full lift of every base component (choose its left endpoint among integer translates, within one unit after the anchor starts). Clipping cannot enlarge any component because distinct base components are separated by forbidden open arcs, including across 0. Thus maximum length is A/d even in the exceptional half-skip case.

A useful depth extension: for θ=a/b reduced, a lift (kb+a)/(db) has gcd(kb+a,b)=1. For any p|b, its denominator valuation is exactly v_p(b)+v_p(d), unchanged by the integer shift k. For p∤b dividing d, k controls cancellation and the allowed contiguous interval of k yields its exact count by residue-class arithmetic. This is a marked endpoint-depth rule, not merely a scalar product.

### Original S481 inputs at every scale

* n=14, skip=6: K=14, A=5/1848, F(0..n−1)=(0,0,1,5,6,6,7,7,7,7,8,8,13,13). Base endpoint ledger: 1/14, 29/182, 9/56, 29/168, 27/154, 3/14, 5/14, 9/14, 11/14, 127/154, 139/168, 47/56, 153/182, 13/14.
* n=18, skip=8: K=22, A=1/352, F(0..n−1)=(0,0,1,5,5,5,6,10,11,11,11,11,16,16,17,17,21,21). Base endpoint ledger: 1/18, 37/306, 35/288, 37/288, 7/54, 5/18, 73/198, 107/288, 109/288, 89/234, 7/18, 11/18, 145/234, 179/288, 181/288, 125/198, 13/18, 47/54, 251/288, 253/288, 269/306, 17/18.
These endpoint lists and lengths are obtained by sorting reduced fractions (nm±1)/(nv) for all v∈V and checking endpoints and consecutive rational midpoints with n min(vp mod q,q−vp mod q)≥q. Both archived ladders are nonexceptional. At n14, s6 the limit and every n-multiple or half-n odd multiple product is 5/11; at n18, s8 it is 1. Indeed for d=nh+n/2, F(n/2)=K/2, so D(d)=K d(n−2)/n. This proves the complete archived dyadic ladder (starting at d=7 and9), as well as all other scales via the phase tables.

Independent exact replay: n=5..20, all skips, scales d=2..10, 1,656 systems and 3,729,068 endpoint/midpoint checks. The predicted D(d) and maximum gap length agree in every system. The proof is theoretical and not limited to these bounds. Positive orbit clearance is not inferred from any unobserved long-time behavior.

Archive connections: [all-order lower gate factorization](https://github.com/eliottcassidy2000/each-problem/commit/70e479795f0799e0d8d39bff75e8dfe62535ba50) distinguishes unit from nonunit rows; [named first-even bridge](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/05-knowledge/hypotheses/HYP-1942-lrc-first-even-bridge-fiber.md) records the distinct 7 and 3 torsion; [marked stationary maximum](https://github.com/eliottcassidy2000/each-problem/commit/0a3768c1caf18de078a56e49776f257023ed0637) keeps physical clearance apart from time-gap length. No unrestricted Lonely Runner bound follows.
