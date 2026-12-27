# Transfer 2174 — exact composite-shell good-tick count and a prime-power cylinder histogram

Source https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L55438 (S700/THM-420). The coprime shell-partner lemma alone does not extend to arbitrary nonunit speeds. Here count the entire grid, preserving nonunit denominators as separate marks.

Let C=2n−1 odd, V a set of n−1 positive speeds, and t=m/C. Let U_C be the set of antipodal unit residue classes represented by speeds (identify v and −v among units). The exact number of nonzero ticks with every distance ≥2/C is
1_{C∤v for all v}·(φ(C)−2|U_C|) + Σ_{q|C,1<q<C, q∤v for all v} φ(q).
Proof: classify m by its reduced denominator q=C/gcd(m,C). For q<C odd composite divisor, q≤C/3, so a nonzero image has distance ≥1/q≥3/C; the whole stratum is safe exactly when no speed is divisible by q. For q=C, unit m can map a speed to 0 only if C divides it; mapping to ±1 is possible only for unit speeds and excludes exactly their antipodal inverse classes. No other exclusions occur. In particular strict grid failure is precisely simultaneous exhaustion of the unit stratum and the smaller divisor strata; if no speed is zero mod C, smaller strata are all blocked iff for each prime p|C some speed is divisible by C/p. The formula gives exact counts and orders, not only this yes/no criterion.

General threshold h/C for positive integer h≤C/2: on denominator q put L=ceil(h q/C)−1. If any speed is zero mod q the stratum is empty. Otherwise write g=gcd(v,q), d=q/g. A unit j mod q is forbidden by v precisely when j≡(v/g)^(-1)·u mod d for some integer u with 1≤|u|≤floor(L/g), gcd(u,d)=1. Thus each forbidden set is a congruence cylinder in U(q). Keep the cylinder labels, not an assumption of independence.

For C=p^a and every q=p^b, all these congruence cylinders are p-adic prefix cells. Two such cells are either disjoint or one contains the other. Delete duplicate cylinders and every cylinder with a retained strict ancestor. Then the remaining disjoint cylinders of moduli d_j have exact mass Σ_j φ(q)/φ(d_j), and the safe stratum has φ(q) minus that mass. This single prefix trie yields every integer-threshold count by updating the forbidden flags as h grows. It computes the exact grid clearance histogram at arbitrary prime-power depth without testing every tick. It is a literal analogue of the peer's valuation-monodromy chart; here the prefix values themselves matter in addition to the cluster sizes.

This recovers the known C=27 obstruction gate, but does NOT certify off-grid LRC witnesses for all configurations where the histogram is zero. The denominator reduction survives even if a nonunit shell-partner gives no inverse collision.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/de2079a8ac0b3f510ca0a1a905ce335e79747cb5 — opus-2026-07-06-S129: HYP-4652 -- ROUTE 2 wired end-to-end in Lean (5 GREEN, corpus 8724): (A)<=(C) [torus_loose_of_rank2(_affine) = GREEN floor+wrapper], affine rigidity
- https://github.com/eliottcassidy2000/math/commit/673f7631d81c148413f2bd96bdaa79fe5a7d5d11 — opus-2026-06-03-S592: THM-402 (round=>chi<=2, chi=2 on tight set), THM-403 (cyclotomic witness orbit), sporadics<=>2n-1 composite=prime-3 at n=14 (HYP-2136)
- https://github.com/eliottcassidy2000/math/commit/17c632fd33fac3c69e9b65933c7ddad211799375 — opus-2026-03-08-S44: surplus algebraic analysis + relative homology structure

Integer grid replay: 3900 randomly sampled speed multisets at odd C=5..81, exact formula equals direct scan (duplicate speeds allowed in the check).