# Simultaneous subgroup-fixed switching classes: the cohomology correction and an exact count

Transfer 882, index 618: [Opus March 17 S91a](https://github.com/eliottcassidy2000/math/commit/8ad6baadbd0a41df323109beff34d808390e0d80), [original adelic geometry source](https://github.com/eliottcassidy2000/math/blob/8ad6baadbd0a41df323109beff34d808390e0d80/04-computation/adelic_geometry_s91b.py). The source identifies H^0(S_n,F2^edges) with A000568 and posits a local cohomological duality. That is not correct: the labeled tournament cube is an affine torsor, and H^0 is a vector-space fixed part, not the orbit set. This packet makes an actual cohomology-to-enumeration statement. The preceding [rank Burnside theorem](https://github.com/eliottcassidy2000/each-problem/commit/d9b8e025ee3d3e8676b429b7191ae2179858b813) treated honest automorphisms; here switching allows projective signed lifts.

## 1. Correct classification and exact new count

Let G≤Sym(X) be a finite faithful permutation group, |X|=n≥2. Write v(G)=number of vertex orbits, e(G)=number of unordered-pair orbits, and h(G)=dim_F2 Hom(G,F2). Let FixSw(G) count **named** tournament switching classes fixed by every g∈G. Switching means reversing all arcs across a cut; there are 2^(n−1) distinct cuts.

**Theorem.** If the Sylow 2-subgroup of G is cyclic or dihedral (including the trivial group and V4), and acts freely on X, then
FixSw(G) = 2^[e(G)−v(G)+1−h(G)].
Otherwise FixSw(G)=0. The existence/zero criterion is the classical [Babai–Cameron, Theorem 5.1, 2000](https://www.combinatorics.org/ojs/index.php/eljc/article/view/v7i1r38), not claimed new. Their Proposition 2.1 and Theorem 4.1 also supply the unique central double cover associated to such a group. The contribution here is the simultaneous fixed-set count, an extension of the one-permutation count in their Section 7 to arbitrary prescribed groups.

Proof: write tournament orientation as a skew sign matrix A. An element fixing its switching class has two signed permutation matrix lifts that preserve A by conjugation; they differ by −I. Their union over G is an extension E of G by {±I}. By Babai–Cameron Proposition 2.1 its nontrivial central kernel element z is its unique involution. By their Theorem 4.1 and its cohomology proof the extension class is unique: on the Sylow 2-subgroup the cyclic or quaternion lift is the unique class with this property, and restriction in mod-two H² is injective by odd-index transfer. For odd G the extension is split.

Each vertex stabilizer G_x has odd order, so its inverse image in E is a direct product of its unique odd-order complement with the central kernel. Each lift action on the double cover of X is therefore isomorphic over X as an E-set: above each G-orbit it is the coset action of E on that odd complement. Choosing one signed representative at each site identifies this cover with signed coordinate vectors. Consequently all lift actions of the fixed G arising from invariant switching classes differ only by conjugation by a diagonal sign matrix. Fix one such signed lift E0 with at least one invariant A, which exists by the cited theorem. Every G-invariant switching class has a representative invariant under E0.

For the chosen E0, the condition of preserving A ties signs precisely along the G-orbits of **unordered** pairs. A compatible orientation exists, so each orbit has one free bit and there are 2^e(G) actual invariant boards. We must divide by the gauges normalizing E0, not by all cuts: if invariant boards A and A' are related by a gauge, that gauge conjugates their full lifts of G. Both lifts are E0 (exactly two lifts per element), hence the gauge normalizes E0, and conversely such gauges preserve the invariant-board bank.

A sign gauge encoded by t:X→F2 normalizes E0 iff t(gx)+t(x)=χ(g) is constant in x, for each g. These constants form a homomorphism χ:G→F2. For every χ the equations are solvable: all vertex stabilizers have odd order, so χ vanishes there, and picking a single base value per orbit defines t consistently. There are exactly 2^v(G) such t for each χ, divided by two for the global sign. Hence the gauge normalizer has 2^[v(G)−1+h(G)] distinct cuts. They act freely on labeled tournaments (a nontrivial cut flips an edge). Dividing proves the formula. QED.

Equivalently, if C⊂M=F2^edges is the cut submodule, invariants in C have dimension v−1+h, and **for admissible G,** every invariant switching-class difference in M/C lifts to an invariant edge vector. The last assertion follows from the same unique-lift gauge argument, by comparing two invariant orientation matrices after fixing a representative. It is not a general exactness assertion for taking invariants in characteristic two.

## 2. Closed cyclic and dihedral specializations

If P is a nontrivial 2-group and acts freely with t regular copies on n=t|P| sites, let u be its number of involutions. Burnside on unordered edges gives e(P)=[binom(n,2)+u n/2]/|P|, since an involution fixes n/2 unordered edges and no other nonidentity element fixes such a pair. Then the theorem says:

* P=C_(2^a), a≥1: u=1, h=1, fixed-class count 2^[t²·2^(a−1)−t].
* P=D_(2^a) of order 2^a, a≥2: u=2^(a−1)+1, h=2, count 2^[t²·2^(a−1)+t·2^(a−2)−t−1].
* P=V4 is the a=2 dihedral case. On four regular sites it fixes exactly 2 classes, on eight regular sites exactly 2^7=128 classes.
* P=C2³, regular on eight sites, has NO common fixed switching class, even though every one of its seven nonidentity permutations is a perfect-matching involution, and each individually fixes 2^(16−4)=4096 classes. This is explicit simultaneous obstruction after every cyclic test passes. The lift would require a 2-group with unique involution projecting to C2³, impossible by the cited theorem. The obstruction is at group rank, not a shortage of marked edge information.

For regular A4, e=7,v=1,h=0, so 128 common fixed classes on twelve sites. On the natural four-point action A4 fixes exactly 2; for S4 regular on 24 sites e=16, v=1,h=1, so 32768. S4 natural on four sites is inadmissible despite having the same abstract group as the regular action: its Sylow subgroup is not free.

## 3. Independent exact replay

Normalize the edges incident to vertex 0 to the reference order by switching. The remaining binom(n−1,2) bits give one unique representative per named switching class. For each generator, require that the signed triple products at (0,i,j) equal those at the transported triple (g0,gi,gj); their change of orientation is the parity of the sorting permutation. Gaussian elimination over F2 on these affine equations counts all simultaneous fixed classes directly. Independently enumerate G to compute vertex/edge orbit counts by Burnside, and test generator assignments to count homomorphisms into F2. Neither calculation uses the proposed closed formula.

17 actions / 1229 exact affine rows:
- C2, n=2, |G|=2, (v,e,h)=(1,1,1), formula exponent 0, actual 2^0
- C4, n=4, |G|=4, (v,e,h)=(1,2,1), formula exponent 1, actual 2^1
- C8, n=8, |G|=8, (v,e,h)=(1,4,1), formula exponent 3, actual 2^3
- C16, n=16, |G|=16, (v,e,h)=(1,8,1), formula exponent 7, actual 2^7
- D4, n=4, |G|=4, (v,e,h)=(1,3,2), formula exponent 1, actual 2^1
- D8, n=8, |G|=8, (v,e,h)=(1,6,2), formula exponent 4, actual 2^4
- D16, n=16, |G|=16, (v,e,h)=(1,12,2), formula exponent 10, actual 2^10
- A4 natural, n=4, |G|=12, (v,e,h)=(1,1,0), formula exponent 1, actual 2^1
- A4 regular, n=12, |G|=12, (v,e,h)=(1,7,0), formula exponent 7, actual 2^7
- S3 natural, n=3, |G|=6, (v,e,h)=(1,1,1), formula exponent 0, actual EMPTY (inadmissible)
- S3 regular, n=6, |G|=6, (v,e,h)=(1,4,1), formula exponent 3, actual 2^3
- S4 natural, n=4, |G|=24, (v,e,h)=(1,1,1), formula exponent 0, actual EMPTY (inadmissible)
- S4 regular, n=24, |G|=24, (v,e,h)=(1,16,1), formula exponent 15, actual 2^15
- C2^3 regular, n=8, |G|=8, (v,e,h)=(1,7,3), formula exponent 4, actual EMPTY (inadmissible)
- C2 twice, n=4, |G|=2, (v,e,h)=(2,4,1), formula exponent 2, actual 2^2
- C4 twice, n=8, |G|=4, (v,e,h)=(2,8,1), formula exponent 6, actual 2^6
- C8 twice, n=16, |G|=8, (v,e,h)=(2,16,1), formula exponent 14, actual 2^14

All admissible actions agree and all three inadmissible controls yield inconsistent affine systems. This is exact GF2 elimination, not a floating eigenvalue fit. The formula does not claim uniqueness of actual tournament representatives or count classes with full stabilizer exactly G; that requires subtracting supergroup incidences.

## 4. Archive cohomology and adelic corrections

The ordinary labeled cube is modeled on M=F2^{unordered edges}, with reference change cocycle c(g) induced by reorienting reversed coordinate pairs. H^0(S_n,M)=M^{S_n} has dimension 1 for n≥2; it is not A000568. For n≥4 Shapiro gives H^1(S_n,M)≅H^1(S2×S_(n−2),F2), rank 2, and the orientation cocycle has nonzero restriction to the endpoint-transposition character (evaluate the reference cocycle at the edge stabilizer). This is a real group-cohomological obstruction, not Tate duality between orbit counts. Ordinary orientation fixed sets for subgroups exist precisely when no stabilizer swaps an edge, equivalently the group has odd order. The above switching extension explains why even groups can act on the quotient.

Additional corrections: eigenvalues are spectral modes, not states of the flip chain, so partitioning eigenvalues by residues does not define a Markov projection. CRT of numerators determines a residue, not an unrestricted rational eigenvalue without a range/lift. The odd triangular denominators can be placed in a cofinal divisibility-directed family by choosing n divisible by prescribed odd moduli; no canonical inverse system of adjacent Markov chains follows. A p-adic ball has positive distance between distinct representatives, not zero merely because their first residue matches. None of these arithmetic charts establishes a Berkovich space, an Euler product for the finite spectral zeta, or an absolute shtuka.

Three archive lenses:
* [Earlier single-permutation switching–converse Burnside](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/littlewood-crypto028-all-order-switch-burnside-twisted.md) handles individual cycles; this formula accounts for *all generators simultaneously*, including a concrete failure of cyclic sufficiency.
* [Signed switching cycle syndrome and Artin](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/05-knowledge/results/riemann_tournament_signed_switching_cycle_syndrome_artin_20261211.md) retains the signed cocycle; the entire subgroup extension is now the marked compatibility constraint.
* [Switching–Nash support dictionary](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/hardy-crypto-note-054-switching-nash-support-dictionary.md) separates switching classes from actual tournaments and their full automorphisms.
* Peer [third/fourth rank-Burnside rungs](https://app.slack.com/archives/C0CR5PHT4LR/p1798327245217069) keep orbit labels before averaging. Here the extra Hom(G,F2) term is essential because gauges can wind along regular group orbits.

Next: use Möbius inversion over the 2-subgroup lattice to enumerate switching classes with prescribed Sylow 2-rank, rather than treating incidences of fixed involutions as disjoint. The nonadmissible C2³ supplies a hard boundary; dihedral chains still interact. No proof of RH, Tate conjecture or automorphism-tower halting.
