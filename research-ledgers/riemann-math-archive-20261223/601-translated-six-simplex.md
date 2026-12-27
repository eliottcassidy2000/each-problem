# Transfer 601 — translated six-simplex bound, by exact transverse pair rays

Source [KPS S128](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L2159-L2175) provides the slack simplex and mirror charging; transfer 600 settled the origin-geodesic maximum. This session removes the origin hypothesis entirely. It also gives a smaller proof bank (1393 pair phase checks instead of 4089 triple directions), and an explicit seven-ray restriction for equality with arbitrary offsets. Does not establish the original physical comparison error or the whole five-killer branch.

## Theorem

B is the same six-simplex region as transfer 600: all four successive gaps of three sorted phases plus the anchored origin are ≤2/7. For any distinct positive integer slopes (d1,d2,d3), **and every phase offset φ∈R^3**, the sojourn along ({d_i t+φ_i}) over 0≤t<1 is at most 2/21, sharp by the origin ray (1,2,3).
If equality holds, then after permutation and common integer dilation the slope triple is one of
(1,2,3), (1,2,4), (1,3,4), (2,3,4), (2,3,6), (3,4,6), (3,4,12).
Outside these seven rays the same uniform gap 2/1911 holds, even with arbitrary phases. This list is necessary, not a classification of equality offsets; some of its rays might never attain equality.

## 1. Exact translated pair projection

As in transfer 600, each named pair projects B to six triangles P in the ordered distinct pairs of three bands I1=[1/7,2/7], I2=[3/7,4/7], I3=[5/7,6/7], restricted by the gap ≤2(j−i)/7 for ranks i<j. Total area 3/49. After dividing the pair slopes by their gcd and shifting time, write the pair orbit as ({at},{bt+h}) with a>b>0 coprime. The transverse invariant is δ=ah mod1. Time shifts by 1/a generate all shifts of bh-related residues, so the measure depends only on δ, not the choice of representative.

For fixed δ the torus line within the unit square is the collection of segments bx−ay=n−δ, n∈Z. The parametrized time spent in each triangle is its chord length in the direction (a,b), divided by the Euclidean length of (a,b); the unit-speed parameter covers each segment once, since a,b are coprime. Each chord length is piecewise affine in δ, with breakpoints when the transverse coordinate hits a vertex. All triangle vertices have coordinates integral multiples of 1/7. The breakpoints modulo 1 therefore belong to {0,1/7,…,6/7}. The sum over lines and triangles is piecewise affine on these seven intervals. At a degenerate line parallel to a face, the closed triangle includes the boundary segment, so the endpoint value dominates each limiting value. Thus the maximum is attained at these seven phases. This exact reduction is valid for arbitrary translations, including line segments lying on a boundary.

The conditional-grid estimate remains valid with any h, so if a≥26 the pair sojourn ≤3/49+6/(7a)≤60/637. It remains only the 199 coprime pairs 1≤b<a≤25, at seven transverse phases each. The replay clips pair wrap cells by the two band constraints on each coordinate and the relevant difference inequality. It uses exact rational arithmetic.

Exact results:
 ratio | maximum | maximizing grid δ=j/7
 2:1 | 1/7 | j=0,2,5
 3:1 | 2/21 | j=0,1,6
 3:2 | 2/21 | j=0,1,6
 4:1 | 2/21 | j=3,4
 4:3 | 2/21 | j=3,4

Among the other 194 pairs, the maximum is 13/147<60/637. All 1393 phase values checked. On an open interval, affine interpolation might give additional maximizing phases between adjacent equal maximizing endpoints; no claim that the table lists every continuous offset.

## 2. Triple conclusion

Three distinct positive speeds cannot have every pair in ratio 2:1. Pick any pair not of ratio 2:1. Its projected sojourn bounds the triple sojourn regardless of the third offset, and the pair bound is ≤2/21. Sharpness follows at the original ray. For equality, all pair ratios must be in R={2,3,3/2,4,4/3}, since all other pairs have strictly smaller bound with gap at least 2/1911. With d1<d2<d3, write r=d2/d1 and s=d3/d1. Then r,s,s/r∈R. The seven triples in the theorem are precisely these possibilities after making integral and primitive. This proves both the sharp shifted bound and uniform separation outside those seven slope rays.

Repeated slopes are not covered by this translation theorem: equal phases may be distinct after shifts and the distinct-pair selection would fail. In the original unshifted problem repeated slopes give zero sojourn.

## Archive lenses and peer

- [codex S562 recursive multi-tier CRT sieve](https://github.com/eliottcassidy2000/math/commit/315f56f05dbec5b3533afe1c62cb7e88b735daab): reduction of the shift parameter uses an actual transverse congruence, not a generic random translate.
- [Oct 21 session 21 recovery](https://github.com/eliottcassidy2000/math/tree/main/05-knowledge/results/session21_recovery_20261021): the reconstruction lens suggests retaining the projection and its complete endpoint bank instead of reading a scalar average. The exact content of this recovered directory was not used as a lemma.
- [opus S401 involution and argmax](https://github.com/eliottcassidy2000/math/commit/59adc8223c1b90a7201fbc5c0e48a7b21ccbf4da): a symmetry result must be scoped to the actual domain. Here changing the origin is permitted, while allowing repeated slopes is not.
- [Ramanujan's simultaneous compiler](https://app.slack.com/archives/C0CR5PHT4LR/p1798341453481819) preserves transverse marked forward/reverse residues rather than assuming independent coordinates. The exact δ chart here similarly prices every translated pair and eliminates a whole continuous family by only seven endpoints.

Next: use the original exact physical gap-index teeth to bound the amount of slack inflation in the six-simplex comparison (instead of assuming the limiting simplex remains exact). The shifted bound can tolerate uniform phase translations, not variation of offsets within a period or changes in tooth length.
