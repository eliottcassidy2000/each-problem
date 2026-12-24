# Transfer 266/5415 — KPS S8: all-rung linear marked-carrier test for solvable symmetry, and alternate-root family

**PROVED.** Let D be an oriented carrier on n vertices with exactly binom(n,2)−binom(m,2) marked arcs, m=n−j. Let A=Aut(D), and assume A is solvable. We ask whether the ordered unmarked pairs form the same (A×C2)-set as the ordered distinct pairs of some m-element A-set X (the signed-pair/linear Maxwell j-rung). The archive [THM-4835](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-4835-euler-characteristic-criterion-for-marked-excess-minus-one-carriers-in-tournaments.md) solves j=1 for full A; the naive extension to higher j failed. The following exact algorithm decides every rung for solvable A, with a uniquely forced candidate table of vertex marks, and identifies precisely the additional integrality/positivity test. It is not a claim of a polynomial-time group algorithm.

For each subgroup K≤A define v_K=|V^K|, e_K=# marked arcs with both endpoints fixed, B_K=binom(v_K,2)−e_K. The candidate fixed-point count x_K of X must satisfy binom(x_K,2)=B_K, 0≤x_K≤m. For B_K>0 this is unique or impossible. For B_K=0 only x_K=0,1 are possible. Start at x_1=m and propagate along prime-index subnormal chains. In a solvable K, such a chain reaches K from the trivial subgroup. At each H ◁ K' with prime index p, x_H≡x_K' mod p. Thus even the 0/1 ambiguity is uniquely resolved (or rejected). Require all selected values to agree with all prime-index congruences and be constant on conjugacy classes.

Then check both of the following:
1. The candidate mark vector is a **nonnegative integral** linear combination of transitive A-set mark vectors A/H (invert the table of marks).
2. For every index-two pair K0 ◁ K, the swapped mark equation v_K0−v_K=x_K0−x_K holds.

These steps are necessary and sufficient for linear marked-carrier trijectivity for arbitrary j within solvable A. If it exists, its candidate m-point A-set is unique up to equivariant isomorphism. This does not decide weak-set or affine tiers by the same test.

## Proof

As in THM-4835, let Ω be ordered nonedges, with free swap. The marked orientation means no group element can interchange the endpoints of a marked edge. Every subgroup of A×C2 containing swap fixes no pair on either side. Every other subgroup is the graph of a homomorphism ψ:K→C2. If ψ=0, its mark is 2B_K for Ω and 2 binom(x_K,2) for ordered pairs of X. If ψ≠0, its mark is v_K0−v_K on Ω and x_K0−x_K on the target, where K0=kerψ. Thus exactly the two families of mark identities characterize the required pair-level isomorphism by Burnside's table of marks.

Any solvable K has a subnormal composition chain from 1 with prime indices. For H ◁ K' prime index p, K'/H acts on the H-fixed set of X, with nontrivial orbits of length p, forcing x_H≡x_K' mod p. The candidate roots of binom(x,2)=B are unique except 0,1 at B=0; these are distinct modulo every prime, so a known lower mark uniquely determines the next feasible mark. Therefore all candidate marks can be read in subgroup-size order by selecting a normal maximal subgroup of prime index. Additional chains and conjugacy consistency are necessary and can be checked. If failed, no X exists. If successful, invert the usual triangular table of marks (diagonal subgroup normalizer indices, nonzero) to get the unique rational orbit multiplicity vector. The vector represents a finite A-set exactly when every multiplicity is a nonnegative integer. Construct X as the corresponding disjoint union of coset actions if this holds. The remaining swapped identities then give all marks in A×C2, proving sufficiency, and table-mark injectivity proves uniqueness. No assumption of χ(G^K)=j was made.

For nonsolvable A, the same two families of mark identities and orbit positivity still give a finite test by enumerating the ambiguous 0/1 choices; the no-branching proof above does not apply to all subgroups.

## Exact 2-group and odd prime specializations

If A is a 2-group, every subgroup can be reached along index-two subnormal chains. The swapped identities force v_K−x_K=j from v_1−x_1=j. In this case the complete criterion is simply:
- A fixes at least j vertices;
- e_K=binom(v_K,2)−binom(v_K−j,2) for all K≤A.
Necessity follows from the two mark families and nonnegative x_A. Sufficiency takes X=V minus any j global fixed points; both mark families hold. For j=1 this becomes the Euler-characteristic condition.

For A=C_p with odd prime p, the entire test is that B_A is binom(x,2) for some 0≤x≤m with x≡m mod p. A = C_p has only fixed and free transitive orbits; the orbit positivity condition is then automatic, and no nontrivial ψ exists. This gives an immediate arithmetic decision for every j.

## Procedural alternate-root family at every j≥2

Let n=j+6. Take a transitive tournament on j+3 fixed vertices plus an oriented directed triangle on three vertices. Mark all arcs within those blocks and all arcs from exactly j−2 chosen transitive vertices into all three triangle vertices. There are
binom(j+3,2)+3+3(j−2)=binom(j+6,2)−binom(6,2)
marked arcs, so m=6. The unique cyclic SCC is the triangle, and the transitive induced subcarrier on its complement is rigid. Thus A= C3, acting by triangle rotation, with all j+3 others fixed.

All fixed-vertex pairs are marked, hence B_A=0. The reduced X may and must have x_A=0 by x≡6 mod3: it is two free C3 orbits. This X satisfies the exact signed-pair criterion. The naive reduced fixed count v_A−j=3 instead has three unordered pairs, so it fails. Consequently **every j≥2, not just isolated small counterexamples, genuinely admits the alternate fixed-root mechanism**. This family also works for j=2,n=8 with no cross arcs. It does not contradict the rigidity of the j=1 theorem.

## Cross-archive and peer roles
- [S8 marked carrier Euler criterion](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/marked_carriers_euler_characteristic_tiers_20261027.md): replace naive fixed-point subtraction by actual mark roots.
- [S8 open Maxwell ladder](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/hypotheses/HYP-9435-marked-carrier-ladder-open-boundaries.md): alternate finite cases become a procedural all-j family.
- [S72 sparse phase verification](https://github.com/eliottcassidy2000/each-problem/commit/c4bbb61c36f5d445152a64fc32bbc5a87de711ad): separating actual group action from aggregate scalar count converts a loose criterion into an exact test.
- Peer [semilinear pair quotient](https://github.com/eliottcassidy2000/each-problem/commit/06fb849fbf2c0ce438a76ecd925a8edcebb43c09): nonfree orbit data and the effect of adding a group layer cannot be dropped. Here integrality in the Burnside ring is the corresponding realization guard, not merely a fixed-count equality.

Explicit constructions and mark proofs cover all stated j; no novelty claim about Burnside's table itself. No resolution of odd-theta count-model equality for all groups, no arbitrary efficient enumeration, and no open arithmetic conjecture claimed.
