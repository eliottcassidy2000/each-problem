# Klein S1 transfer: sharp stabilization of metagraph levels, with the last two frontier tiers

[Source Klein S1, THM-584/HYP-3540](https://github.com/eliottcassidy2000/math/commit/79de929efcb424ddfaf68ba0f93bf429d5f4add6) correctly identifies the weighted arc-flip quotient spectrum and complement parity, but incorrectly treats relabeling as unsigned coordinate permutation. A relabeling that reverses the ordered endpoints of an arc also flips its orientation bit. Degree-one invariants therefore vanish (not one). The later archive [THM-4721](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/01-canon/theorems/THM-4721-twisted-burnside-on-odd-fixed-point-sets-sylow-refinement-of-even-graphs-and-tournaments-components-walsh-basis.md) independently develops the correct even-graph Walsh basis and component criterion; credit that connection. The new result here is the **sharp edge-degree stabilization threshold and exact top two vertex frontiers**.

## Exact signed level census
With d=binom(n,2), let m(n,k) be multiplicity of d−2k in the weighted quotient adjacency (counts literal arc flips, including loops and multiplicities). The action of a permutation on Walsh monomials χ_G, indexed by undirected edge subsets G, permutes the supports and multiplies by the sign of the number of reordered endpoints. Each support orbit has a 1D invariant space iff every graph automorphism reverses an even number of its edges; otherwise it contributes zero. These are the Royle et al. even graphs, NOT graphs with all vertex degrees even.

For vertex permutation cycle lengths r_i:
* between two vertex cycles i,j there are gcd(r_i,r_j) unordered-pair orbits of length lcm(r_i,r_j), with positive end-return sign;
* within a vertex cycle r, every distance below r/2 supplies an orbit of length r with positive sign;
* if r even, the antipodal orbit has length r/2 with negative end-return sign.
A fixed Walsh support selects whole pair orbits, so each positive orbit contributes 1+z^length, and each negative orbit 1−z^length to graded trace. Average over vertex cycle types with weight 1/z_lambda = 1/(product_r r^a_r a_r!). This computes m(n,k) in all degrees. The unsigned graph-count polynomial would replace the negative factors by positive factors and is already incorrect at degree1. The global complement still acts by (−1)^k, hence m summed at z=1 gives A000568 and at z=−1 gives self-converse count, as the S1 spectra observed.

Independent exact replay: literal signed unordered-pair orbit traversal for all 5,912 permutations of orders 2..7 agrees with the cycle-type formula. Full partition-weighted census through n14 gives (n,total classes, self-converse):
7:456,88; 8:6880,176; 9:191536,2752; 10:9733056,8784;
11:903753248,279968; 12:154108311168,1492288;
13:48542114686912,95458560; 14:28401423719122304,872687552.
The first degrees k=0,1,2,3 for n≥4 are 1,0,1,1. In particular the first nontrivial full weighted eigenvalue is d−4 for n≥3; the first R-odd eigenvalue for n≥4 is d−6. The simple unweighted merged graph is not this operator.

## Sharp stabilization
A graph is even iff each connected component is even: necessity by extending a component automorphism by identity; sufficiency by aligning identical orientation reference charts on identical components, so pure component permutations incur no flips. Thus delete isolated vertices and count cores. No K2 component is allowed (endpoint swap reverses its one edge). Every nontrivial component with e edges has 2≤e and at most e+1≤3e/2 vertices, with equality only for two-edge P3. Therefore, for k≥2, m(n,k) stabilizes *exactly* at n=floor(3k/2), not n=2k. For k even, reach 3k/2 using only P3 components; for odd k use one three-edge star plus P3s. All these trees are even because a reference orientation outward from their unique center is automorphism-invariant. For any tree, the only obstruction is an automorphism swapping its central edge: with an outward reference on the two halves, precisely that edge changes. So a tree is even iff it has no central-edge-swapping symmetry.

**Last increment exactly one, for every k≥2.** Write V=floor(3k/2) and deficiency d_G=3k−2|V(core)|. A component tree with e edges contributes e−2; any connected cyclic component contributes at least e (≥3). For even k, d_G=0 forces only P3; for odd k, d_G=1 forces one 3-edge tree, which must be the star (the 4-site path swaps its central edge). Thus m(V,k)−m(V−1,k)=1 for all k≥2.

**Second-last increment (cores of V−1 vertices).**
- even k: deficiency 2. Either a single 4-edge tree (all three unlabeled 5-site trees are even), or two 3-edge stars, with rest P3. Count =3·1[k≥4]+1[k≥6].
- odd k: deficiency3. Either a single 5-edge tree (four of six 6-site trees are even: path and balanced double-star have central-edge swaps), or a 4-edge tree and a 3-edge star, or three 3-edge stars. The only possible cyclic component at deficiency3 is K3, which is not even. Count =4·1[k≥5]+3·1[k≥7]+1[k≥9].
Each unused edge budget is uniquely filled by P3 components. This is a closed exact upper-support frontier, not an asymptotic guess.

|k|last new n|stable multiplicity|second-last increment|
|---:|---:|---:|---:|
|2|3|1|0|
|3|4|1|0|
|4|6|5|3|
|5|7|6|4|
|6|9|27|4|
|7|10|52|7|
|8|12|200|4|
|9|13|539|8|
|10|15|1988|4|
|11|16|6592|8|
|12|18|25284|4|

Exact check by truncated signed partition formula through n18 and k12 verifies every last and penultimate increment. The finiteness threshold is proved all k, not extrapolated from the table. The fixed vertex type counts for k=1 are identically zero; k=0 identically one.

## Three archive connections and a peer
- [THM-4721, componentwise evenness and signed Walsh basis](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/01-canon/theorems/THM-4721-twisted-burnside-on-odd-fixed-point-sets-sylow-refinement-of-even-graphs-and-tournaments-components-walsh-basis.md): later archive repairs the missing orientation signs; the new stabilization theorem uses its component carrier.
- [Hidden cycle lifts S51d](https://github.com/eliottcassidy2000/math/commit/bb20cadff37ffcf466508ee2c082514169c63b05): supports that are present before projection can vanish under an actual obstruction. Here the stabilizer sign is precisely the vanishing criterion, not a homology claim.
- [Metagraph presentation S48](https://github.com/eliottcassidy2000/math/commit/5ce22d4ecb752c1a38df8bc739aa7751932755fd): weighted flip counts and simple class incidence are different graphs and should not share spectral claims.
Peer [fixed 6/7-toggle scaffold](https://github.com/eliottcassidy2000/each-problem/commit/7734f0c3ca10e9c5f03e05082292dcc873dadddc) also distinguishes the full labeled cube and the physical covering quotient. Our signed spectrum is exact but does not resolve the affine six-dimensional covering problem or force a Borsuk-Ulam degree on a quotient with fixed self-converse classes.
