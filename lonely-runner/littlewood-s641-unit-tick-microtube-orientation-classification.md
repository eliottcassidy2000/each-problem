# S641: Exact unit-tick microtube peak and a hostile orientation classification

Source [S641 LRC14/UD21 difficulty bridge](https://github.com/eliottcassidy2000/math/commit/8c511fdf69bfad3c2d222582dfd209d78ef18687), [actual packet script](https://github.com/eliottcassidy2000/math/blob/8c511fdf69bfad3c2d222582dfd209d78ef18687/04-computation/lrc14_ud21_difficulty_bridge_s641.py). It retains gcd 1,3,9 shells at C=27 but leaves carry/owner information open. We give an exact local physical-timing result: even the complete named tick kill map misses a signed-lift obstruction. This does NOT settle n=14 Lonely Runner or any global witness theorem.

Put C=2m+1≥7, n=m+1. Let m distinct positive integer speeds have exactly one representative of each folded residue pair {±r} modulo C, 1≤r≤m. Let V be their maximum. Define the microtube to be the union of closed intervals |t−j/C|≤1/(CV), j mod C (taken on the time circle). The target is clearance min_i||v_i t||≥1/(m+1). The following statement computes its maximum within the tube, not outside.

## Exact peak at a tick

If j is nonunit, there is a zero owner: some folded class represented by C/gcd(j,C) (or any class for j=0) yields residue zero. That speed stays within 1/C of an integer throughout the microtube and cannot meet the target.

If j is a unit, there is exactly one speed v with residue ±1 at that tick, and exactly one speed with residue ±2. Choose the time wing moving the ±1 owner AWAY from the nearest integer, and write s≥0 for the displacement. Let w be the ±2 owner's speed if that owner moves TOWARD its nearest integer on this wing, and w=0 if it recedes. The clearance peak on the entire microtube about that tick is exactly

M_j = (1+v/max(V,v+w))/C.

Proof. On the chosen wing the owner has clearance 1/C+vs, rising but ≤2/C, while on the wrong wing its clearance is ≤1/C. The approaching ±2 owner if present has clearance 2/C−ws; if receding, it never falls below 2/C, even allowing a half-integer crossing (C≥7). Every other folded residue has initial clearance ≥3/C, and moves in norm by ≤1/C, so contributes no tighter bound. Thus the maximum of the lower envelope occurs at s=min(1/(CV),1/[C(v+w)]), with w=0 allowed. The formula follows. A qualifying microtube witness exists at this unit tick iff

v≥mV/(m+1) AND v≥m w.

The first inequality prices the actual height of the owner against the largest speed, the second prices the APPROACHING rival. An unmarked folded tick count cannot distinguish its approaching and receding wings.

## Complete sign classification at large common lift

Choose one oriented positive residue r in each folded class, 1≤r<C, and lift every speed by the same CK, K≥1. Let U be the chosen oriented representatives among the unit classes. At the good wing for an owner r, the uniquely opposing folded class [2r] approaches exactly when its representative is −2r mod C. Thus all unit ticks have approaching rivals iff U is invariant under multiplication by −2 modulo C.

For K≥m−1 the height inequality holds at EVERY unit owner, since
(m+1)(CK+1)−m(CK+C−1)=C(K−m+1)≥0.
But an approaching rival cannot meet the second inequality: any two speeds have ratio <2<m. Consequently at this lift height there is a microtube witness iff U is NOT invariant under −2.

This yields an exact orientation census. The action of −2 on (Z/C)^× has cyclic orbits all of size d=ord_C(−2). If −1 lies in the generated subgroup, an invariant subset cannot choose exactly one of each opposite pair. Otherwise the orbits occur in opposite pairs, and pick one orbit from each pair. There are exactly
2^{φ(C)/(2d)}
hostile choices of unit orientation in that case, and zero otherwise. Nonunit class orientations may be chosen independently; the result does not require all banks to be primitive. When C=3^k the order of −2 is 3^{k−1} (LTE on −2=1−3), giving exactly two hostile unit orientations, the two nonzero residue classes mod3. This connects the ternary shell orbit to a literal orientation obstruction, not just an integer coincidence.

## Same tick packets, opposite physical clearance

For EVERY C divisible by 3, m≥4, choose the following primitive banks:
- Friendly: v_r=CK+r, r=1,...,m.
- Hostile: for each folded unit class choose its representative ≡1 mod3; for every other class retain its usual small representative. Add CK to each.

Both have a literal speed matching by folded class, so KILL predicates (zero or ±1) and the entire named depth packet at every j/C coincide, not merely histograms. Both are primitive: both retain consecutive CK+3 and CK+4. The hostile unit set is invariant under −2, so the second inequality fails for every unit owner for all K≥1; no microtube witness. In the friendly bank receding rivals correspond exactly to unit r≤m/2. Let r_* be the largest such unit (exists since 1 is unit). For K≥1 its v/V ratio is at least (CK+1)/(CK+m)>2/3. Every approaching-rival peak ratio is at most (CK+m)/(2CK+m+1)<3/5. The friendly global microtube maximum is therefore
(1+(CK+r_*)/(CK+m))/C,
meeting the target iff CK≥m²−(m+1)r_*.

For C=27, r_*=5. The friendly and hostile banks at every K≥1 have maxima respectively
(1+(27K+5)/(27K+13))/27,
(1+(27K+25)/(54K+29))/27.
In the latter, the unique largest owner/rival ratio arises at r=25,w-residue=4: the nine unit owner/rival pairs are (1,25),(4,19),(7,13),(10,7),(13,1),(16,22),(19,16),(22,10),(25,4). The difference 21 in the last pair dominates every other positive difference ≤12, for all K≥1. Also v+w>V for every pair. Friendly qualifies iff K≥4 (strict inequality at those integer K); hostile never qualifies. Yet the two entire discrete kill ledgers agree. Nothing here obstructs qualifying witnesses OUTSIDE these microtubes.

Proof independently reviewed, including exact peak, ratio comparison, general orientation orbit classification and small C half-integer bounds. Direct orientation subset enumeration for all odd C=7..31 confirms all predicted counts, e.g. C=7,13,17,23,25,29,31 have zero hostile unit choices whereas C=9,11,15,19,21,27 have two. The all-C argument is the orbit decomposition, not the finite enumeration.

Archive lenses: [marked C27 transfer spectrum](https://github.com/eliottcassidy2000/math/commit/3bdc97ea11e5ac0d3fe225c8980911f6f33b438b) separates unit/nonunit holes; [27/125 eigenlattice gluing](https://github.com/eliottcassidy2000/math/commit/fe7cfeaeee05b0e4267a89480d0be8b14f3ab49f) distinguishes one deep carry from several prime digits; [27-address Frobenius lift carry](https://github.com/eliottcassidy2000/math/commit/39c53f3f234d9cd4a31714bfd49e7a8b249c8e3d) pins orientation-sensitive transitions rather than folding them. Compare the actual [composite conductor spectator histogram](https://github.com/eliottcassidy2000/each-problem/commit/8728feac280a42a8b379c8e1d00eefa09328b783) and [two-killer modular slope obstruction](https://github.com/eliottcassidy2000/each-problem/commit/db985bddd5c428d8080e645e1d87b6120b9634d3): one extra slope is exactly the lost variable in the tick microtube. The numerical 27/57 bridge is an analogy only, not a transfer of a global LRC proof.
