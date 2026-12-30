# Transfer 1747 (S546b): all zero-branch cores are Farey paths, with exact union measure

Source [S546b](https://github.com/eliottcassidy2000/math/commit/f79ab51147cb254f8573c5cacc458c3c1067dea1) audited 86 prime-power centered local cores and found them empty. This is an all-order statement for a *larger* bank: every reduced denominator 2≤q≤n at once. The only possible interbranch overlaps are actual adjacent fractions of the Farey sequence of order n.

## 1. Collapse nested stars by the minimum carrier

Given threshold h=1/n and a finite speed set V, for each q∈[2,n] with at least one speed divisible by q, let v_q=min{v∈V:q|v}. At each reduced unit fraction u/q, all q-divisible speeds have a danger interval centered exactly there, radius 1/(nv). These intervals are nested, so their union is just the strict open interval of radius R_q=1/(n v_q). Since v_q≥q, R_q≤1/(nq). All such centered intervals remain inside (0,1), not through the clasp. We omit the q=1 branch centered at 0; the result concerns all nonclasp unit centers, not all danger intervals.

## 2. Farey adjacency is forced

For two distinct fractions u/q,w/r, put Δ=|u r−w q|, a positive integer. Their centers are Δ/(qr) apart. If their open intervals overlap, then

`Δ < qr(R_q+R_r) ≤ (q+r)/n ≤ 2.`

Hence Δ=1, necessarily gcd(q,r)=1; moreover q+r>n. The standard Farey adjacency criterion (or its elementary determinant-one proof by the mediant) says exactly that such fractions are consecutive in the Farey sequence F_n. If q,r have a common prime factor, determinant1 is impossible. In particular **all different levels of a fixed prime-power tree have disjoint centered intervals**. At most different-prime denominator branches couple; no single p-adic tower carries these cross-center overlaps.

The exact inequality for a determinant-one neighboring pair is

`r/(v_q/q) + q/(v_r/r) > n.`

If both minimum carriers are at least twice their denominators, the left side ≤(q+r)/2≤n, so no overlap. Every actual edge has at least one owner speed equal to its denominator (not only divisibility). For any distinct centers, distance≥1/(qr)≥R_q and similarly≥R_r. Consequently neither interval contains the other center, much less the full other interval. There can be no triple open overlap since nonadjacent Farey vertices cannot overlap.

## 3. All local endpoint-protection cores peel

After collapsing equal-center nesting the overlap graph is a subgraph of a path: the Farey sequence between 0 and1 with the extreme centers omitted. Its components are paths or isolated points. At the leftmost center in any nonempty subset of intervals, the largest remaining interval at that center has an unprotected left endpoint. Other same-center intervals are smaller; every center to its right has its left endpoint strictly to the right of this left endpoint (its radius ≤ center separation). Remove the largest interval, then repeat at that center and the next. Thus even without collapsing the stars, the endpoint-protection peeling procedure empties the entire centered bank. This proves the archived prime-power empty-core observation without enumeration and extends it to all prime and composite q≤n simultaneously. The statement is only about the selected centered intervals; omitted higher-denominator intervals and the clasp interval may overlap them.

## 4. Exact total measure without a sweep

Let Q be the covered denominators 2≤q≤n. The union measure is

`M = Σ_{q∈Q} 2φ(q)/(n v_q)
−2 Σ_{q<r∈Q, gcd(q,r)=1, q+r>n} [1/(n v_q)+1/(n v_r)−1/(qr)]_+.`

There are φ(q) distinct reduced centers at q, and their centered lengths are 2R_q. Same-denominator intervals are disjoint. For coprime q,r≥2, there are exactly two unordered pairs of reduced fractions with these denominators at determinant1: solve the congruence ur−wq=1 in 1≤u<q,1≤w<r (unique), and reflect both fractions to get the opposite signed determinant. The q+r>n condition makes these pairs consecutive. No triple overlaps exist, so inclusion–exclusion terminates after pair terms. This is an exact arc-measure formula, with no global denominator LCM.

Exact rational replay on the archive's representative rows:

| n | max speed | overlap pairs | centered union (q≥2) |
|---:|---:|---:|---:|
|14|13|52|6/7|
|18|17|90|8/9|
|18|18|92|694781/787644|
|18|36|92|346175/393822|

For the AP rows the union is exactly 1−2/n: the full runner danger arcs for speeds≤n−1 have every reduced center denominator≤n−1, and omitting denominator1 removes only the open boundary arc around t=0 with radius 1/n, disjoint in its interior from the other centered arcs. The remaining point gaps include all unit walls. For non-AP rows the selected centered union is a genuine partial bank; its remaining uncovered measure is not automatically lonely because some actual danger centers were omitted.

Three archive lenses: [S546b prime-power local core](https://github.com/eliottcassidy2000/math/commit/f79ab51147cb254f8573c5cacc458c3c1067dea1), [cellwise Farey recombination](https://github.com/eliottcassidy2000/math/commit/2e03037b7e8ab1c8835d723c1eb9cb538345592d), [marked first-return renewal](https://github.com/eliottcassidy2000/math/commit/ea527990b8322a229b4172e00a4cfc023ce7ab9f). The [maximal zero-branch first coupling seam](https://github.com/eliottcassidy2000/each-problem/commit/c23f09197e5767a3570e5975a2d83ab0a71bfd78) measures overlapping *speed pools*; the present Farey path measures overlapping *physical interval endpoints*. They are different and both exact. No full LRC proof.
