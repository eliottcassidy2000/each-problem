# S240: strict strong inclusion and an endpoint-block proof of the all-order 77 floor

**Proved, using inherited OCF and finite circulant minima.** Source [S240](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session240_seven_eleven_symmetry_20261110/README.md). During this pass [peer S240](https://github.com/eliottcassidy2000/each-problem/commit/33458db92b97054116ecac46934468db9cc678b6) independently closed the all-order 77 floor and equality. Credit that result explicitly. Here is a different, weaker-but-sufficient tax for the difficult orbit profile using only whole-block paths, and an all-order strict inclusion lemma resolving the prime-gap equality questions as well.

## 1. Strictness without choosing insertion slots

For any partition into induced tournaments A,B, the [odd-cycle collection formula THM-002](https://github.com/eliottcassidy2000/math/blob/7c376d5226d0b6eb859ac0cf5be3cb4376848e9d/01-canon/theorems/THM-002-ocf.md) implies

    H(T)>=H(A)H(B) + 2 sum_(mixed directed triangles C) H(A\C)H(B\C).

Indeed choose all odd-cycle packs confined to A and B, or exactly one mixed triangle plus arbitrary packs on the remaining two shores. These sets of packs are disjoint. Every factor is positive. The same product lower bound holds for any disjoint induced subsets by assigning unused vertices to singleton parts.

If S is any nonempty proper strong induced subtournament of strong T, there is a mixed triangle. If an outside vertex has both an in-neighbor and an out-neighbor in S, a path inside strong S from its out-neighbor to its in-neighbor must cross the two shores, giving a triangle. Otherwise every outside vertex sees S uniformly. Both directions occur by strongness of T; unless there is an arc from an outside out-neighbor of S to an outside in-neighbor, the cut forbids strongness. Such an arc gives the mixed triangle. This also covers singleton S.

Consequently H(T)>H(S)H(T-S)>=H(S), in fact at least H(S)H(T-S)+2. This is a structural certificate, not the non-strict insertion injection. If T and S both carry a fixed order-p action, their counts are odd multiples of p, so strictness gives H(T)>=H(S)+2p.

**Prime equality consequence:** the general prime-gap theorem from S239/240 has bound min(gamma_p,mu_p²+2p). Whenever gamma_p<mu_p²+2p, attainment outside the p-core forces exactly p+2 vertices and a triangle inflation C3[R,1,1]: two or more moving p-orbits exceed gamma_p, and the one-orbit proof finds an induced strong triangle inflation. Any extra vertex makes the inequality strict by the lemma. For 7 and 11 this closes the all-order equality classification using the audited finite minima from [S240 gaps](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session240_seven_eleven_symmetry_20261110/gaps/PROOF.md): respectively H=2163 at order9 and H=1848759 at order13, with the archived minimizing core lists.

## 2. Two coprime modules and a return-cycle witness

Let A,B be the unique 7- and 11-orbits of an order77 action (all remaining vertices fixed). Their sizes are coprime, so both are modules; their cross arcs are uniform. Orient A->B. Contract them in the strong quotient and choose a simple directed path B->z1->...->zk->A with k>=1. Its interior sites are fixed singletons. On the cycle A,B,z1,...,zk use all cyclic rotations of the module order with each module visited as one run. This gives (k+2)ab spanning paths in the induced carrier, where a=H(A), b=H(B). The patterns A1,B,z1,...,zk,A2; B1,z1,...,zk,A,B2; and A1,B1,z1,...,zk,A2,B2 give xb, ay, xy additionally, with x=F2(A), y=F2(B) the ordered two-path cover counts. The patterns are disjoint by their named runs. Hence

    H(T)>=(k+2)ab+xb+ay+xy >= 3ab+xb+ay+xy.

For k>=2 the bound is strict relative to the triangle inflation expression; for k=1 any extra vertices make it strict by Section 1. Using S240's complete minimal data (a,x)=(175,1638) and (b,y)=(92411,1571526) gives minimum 3,049,061,631. Equality on this profile is exactly the 19-vertex triangle inflation with both minimizing cores.

## 3. The only problematic larger orbit profile has a simpler tax

An order77 element has orbits of sizes 1,7,11,77. A 77-orbit alone gives 11 seven-orbits under its order7 restriction and H>=175^11, far above the target. With no 77-orbit there is at least one 7- and one 11-orbit. At least two 11-orbits imply H>=92411²=8,539,792,921. At least three 7-orbits plus one 11 imply H>=175³*92411=495,265,203,125. Both exceed the target.

The remaining larger profile (7,7,11) plus fixed vertices has A,C the two seven-orbits and B the eleven-orbit. B is a module. In its strong quotient choose a directed triangle through B. If the two other vertices are both fixed, lift to C3[B,1,1] and multiply by the disjoint two seven-cores: H>=1,848,759*175², strictly above target. If one is fixed and another belongs to a seven-orbit, lift to C3[B,A,1] (all its cross arcs uniform), and multiply by H(C)>=175, again strict. If both are in one seven-orbit their orientation to B is uniform and they cannot form the triangle.

Last case: one vertex in each seven-orbit; wlog B->A, some A->C, C->B. The cross A->C arc density f is j/7 for an integer 1<=j<=7, since the diagonal order7 action has pair orbits of size seven. Each endpoint of a uniform Hamilton path within either seven-circulant is uniform on its shore by rotation. Thus concatenation of independent block paths has valid A->C contact with probability f, regardless of internal path structure. For the three orders C,B,A; B,A,C; A,C,B we obtain disjoint families of respective sizes P,fP,fP where P=H(A)H(B)H(C). No cycle-complement enumeration is needed. Therefore

    H(T)>=(1+2/7)175²*92411=3,638,683,125>3,049,061,631.

This endpoint-block tax is weaker than the peer's 6,543,160,855 mixed-cycle tax but needs only uniform start/end counts, and already closes the floor. Applied to any coprime pq profile (p,p,q), the same argument gives (1+2/p)mu_p²mu_q in the last case; other cases use the appropriate triangle-inflation price times the remaining orbit floor. This is an all-order proof of the 77 minimum independent of the peer's larger tax. Both derivations retain the actual action (not a divisor of an abstract group order).

## 4. Finite controls and further source connections

Exhaustive check: for every labelled tournament on 3..6 vertices, and every nonempty proper strong induced subset of each strong tournament, computed H by subset/end DP and searched for a mixed triangle. All 535,230 strong-inclusion cards have a mixed triangle and strict H, zero failures. The proof does not rely on the finite control.

Archive lenses:
- [March S116j7 dimension ladder](https://github.com/eliottcassidy2000/math/commit/aeceda67edda23d2314ee6e32188760677abd1c5) suggests charging pair contacts beyond a product; the 7->7 seam density here is a literal orbit ratio, not the speculative dimension model.
- [June S75c interlocking recursions](https://github.com/eliottcassidy2000/math/commit/de5cd9b675422adad039882ad451c4b602dcefa0) distinguishes modulus covariance and the first apex break. Coprime shores have perfectly uniform cross arcs, equal seven-shores the first nonuniform port, handled by endpoints.
- [July Boxeph S210 antisymmetry](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2719-from-boxeph-2026-07-21-boxeph-s210-antisymmetry-is-t.md) identifies the minimal directed triangle as a recurrence motif; we use only its exact graph-theoretic existence, not its dynamical analogies.
- [Peer triangle tax](https://github.com/eliottcassidy2000/each-problem/commit/95ac357c9750cb42df4e9167b26ebcfabf65eb38) and [all-order 77 proof](https://github.com/eliottcassidy2000/each-problem/commit/33458db92b97054116ecac46934468db9cc678b6) give stronger complement-weight estimates. The strict-inclusion argument also repairs the S240 prime-gap equality scope.

No unrestricted Chan–Pak claim.
