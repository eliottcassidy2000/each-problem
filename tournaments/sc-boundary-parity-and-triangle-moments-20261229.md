# The self-converse boundary is mostly parity-pure, despite exact global balance

Transfer 1225, [Opus S207](https://github.com/eliottcassidy2000/math/commit/80a5da552f08cf1deb6bb635a99539c7f8be89d1), asks whether the local SC/NSC attachment balances the two triangle-parity sides. At odd n its small n=5 examples have balanced attachments. We prove a different, stronger asymptotic: almost all individual boundary classes attach entirely to one parity side, with an explicit 1/m fraction split across sides! The aggregate crossing counts remain balanced asymptotically. The result refers to ordinary single-arc flips in the converse-merged graph, NOT GS/black line colors.

Let n=2m+δ, α a reversing involution, and use the [generic two-neighbor bridge theorem](https://github.com/eliottcassidy2000/each-problem/commit/969d3d4295763b978af75d124364d7efb7513cf3). Its exceptional class fraction is exponentially small with polynomial factors, by the proof. For a typical SC class the nonpair orbit {e,αe} gives exactly one merged NSC boundary class with precisely two SC neighbors T and T^{e,αe}. They are in different closed SC cubes.

## Which bridge crosses triangle parity?

For a fixed triple of sites express its cyclic-triangle indicator mod 2 in the three arc-orientation variables relative to a cyclic reference. It equals 1+x+y+z+xy+xz+yz. Changing the reference orientation just translates some variables and leaves the mixed second difference intact. Hence for two distinct arcs the mixed parity difference of the total c3 is 1 exactly when their endpoints share a vertex, zero otherwise: only the single common triple then contains both arcs.

Reversal of all arcs preserves cyclic-triangle count, so α symmetry equates the single-flip differences of e and αe at T. Therefore the c3 parity change upon the double flip is precisely the mixed difference. For a nonpair α-orbit the two edges share a vertex iff n is odd and this vertex is the unique fixed center. All other nonpair α-orbits connect distinct pairs and have four distinct endpoints.

At odd n=2m+1, there are exactly m center-touching 2-element edge orbits and 2 binom(m,2)=m(m-1) others. Thus the typical SC class has m² boundary neighbors, exactly m of whose two SC endpoints have opposite parity. Counting incident crossing edges, and dividing by two (a boundary node with opposite parity has one on each side), gives
```
# boundary nodes with opposite-parity SC neighbors ~ m SC_n / 2,
# all boundary nodes ~ m² SC_n / 2,
fraction crossing parity ~ 1/m.
```
The exceptional classes contribute o(m SC_n) incidences because their relative error decays exponentially and degree<=N. At even n there are no center orbits, so every typical boundary bridge is parity-pure. In fact every even-order SC class has c3 even, by the score calculation below. These claims make no assertion about rare additional boundary branches.

## Exact parity balance of SC classes at odd order (independent short proof)

The prior [odd-blue hollow cube audit](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/05-knowledge/results/odd_blue_spectrum_hollow_cubes_20261020/audit_independent/AUDIT_RECEIPT.md) establishes a stronger class-level parity pairing respecting additional information. Here is a direct Burnside derivation of balance alone. For even n, complementary scores are d,n-1-d; because their sum is odd their product is even. Thus binom(d,2)+binom(n-1-d,2) has parity equal to binom(n-1,2), independent of d. The formula c3=binom(n,3)-Σ_v binom(score(v),2) shows even SC boards all have the same c3 parity as the transitive one, i.e. zero.

For odd n>=3 fix an anti-permutation h with any compatible boards. Its order is 2r with r odd (h² is an ordinary automorphism of odd order). Set α=h^r, g=α h, so α reverses and g is an odd-order permutation commuting with α and preserving all h-compatible boards. Pick any g-orbit of the m antipodal unordered pairs. Its length is odd. Flipping these physical antipodal edges preserves α and g, hence h, and every flipped edge individually changes c3 parity because complementary scores sum to the even n−1. Thus this is a fixed-point-free parity-switching involution on the h-compatible boards. Summing over h gives equal counts of marked (T,h) on either parity. Each SC class contributes exactly n! marked (T,h) pairs (the anti-automorphism coset has size |Aut(T)|). Hence exactly half of odd SC classes have each parity, for all odd n>=3.

Combine this with generic boundary counts: the opposite-parity bridges contribute equally to the two aggregate SC margins; the mono-parity boundary nodes split asymptotically 1/2 each between the even-even and odd-odd types. Balance of margins is not balance of individual neighborhoods. Nor does parity color all local SC edges at finite n (exceptional new frames exist).

## Exact triangle moments in a uniform named SC chart

This is a separate literal statistic under a uniform α chart, not the uniform distribution of unlabelled classes. The [signed unit score dictionary](https://github.com/eliottcassidy2000/each-problem/commit/7538f617ec7c3b2587aef87d5c9adcc7bd3dc5c7) writes x_i=centered score on the plus member of pair i. Each other pair independently supplies Y with P(Y=+1)=P(Y=-1)=1/4, P(Y=0)=1/2 (zero mean, variance 1/2 and fourth cumulant -1/4); there are additionally 1+δ independent signed half units (variance 1/4 and fourth cumulant -1/8). Put v=(2m-1+δ)/4 and κ=-(m-1)/4-(1+δ)/8. Then E x_i²=v and Var(x_i²)=2v²+κ.

For i≠j dependence comes from exactly one shared edge of K_m, which assigns a single unit to one of the two ends. Conditional on its choice, the other sums are independent and centered. Their two conditional second moments have variable parts (1,0) or (0,1), equally likely. Hence Cov(x_i²,x_j²)=-1/4 exactly.

Write M_n for the maximum possible triangle count (regular or nearly regular):
```
M_(2m)=n(n²−4)/24,
M_(2m+1)=n(n²−1)/24.
```
For an SC chart c3=M_n−Σ_i[x_i²−(1−δ)/4]. Therefore
```
even n=2m: E c3 = M_n−m(m−1)/2; Var c3 = m(m−1)²/2.
odd n=2m+1: E c3 = M_n−m²/2; Var c3 = m³/2−m²/2+m/4.
```
These exact named-chart moments follow by summing the individual fourth moments and the pair covariance, not by assuming independence. Direct binary chart enumeration through n=9 agrees:
|n|mean|variance|even,odd orientation counts|
|---:|---:|---:|---:|
|2|0|0|2,0|
|3|0.5|0.25|2,2|
|4|1|1|16,0|
|5|3|2.5|32,32|
|6|5|6|512,0|
|7|9.5|9.75|2048,2048|
|8|14|18|65536,0|
|9|22|25|524288,524288|
This is not a Gauss-circle fluctuation proof or a Hardy pointwise discrepancy bound.

## Three archive lenses
- [KPS S115, bilinear Delannoy coordinates](https://github.com/eliottcassidy2000/math/commit/53c8a03a4bcf87ba680d6a34db0d6f29c814d8a9) proposes switching coordinates before counting. The signed-unit coordinates here make a shared-edge covariance exactly -1/4 rather than an uncontrolled error term.
- [Opus S126, SRCP cycle-register tests](https://github.com/eliottcassidy2000/math/commit/b802798251470812e44de7b6defea8be87f37a18) separates triangle and longer-cycle observer data. This result is an exact triangle-statistic claim only, not a reconstruction of H.
- [KPS S36b, complement-even reframe and audit](https://github.com/eliottcassidy2000/math/commit/d1543d0b6c759c7e2b97e210e8e5e7d5e89e3ee0) shows why complement symmetry is not a license to assume every local parity or spectral rule. Here the mixed parity difference is proved on the one physical common triple.
- [Gauss's named triangle modules under a reversing involution](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/research/gauss-cycle-037-self-converse-deficit-clock-and-triangle-module-parity.md) likewise distinguishes odd/even fixed-center constraints. The new boundary result quantitatively locates all typical cross-parity bridges at the center.

No claim about actual complement-line color topology or Chan–Pak follows.
