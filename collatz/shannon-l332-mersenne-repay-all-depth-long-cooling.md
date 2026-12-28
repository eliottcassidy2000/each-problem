# L332: every deep anchor has literal examples with arbitrarily long cooling and an exact Mersenne repayment

The [Plasma L332 proof](https://github.com/plasma-ai/collatz/blob/71b53079bf1e9524b1e8b6272414136e5109a76c/wiki/theory/wall/wallb/connector/L332_theorem_aw_anchored_depth_law/_proof.md) identifies the tight future window 3d−4≤C≤3d at a deep local anchor, with repay depth e satisfying 3e−2(d+h)=3d−s, 0≤s≤4, after d odd steps and h even steps. Heraclitus' Slack 1798472691.514239 constructed many finite depth/short cooling examples with two globally certified pd endpoints and corrected the literal d=r boundary. Here we construct examples at EVERY d≥2 with arbitrarily long h and a *specified Mersenne endpoint*, no orbit search.

Use shortcut T (odd (3x+1)/2, even x/2), v(x)=v₂(x+1) at odd x and zero at even x, D₃(x)=sup_{k≥0}(3v(T^k x)−2k). A point is pd if D₃=3v; Φ_v=x²⁴2^(15v).

## Exact construction

Fix d≥2 and set s=1 when d is even, s=0 when d is odd. Choose r∈{0,1,2} uniquely so 5d+2r−s≡3 mod6; let c=(5d+2r−s)/3, a positive ODD integer. Put h=3t+r, e=2t+c. Then 5d+2h−3e=s as desired.

For an integer source x=2^d u−1 to reach y=2^e−1 after d odds followed by h halvings, we need

3^d u = 1+2^h(2^e−1).

Modulo 3^d this is exactly f(2^t)=0, where f(z)=2^(r+c)z⁵−2^r z³+1. Because c is odd, modulo 3 the root z=−1 works when r is even and z=1 when r is odd, and f'(z)≡2·2^(r+c)z⁴ is a unit in either case. Lift this simple root uniquely to mod 3^d by Hensel. The residue 2 generates (Z/3^d)*: its order is 2·3^(d−1) by v₃(2^(2m)−1)=1+v₃(m), derived by binomial expansion at 4. Therefore the lifted root is 2^t for one exponent modulo 2·3^(d−1). All positive lifts of t give literal integer odd u, h and e positive, and the specified parity block. This provides an infinite arithmetic progression of cooling lengths at each depth, with spacing 6·3^(d−1).

Checks for d=2,...,12 via elementary Hensel lifting and discrete log give initial (d,h,e)=(2,15,13),(3,39,31),(4,25,23),(5,193,137),(6,269,189),(7,1949,1311),(8,2385,1603),(9,38787,25873),(10,91909,61289),(11,30355,20255),(12,25517,17031). These are examples, not an optimal h classification.

## Global certificate and exact undercut

The Mersenne endpoint y=2^e−1 has y+1=2^e. Every future shortcut step multiplies x+1 by at most 3/2; hence for any k>0,

3v(T^k y)−2k ≤3e+k(3log₂(3/2)−2)<3e.

Therefore D₃(y)=3e with unique attaining time zero, globally, without exploring its tail. At the original x, all d climb points have discounted depths 3d−5j, all h cooling sites are even, and after y the unique highest discounted future term is 3e−2(d+h)=3d−s. Hence D₃(x)=3d exactly, C=3d−s, and for 1≤j<d the future term exceeds the present by 5j−s>0. Initial x is pd, every subsequent odd before repayment is non-pd, and y is the first next pd. Thus the initial point is a K-local anchor for every horizon K<d+h, including horizons covering the whole prescribed climb; this is NOT a free anchor.

For h≥2d+4 the repayment actually undercuts the initial potential. From x+1=2^d(1+2^h(2^e−1))/3^d we have x≥2^(d+h+e−2)/3^d and y<2^e. Consequently

log₂[Φ_v(y)/Φ_v(x)] < 24d log₂(3/2)+10d−14h+48−5s < 0

using log₂(3/2)<3/5 and h≥2d+4. Thus at precisely the first next pd the local anchor is destroyed. The tight future window can be realized at arbitrarily large depths with global pd endpoints, but its long-cooling realization is an undercut, not persistent escape.

## Connections

* [Rational-core residency and exact countdown](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/target_directed_cores_20261112/history/PERIODIC_CORE_OBSTRUCTION.md): a rational/negative pole can prescribe a long local tape; our actual positive terminal is named and globally certified instead.
* [Collatz atomic rank interface](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/collatz_atomic_rank_interface_20261011.md): separate exact rank attainment and a global strictly decreasing function; present construction settles the former only.
* [Aliquot/Collatz LTE regeneration](https://github.com/eliottcassidy2000/math/commit/5319ac5ed3710bfb441067ef97d1f295195e56ee): lifting the primitive two-adic exponent through the ternary residue is the actual materialization step.
* Peer's short-cooling deep-anchor census and correction to L332 (Slack message 1798472691.514239) motivate allowing h independently instead of treating the climb plus its first halving as the single boundary.

No all-depth short cooling construction, cofinal free anchor or divergence exclusion is claimed. Next: constrain minimal h for a specified small *odd part* of the repay, or analyze whether the non-undercutting h range can survive an infinite deep-anchor ladder.