# Transfer 2273: arithmetic distribution and exact record law of the AP-defect spectral ladder; a unit-spine obstruction without a cut vertex

Source [codex June19 S16, HYP-2621/T869 and HYP-2620/T868](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L54324-L54333), actual [spectrum script](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc_spectrum_gap_mediants_codex_s16.py) and [unit-ear script](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/unit_distance_spine_ear_recursion_codex_s16.py) read. The June spectral note was later superseded by [Session114's complete resonant-core theorem](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/05-knowledge/results/session114_continuation_symmetry_20261030/lrc/GENERAL_CORE.md). We independently derive that known formula, then obtain a distribution law and exact running record for this specific structured gap family (not unrestricted spectral infima). Separately we give literal 2-connected unit graphs with no unit Hamiltonian path.

## 1. The exact all-multiplier ladder, with priority

Let L=k−1≥3, C_L={1,...,L−1,L+1}, and p be the least integer≥2 coprime to L (necessarily the least prime not dividing L, and p≤L−1). For any positive integer r,
M(C_L∪{rL}) = max{1/(L+2), r/(rL+p)}.                 (1)

This is the known October result just cited; its independent derivation below makes transparent why the early [THM-539](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/01-canon/theorems/THM-539-lrc-maxmin-second-point-spectrum-and-primorial-dip.md) “saturation at level4” was not correct. In particular r=5 at L=210 is indeed tight, but r=6 yields the above-floor value6/1271, not5/1059. These higher values and the arbitrarily small normalized excess consequence were already explicitly recorded in October; no novelty claim for (1) or that consequence.

### Direct Farey proof
For adjacent fractions a/b<c/d of order L−1 the clearance from speeds1..L−1 in the closed gap is exactly min(bt−a,c−dt). Indeed for any j≤L−1 and integer m, express (m,j) as integer combination of the two neighbor columns (a,b),(c,d), determinant1. The coefficients cannot both be positive (then j≥b+d≥L), nor both negative. Thus |jt−m|≥min(bt−a,c−dt), and the two endpoint speeds attain the lower envelope. The tent center is t0=(a+c)/(b+d), peak1/(b+d).

Test a level θ>1/(L+2). Only denominator sums L and L+1 can survive. Reflect t if necessary so δ=t−t0≥0. When b+d=L+1, the speed L+1 gives distance ≤(L+1)δ≤1−(L+1)θ<θ; hence impossible. When b+d=L, the right-side AP tent imposes δ≤(1/L−θ)/d. If d≥2 then gcd(d,L)=1 so d≥p. If d=1, t0=(L−1)/L, and the signed phase of speed L+1 relative to its nearby integer lies in [−1/L,1−(L+1)θ]. After crossing the integer its distance is <θ; before crossing it can be safe only for δ≤(1/L−θ)/(L+1). Thus in ALL cases δ≤(1/L−θ)/p. The outsider distance is ≤rLδ, yielding (rL+p)θ≤r.

For r>p/2 the candidate θ=r/(rL+p) is strictly above floor. Choose the Farey neighbors with b=L−p,d=p and right numerator c the inverse of b modulo p (1≤c<p). Their mediant is j/L=(cL−1)/(pL). Take δ=1/[L(rL+p)]. The two AP constraints are safe (right endpoint binds), and the outsider phase rLδ equals θ. The speed L+1 is congruent to c/p+(p−r)/[p(rL+p)], whose distance from both integer endpoints is ≥θ: use 1≤c≤p−1 and L≥p+1. Explicitly the lower numerator at c=1 is r(L−1)+2p≥rp, the upper clearance numerator at c=p−1 is r(L+1)≥rp. Thus attainment is exact. For r≤p/2, at t=1/(L+2) every core speed is safe, and rL≡−2r mod L+2 is nonzero since 2r≤p≤L−1. The earlier upper bound excludes any strict excess. This proves (1).

At a strict maximum equality in the upper bound forces the short owner d=p and δ as above, so exactly two reflected maximizers. Exact independent candidate enumeration of all180 cases L3..20,r1..10 confirms (1).

## 2. New structured distribution and primorial record law

Define G(k) as the smallest strictly positive excess over 1/(k+1) AMONG the family (1) and the doubled apex D_k={1,...,k−1,2k}. This restricts the family explicitly; it is an upper bound for the unrestricted positive-side infimum g(k), not a general lower bound.

For completeness, M(D_k)=2/(2k+1): above that level the only possible Farey tents for its AP(k−1) core have denominator sum k; at their center the outsider 2k is integral and its clearance is bounded by 2k times the displacement, itself ≤1/k−θ. This gives the upper bound. Taking t=2/(2k+1) (a slope-one side of the center1/k) attains it.

By (1), r/(rL+p) increases strictly in r. The least strict ladder multiplier is therefore r0=floor(p/2)+1. If p=2, its gap is 1/[k(k+1)], larger than the doubled-apex gap; for p=3 both agree. For every odd p≥5 put r=(p+1)/2, so the ladder beats doubled apex, giving the exact restricted rule

G(k)=1/[(k+1)(R(k)(k+1)−1)],
R(k)=2 if p=2,3; (p+1)/2 otherwise.                (2)

Let P_<p be the product of primes smaller than p, and P_≤p=p P_<p. The event least absent prime of k−1 equals p is exactly P_<p | k−1 but p∤k−1. Its natural density is 1/P_<p−1/P_≤p=(p−1)/P_≤p. These probabilities sum to 1 by telescoping; mass beyond any fixed p is 1/P_≤p. Since k²G(k) tends to 1/R on each class, the normalized structured gap, with k uniform up to X and X→∞, has the exact discrete limiting law

| atom | probability |
|---:|---:|
| 1/2 | 5/6 |
| 2/(p+1), p prime≥5 | (p−1)/P_≤p |

Weak convergence follows first on finitely many prime classes and then from the explicit vanishing tail. In particular very deep structured dips are rare; the density of classes with limiting normalized constant ≤2/(p+1) is exactly 1/P_<p.

### Exact running record through a height cutoff

Among 4≤k≤X with X≥7, the minimum of k²G(k) is attained uniquely at k=1+P_<p, where p is the greatest prime with P_<p≤X−1. Proof: for a fixed R=r, k²/[(k+1)(r(k+1)−1)] is strictly increasing in k, since its reciprocal is r+(2r−1)/k+(r−1)/k². For p≥5 the first k in its class is 1+P_<p≥2r+1. The normalized value there is >1/(r+1) because k²>r(2k+1), but the next prime has r'≥r+1 and its value is <1/r'≤1/(r+1). Thus each primorial gate creates a strict new record. The p=2,3 baseline has minimum16/45 at k=4, larger than 49/184 at k=7, the first p5 primorial record. This proves the running record statement.

By the prime number theorem, log P_<p ∼ p, and consecutive primorial logarithms differ by just log p. Therefore the *exact structured record* across k≤X is ∼2/log X. In particular the unrestricted positive-side infimum has no universal positive Ω(k^−2) lower bound; the already known explicit primorial witnesses yield this rate along a subsequence. Independent audit confirmed the full structured law, exact record comparison, and asymptotic. No assumption that the unrestricted infimum is positive or attained is needed. No assertion about hypothetical below-floor values is made.

Concrete above-floor primorial rungs (direct BigInt evaluation at the actual binding time):
| L | next prime p | multiplier | exact M | one maximizing t |
|---:|---:|---:|---:|---:|
| 6 | 5 | 3 | 3/23 | 4/23 |
| 30 | 7 | 4 | 4/127 | 72/127 |
| 210 | 11 | 6 | 6/1271 | 115/1271 |
| 2310 | 13 | 7 | 7/16183 | 3734/16183 |
| 30030 | 17 | 9 | 9/270287 | 238488/270287 |
| 510510 | 19 | 10 | 10/5105119 | 4836428/5105119 |

These rungs and their values are inherited from the October source; the direct replay tested every speed at each listed time, and (1) supplies the matching global upper bound.

## 3. A geometric two-connected unit-spine failure and the exact ear register

The companion S16 script defines an endpoint-compatible ear v iff G−v has a spanning path with some endpoint adjacent to v. This criterion is EXACTLY equivalent to v being a possible endpoint of a Hamiltonian path of G: remove v from such a path, or append v to the smaller path. Thus existence of even one compatible ear is equivalent to traceability itself. It is not an independent certificate beyond reconstructing the smaller path. More precisely the reported mask Adj(v)∩Ends(G−v) consists of all possible PENULTIMATE vertices of full Hamiltonian paths ending at v, not all other endpoints. The penultimate relation is not symmetric (three-site path 0–1–2 already refutes symmetry); to read the true symmetric pair of endpoints use the rooted DP on G−v and require a spanning path from some neighbor of v to the specified other marked endpoint.

There is an infinite family of actual planar induced unit-distance graphs which are 2-connected and nevertheless have NO Hamiltonian path. For each even m≥4 take the m×m integer grid of points, omitting (1,1) and (m−2,m−2). Integer unit distances are exactly horizontal/vertical grid edges. Both removed vertices have even coordinate sum, so the two bipartition sizes are m²/2−2 and m²/2. A Hamiltonian path alternates colors and cannot have imbalance two. The order is n=m²−2 and number of edges exactly 2m(m−1)−8.

To prove 2-connectivity, the perimeter cycle is intact. Every surviving interior point has a horizontal and a vertical straight corridor to the perimeter avoiding the two omitted sites (each row and column contains at most one hole). The two corridors are internally disjoint with distinct perimeter endpoints. Any single additional deletion leaves at least one corridor for each remaining interior point, and the remaining perimeter is connected. Thus every one-vertex deletion is connected: no branching cut vertex, despite the intrinsic unit-spine failure. Conversely the nonunit complement has minimum degree ≥n−5≥n/2 for n≥14 and hence a Hamiltonian cycle by Dirac's theorem. Independent audit verifies the geometry, imbalance, edge count and named penultimate relation.

This counterexample is to universal traceability of connected or 2-connected unit-distance graphs, not to a claim restricted to maximally dense unit-distance realizations in the archive's triangular/Moser carrier. It distinguishes separator connectivity from a multi-site bipartition obstruction.

Archive lenses: [complete core and primorial gate (priority)](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/05-knowledge/results/session114_continuation_symmetry_20261030/lrc/GENERAL_CORE.md), [marked round-tour gap polytope](https://github.com/eliottcassidy2000/each-problem/commit/36a7292d7683745218025bc46540084abd19fe9d), [one-large exact height law](https://github.com/eliottcassidy2000/each-problem/commit/82ddf19bbb780e46dc80acc5ac1e7210a3dcadd9). Neither structured record nor grid obstruction settles unrestricted Lonely Runner or the unit-distance extremal edge problem.
