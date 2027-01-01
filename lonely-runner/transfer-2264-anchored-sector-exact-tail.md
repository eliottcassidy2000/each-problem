# Transfer 2264: exact anchored AP sector-cover tail and the surviving prime-power phase

Source [mac-mini June18 S7, THM-536](https://github.com/eliottcassidy2000/math/blob/401154815921b93818c2e886b81b1b333502f3ee/01-canon/theorems/THM-536-lrc-seven-sector-sturmian-partial-sum-reframe.md) gives the mechanical-word cover read and verifies small AP values. We derive an exact all-height tail for the anchored sector observer in a prime number of sectors, including its directional asymmetry. It differs from the rotation-invariant max-gap tail in [transfer 2260](https://github.com/eliottcassidy2000/each-problem/commit/e6688ce058d2856a0fb012a9532d3305900b2bba).

Let q≥3 be prime, M≥q(q+2), E={0,...,M}. S_q is the set of t for which each of the q fixed half-open sectors [h/q,(h+1)/q) hits some {et}. Write Failure_q(M)=1−meas(S_q). In the following every claim concerning the measure can ignore the finite set of boundary equalities.

## 1. First entry from the Farey collars

If a sector is wholly missed, the largest circular phase gap is at least 1/q. Away from null threshold equalities this is >1/q; the three-gap successor proof of transfer 2260 confines it to the disjoint Farey collars at reduced a/b with 1≤b<q. On either side the collar half-width is (1/b−1/q)/(r or r−b) for the Farey neighbor r with M−b+1≤r≤M; in particular
|δ| ≤ (1/b−1/q)/(M−2b+2), at t=a/b+δ.

For positive δ, residue class e satisfying ae≡j mod b starts at phase j/b and moves forward over its literal finite progression, from e_min to e_max. The smallest coefficient in the class is ≤b (use e=b for class0 if a nonzero point is wanted), and the largest ≥M−b+1. The step inside this progression is bδ. Our lower bound on M implies Mδ<1/b and bδ<1/(bq). Indeed the first inequality follows from M>2q(1−1/b), the second from M−2b+2>bq. Hence no cluster reaches the next original phase j/b, and every initially occupied sector remains hit by its smallest-coefficient point: the distance to the next sector boundary is at least 1/(bq) unless the point starts on that boundary, in which case positive motion goes into the designated half-open sector. Also the nonzero phase e=b remains in sector0. Because the mesh bδ is <1/q, once the largest-coefficient point of a preceding class has crossed the lower endpoint h/q of an initially missing sector, that sector has a phase point and keeps one throughout the collar. No earlier class can reach that sector: its starting phase is at least 1/b farther back than the immediately preceding class.

Thus each initially missing sector has a single exact fill threshold `distance from preceding center / e_max`. Between j/b and (j+1)/b, the last potentially missing sector has index floor(q(j+1)/b)−1. Its entrance distance from j/b is
1/b−[1+{q(j+1)/b}]/q,
if positive; other missing sectors in the same gap have smaller entrance distances by multiples of 1/q. Since q is prime and b<q, the largest such distance is uniquely D_+=(q−b)/(qb), before sector q−1 in the gap from (b−1)/b to 1. The next distinct geometric distance is smaller by at least 1/(bq). This ordering remains strict after division by the varying e_max: M−b+1≤e_max≤M, and D_max/M > (D_max−1/(bq))/(M−b+1) from M>q(b−1). Therefore the last fill is controlled exactly by class b−1.

## 2. The opposite direction sees the anchor

Reflecting t↦−t sends each nonzero, nonboundary phase in sector h to q−1−h. The anchor 0 stays 0 instead of q−1. Cover on the negative side of a/b is thus equivalent, in the positive chart at −a/b, to nonzero points hitting every sector except q−1. The needed sector0 there is already hit by the nonzero point e=b throughout the collar. The positive-side controlling sector q−1 is now deleted from the requirement.

For b>1, let c be the unique integer 1≤c<b with qc≡1 mod b. The next largest entrance distance is D_-=(q−b−1)/(qb), in the gap from (c−1)/b to c/b. If D_-=0 all the remaining sectors are already occupied. To see that this is the next maximum, the least positive fractional part among qj/b with 1≤j<b is 1/b, at c. Within the formerly limiting gap, moving one sector earlier loses 1/q, strictly more than the loss 1/(bq) for choosing this new gap. The same e_max comparison applies. For b=1 both directions are immediate: the positive side last fills sector q−1, at distance (q−1)/q, while the negative side needs only sector q−2, distance (q−2)/q.

The fill thresholds occur within the corresponding Farey collar. One can equivalently take the first crossing on the whole cell: if the positive fill threshold were beyond the max-gap collar, then just after the collar a missing sector would still remain, contradicting the gap bound (all class-order and small-mesh properties hold on an open neighborhood of the collar, by the strict inequalities above). Thus the lengths computed are the actual parts of the collar with failure, not estimates.

## 3. All-height exact formula for fixed q

For b>1, reduced a/b, define
E_+(M;a,b)=max{e≤M: ae≡b−1 mod b},
E_−(M;a,b)=max{e≤M: −ae≡c−1 mod b} with qc≡1 mod b.
Then
**Failure_q(M) = (2q−3)/(q M) + Σ_(2≤b<q) Σ_(a mod b unit) [ (q−b)/(qb E_+) + (q−b−1)/(qb E_−) ].**
The first term combines both sides of center0. If b=q−1 the second-direction coefficient is zero. This eliminates all unbounded mechanical-walk enumeration for the consecutive orbit once M≥q(q+2). It does not describe arbitrary offset omissions.

For q=7 exact failures at M=63,64,65,100 are respectively
5717909/98403858, 313323/5466881, 195915649/3469152960, 203440701/5562911200.
Independent exact rational sector-breakpoint replay agrees on all four values, plus five checks at primes 3,5,11, using all boundaries h/(qe) and midpoint sector masks. In particular the asymptotic is
M·Failure_7(M) → 127/35.
For general fixed prime q the leading coefficient is Σ_(1≤b<q) φ(b)(2q−2b−1)/(qb). The rotation-invariant gap event coefficient is 2Σ φ(b)(1/b−1/q), larger by Σ φ(b)/(qb), which at q=7 is 19/35. The gap event and anchored cover failure therefore differ already in the leading order.

## 4. Prime-power phase actually survives the next correction

Expand each positive denominator E_±=M−r_± with 0≤r_±<b in a geometric series. Every coefficient is periodic in M modulo lcm(1,...,q−1). Write Failure_7(M) = (127/35)/M+B(M)/M²+O(M^−3). Direct residue evaluation gives the following B values multiplied by 420 in order M mod60:

1110, 1014, 978, 822, 1026, 1110, 954, 858, 1062, 906, 1050, 954, 1038, 942, 906, 930, 1134, 1038, 882, 786, 1170, 1014, 978, 882, 966, 1050, 1014, 858, 1062, 966, 990, 894, 1098, 942, 906, 990, 1074, 978, 942, 786, 1170, 1074, 918, 822, 1026, 1050, 1014, 918, 1002, 906, 1050, 894, 1098, 1002, 846, 930, 1134, 978, 942, 846

The exact minimum period is **60**, not 30: B(0)=1110/420 differs from B(30)=990/420, B(20)=1170/420, and B(12)=1038/420; every proper divisor of 60 divides one of 30,20,12. The sequence is 60-periodic by construction, so these three disagreements suffice. In contrast the earlier rotation-invariant gap coefficient has minimum squarefree period30 at θ=1/7. The anchor has retained a 2²-level phase even though the gap functional loses it. This is a literal distinction between two actual observables, not a conjectured numerical resonance.

Archive lenses: [pure AP Farey phase](https://github.com/eliottcassidy2000/each-problem/commit/e6688ce058d2856a0fb012a9532d3305900b2bba), [finite CRT ruler fibers](https://github.com/eliottcassidy2000/each-problem/commit/beca6b98dec367562a13951b90111cd6b17c87ac), [residue-span cover](https://github.com/eliottcassidy2000/each-problem/commit/c8f3aa81f074652498402df070fd4fed706f603f). This proves the large-AP anchored sector law, not global AP extremality, a uniform finite-cardinality sector bound for arbitrary shapes, or LRC.
