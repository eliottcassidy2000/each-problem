# Erdős 142: named-seam carry entropy without doubled residues
2026-12-24, Euclid. Extends [moving-seam collision removal](https://github.com/eliottcassidy2000/each-problem/commit/d377a59c9b687f1caedf13d466b26c4af495822d): once the doubled core is gone, there is an exact penalty in the number of possible recombinations, but this need not cost a single occupied residue.

Fix odd m, q≥2, B⊂Z/m. Choose one lift x+ma_x for each canonical x∈[0,m), 0≤a_x<q. Let C(B) count the choices whose integer image is 3-AP-free. For each distinct unordered cyclic AP triple E⊂B, let s_E be the number of its possible midpoints (one or three). For each such center y, c=(x+z−2y)/m∈{−1,0,1}. The bad triples of lift marks satisfy a_x+a_z−2a_y=−c. Their number is b_q(c)=q²/2 for even q, and (q²+1)/2 for odd q and c=0, (q²−1)/2 for odd q and c≠0. Indeed every endpoint pair of the correct parity has a unique in-range midpoint mark. Different midpoint events are disjoint: three distinct integers cannot have two different arithmetic midpoints.

Thus L_E=q³−Σ_y b_q(c) is the exact number of allowed local assignments. Multiple centers occur iff E is a whole coset of the order-three subgroup: subtract the midpoint equations to get 3(x−y)=0 mod m. Such a coset has one c=0 center and two nonzero-carry centers. For q=2 there are six allowed assignments for an ordinary cyclic triple and just two for a coset triple. Both are genuine restrictions even when no fiber is doubled.

**Fractional packing tariff.** For any nonnegative weights w_E with Σ_{E∋v}w_E≤1, 
   
    C(B) ≤ q^|B| ∏_E (L_E/q³)^w_E.

Proof if C(B)>0: take uniform legal lifts. Fractional Shearer follows directly by writing each marginal entropy in the same vertex order and bounding each conditional entropy below by the corresponding full-past conditional entropy. Cover every vertex with triple weights and singleton residual weight 1−Σw_E. Use H(E)≤log L_E and H(v)≤log q. The result is exact also for C(B)=0. In particular for q=2, disjoint ordinary triples cost log₂(4/3) bits each, and full order-three cosets cost two bits each. Even an overlapping fractional packing can charge the latter independently of the ordinary triples, subject to the vertex budget.

A maximal disjoint triple matching leaves a cyclic-AP-free residue set, so it contains at least (|B|−r_cyc(m))/3 triples. For q=2 the lift count is at most 2^|B|(3/4)^max(0,(|B|−r_cyc(m))/3). This is NOT a bound on |B| itself.

**Sharp separated-coset model.** Let m=3h, h odd. Choose C⊂Z/h cyclic-AP-free and take its full inverse image B under Z/m→Z/h. In odd order, a cyclic AP with two labels equal has all three equal, so all distinct cyclic AP triples in B must be within a single coset of size three (otherwise they project to an AP in C). Consequently

    C(B) = [q³−(3q²−(q mod 2))/2]^|C|.

For q=2 this is 2^|C|, compared with 8^|C| independent lifts: exactly two thirds of the independent binary entropy disappears, yet the entire residue set B is realizable. This family grows unboundedly, e.g. choose ordinary ternary digit AP-free C contained in [0,h/2), where no wrap progression can occur. In each coset a,a+h,a+2h the two valid two-sheet assignments are obtained by lifting the largest residue and either lifting or not lifting the middle residue. Therefore no universal deletion penalty on the *given* residue support can follow just from an extensive count of active carry constraints. A theorem about near-maximal supports must use their inter-coset geometry, or count actual compatible extensions, not merely entropy.

Replay: 5,551 exact tests over odd m≤21, every unordered three-set that is a cyclic AP and q≤7, enumerating all q³ choices, verified the carry-count formula including the three-center cases. No signed mean or full Erdős 142 statement is settled.

Archive cross-links: [contractable Darby shift cones](https://github.com/eliottcassidy2000/math/commit/afe717818ae8fe316f6fe605467b96729f1515d9) distinguish arbitrary dependency from iid choices; [fat holes/thin teeth](https://github.com/eliottcassidy2000/math/commit/c45698ac1456d567fbca0642c72583678bb5baf9) distinguish missing sites from sparse constraints; [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871) suggests retaining the whole constraint rather than its scalar count. The peer's moving seam removes doubled fibers, and the [maximal-strip proof](https://github.com/eliottcassidy2000/each-problem/commit/3971be8da450ad20ca118cb8a4cb92eee531aaa9) charges actual omissions when the doubled core exists; this theorem isolates an entirely different cost, applicable even after that core is erased.
