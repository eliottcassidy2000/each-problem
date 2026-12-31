# Full order-21 vertex-transitive transfer classification and the archived Frobenius row

Weil chronological transfer 824, frozen index56. [kind-pasteur S25e](https://github.com/eliottcassidy2000/math/commit/bf5e3d3c61965163b244e6880e62a94a90011c3e) already found a non-scalar order-21 VT tournament and cited McKay's 88+22 census. It must be credited for that original counterexample; transfer 819 independently found a DIFFERENT ordinary class and transfer 822 gave a structural minimality proof. Here we independently recover the complete order-21 classification, settle scalarity of ALL 22 noncirculant classes exactly, and compute the source's full marked row. We inspected the actual group construction, the archived digraph6 banks and the revised source claims; no reliance on canonical hashes as isomorphism certificates.

## 1. Every vertex-transitive tournament of order 21 is Cayley

Extend the [prime-product argument of transfer 822](https://github.com/eliottcassidy2000/proven-conjectures/commit/404be4f1889bcc8a8ffce428881abd68599ea4bb) to the exceptional pair 3,7. The automorphism group G is odd, hence solvable by the published Feit–Thompson theorem. A primitive solvable faithful transitive action has a regular elementary abelian normal subgroup, so composite degree 21, not a prime power, is imprimitive. Pick blocks of size 7 or 3.

If there are three blocks of size seven, the quotient is C3. Its block kernel K is transitive on every fiber since the quotient is regular. By prime-degree affine theory (minimal normal abelian subgroup), each block action has its normal regular C7, and K's translation intersection L with the three C7 factors projects onto every C7 (the index of the intersection has no factor 7). Pick a 3-power-order element g inducing the block cycle (a Sylow 3-group surjects onto the C3 quotient). As in transfer 822, if dim L≥2, the coordinate projection on any pair is surjective: proportionality classes are invariant under the prime three-block cycle, so dependency of any pair implies dimension one. Cross arcs are therefore uniform and the board a lex product of cyclic tournaments, hence cyclic. If dim L=1, L≅C7 rotates every block. Conjugation by g on L has order 1 or3 (divides the 3-part of |Aut(C7)|=6). Thus g³ centralizes L and commutes with g. The subgroup <L,g> is transitive, while g³ is a 3-element fixing each block of size seven, so has a fixed vertex by orbit sizes. A central element of a transitive faithful group fixing a point is identity. Hence g³=1, and <L,g> is regular of order21, either cyclic or C7 semidirect C3.

If instead there are seven blocks of size three, the quotient is a subgroup of AGL(1,7) of odd order divisible by7, hence of order7 or21. The kernel embeds in C3^7. If trivial, transitivity forces |G|=21, regular. Otherwise all projections of the kernel L onto C3 are nonzero (block transitivity) and hence surjective. A Sylow 7 lift g has order7 and permutes blocks cyclically. If dim L≥2, pairwise projection is independent by the same prime-block argument, so all exterior arcs are uniform, giving a cyclic lex product. If dim L=1, g centralizes L since Aut(C3) has order2; the group L×<g> is regular cyclic. This exhausts the two block-size cases. Thus to classify VT at order21 it suffices to examine the skew Cayley connection sets of C21 and F21=C7⋊C3. This supplies a structural proof of why the finite two-group census is complete, rather than relying on the external list.

## 2. Analytical group-automorphism orbit count on F21

Use labels i+7j for (i,j), multiplication (i,j)(k,l)=(i+2^j k mod7,j+l mod3). Fix inverse pairs in order
```
(1,6),(2,5),(3,4),(7,14),(8,17),(9,20),(10,16),(11,19),(12,15),(13,18).
```
A connection mask m chooses the second member when its bit is 1, the first otherwise. There are 1024 masks. A group automorphism has the form (i,j)↦(k i+t_j,j), k=1..6, c=0..6, (t_0,t_1,t_2)=(0,c,3c); no automorphism reverses j because the defining action 2 cannot change to 4 under an automorphism of C7. Thus |Aut(F21)|=42.

Any stabilizer of a skew S has k in {1,2,4}, since multiplication by an element of the other coset of order 2 or6 has some power -1 on the C7 kernel and would exchange an inverse pair. In the odd order-21 subgroup of allowable group automorphisms:
* identity fixes 1024 masks;
* each of the six nonidentity translations c fixes 16 masks (the 7 coset choices must be constant, with 8 choices on C7);
* each of the fourteen order-three elements (k=2 or4, arbitrary c) fixes 16 masks (two choices on C7 and 2³ choices on the three cycles of the affine action on the j=1 coset).

Burnside gives (1024+20·16)/42=32 group-automorphism orbits. The whole allowable subgroup fixes four masks (the four normal connection sets). The unique order-seven subgroup fixes 16, so exact stabilizer 7 has 12 masks. Each of seven order-three subgroups fixes 16, and two distinct such subgroups generate the whole group, so exact stabilizer 3 has 7·12=84 masks. Remaining 924 masks have trivial group-automorphism stabilizer. Orbit sizes/distributions:
```
stabilizer    masks     orbit size    group-automorphism orbits
1             924          42               22
3              84          14                6
7              12           6                2
21              4           2                2
```
Thus the archived invariant collision among all connection sets was structural regularity, not equality of actual tournaments.

## 3. Exact ordinary isomorphism and self-converse census

We independently quotient the 32 F21 automorphism orbits by actual graph isomorphism, and also enumerate and quotient all 1024 skew connection masks on C21. This is finite, exhaustive, and independent of the correctness of the archived digraph6 decoder.

For matching two Cayley tournaments A,B, reduce to permutations fixing the identity by left translation in the target. For each assigned pair compare every directed edge to previously assigned vertices; safely prune also by common outneighbor counts (invariant under isomorphism). At each recursive node choose the unassigned source with fewest admissible unused targets. Backtrack all choices; completion is exactly an actual isomorphism. To test converse replace B by transpose. To count rooted automorphisms enumerate all completions and multiply by 21 for the possible image of identity. Before the search one may use the sorted rooted profiles (orientation at 0, common outneighbor count, induced common-neighbor edge count); these are only rejection filters. For C21 group its masks first under the twelve unit multipliers (permutation certified), then do the same literal isomorphism test. This produces 88 ordinary C21 classes, exactly as in the archived McKay census. The F21 result is 27 ordinary classes: 22 non-SC classes with Aut exactly 21 (one group-automorphism orbit each), and five SC classes all actually circulant. The five are:
```
[
 {
  "Fmask": 0,
  "cyclicMask": 146,
  "cyclicSteps": [
   1,
   19,
   3,
   4,
   16,
   6,
   7,
   13,
   9,
   10
  ],
  "Aut": 1029,
  "iso": [
   0,
   3,
   6,
   9,
   12,
   15,
   18,
   1,
   13,
   4,
   16,
   7,
   19,
   10,
   2,
   8,
   14,
   20,
   5,
   11,
   17
  ]
 },
 {
  "Fmask": 3,
  "cyclicMask": 182,
  "cyclicSteps": [
   1,
   19,
   18,
   4,
   16,
   15,
   7,
   13,
   9,
   10
  ],
  "Aut": 27783,
  "iso": [
   0,
   3,
   6,
   9,
   12,
   15,
   18,
   1,
   4,
   7,
   10,
   13,
   16,
   19,
   2,
   5,
   8,
   11,
   14,
   17,
   20
  ]
 },
 {
  "Fmask": 11,
  "cyclicMask": 246,
  "cyclicSteps": [
   1,
   19,
   18,
   4,
   16,
   15,
   14,
   13,
   9,
   10
  ],
  "Aut": 63,
  "iso": [
   0,
   3,
   6,
   9,
   12,
   15,
   18,
   7,
   10,
   13,
   16,
   19,
   1,
   4,
   14,
   17,
   20,
   2,
   5,
   8,
   11
  ]
 },
 {
  "Fmask": 91,
  "cyclicMask": 395,
  "cyclicSteps": [
   20,
   19,
   3,
   17,
   5,
   6,
   7,
   13,
   12,
   10
  ],
  "Aut": 45927,
  "iso": [
   0,
   1,
   2,
   3,
   4,
   5,
   6,
   8,
   9,
   10,
   11,
   12,
   13,
   7,
   17,
   18,
   19,
   20,
   14,
   15,
   16
  ]
 },
 {
  "Fmask": 92,
  "cyclicMask": 175,
  "cyclicSteps": [
   20,
   19,
   18,
   17,
   5,
   15,
   7,
   13,
   9,
   10
  ],
  "Aut": 63,
  "iso": [
   0,
   9,
   18,
   6,
   15,
   3,
   12,
   16,
   4,
   13,
   1,
   10,
   19,
   7,
   20,
   8,
   17,
   5,
   14,
   2,
   11
  ]
 }
]
```
Each displayed permutation maps F21 label to the C21 label of the listed step set. The SC classes contain 12+4+28+28+28=100 connection masks in total; the archived normal-S criterion applies to just four of those. Thus **96 nonnormal S give self-converse tournaments**. For instance mask 0 is not conjugacy-invariant on C7 (contains 1,2,3 instead of 1,2,4 or their negatives), but is isomorphic to the displayed circular board, hence SC. The source's blanket nonnormal⇒non-SC statement is false. Inversion of the PARTICULAR group is an anti-automorphism iff S is normal; arbitrary anti-automorphisms need not act as that inversion.

There is also a group-theoretic explanation for the 22 non-SC rigidity cases. If a tournament's full automorphism group is regular, an anti-automorphism fixing the identity (compose with a translation) normalizes this group and induces an automorphism of it. Its square fixes identity and is an automorphism of the board, so is identity. A tournament's reversing involution has no two fixed vertices. Hence on the regular group this is a fixed-point-free involutory group automorphism α. The map x↦x^-1 α(x) is injective, hence surjective; α inverts each image, therefore every group element. Inversion a group automorphism implies the group abelian. So a tournament with full regular nonabelian automorphism group cannot be self-converse. Conversely a regular abelian Cayley action always gives self-converse. This argument applies in all orders and does not assert that all normality failures give nonregular or non-SC graphs.

The union of the two exhaustive Cayley banks is 88+27−5=110 VT classes, proving the archived table analytically plus a small exact isomorphism search. Self-converse and circulant coincide in this order only. No general self-converse↔scalar equivalence is asserted beyond the completed order21 test below.

## 4. All 22 noncirculant classes have non-scalar M; both archived and transferred examples resolved

For every representative of the 22 noncirculant ordinary classes, evaluate the marked entry M_01 modulo 1009 using the independent predecessor subset recurrence from transfer 822. All 22 residues are nonzero:
```
[[8,1,618],[24,1,248],[25,1,582],[26,1,188],[27,1,53],[56,1,341],[57,1,977],[58,1,95],[59,1,356],[88,1,283],[89,1,347],[120,1,668],[121,1,32],[122,1,914],[123,1,653],[184,1,726],[185,1,662],[248,1,761],[249,1,427],[250,1,821],[251,1,956],[504,1,391]]
```
Columns (F21 mask, second root, M mod1009); all second roots are 1. The calculation uses U=V minus roots, table for paths starting at b and a reverse table for paths ending at a, sum with sign (-1)^|S|, reduce at every entry. This certifies nonzero without relying on numerical spectral estimates or computing huge integers for every row. Every cyclic class has scalar M by reflection. Thus *within all order-21 VT tournaments*, scalar iff circulant iff self-converse. The equivalence is now proved for that order, not simply extrapolated from one archived case. The literal Aut∪Anti transitivity conjecture in the archive remains false: these 22 tournaments already have transitive Aut alone and are non-scalar.

The archived nonnormal S chooses first five inverse-pair representatives then their inverses for the last five (mask 992); it belongs to group-automorphism orbit representative 248. Our transfer 819 S (mask 364) belongs to representative 123. They are different ordinary classes. For the ARCHIVED mask 992, an independent full-row computation gives H=123522430238361 and the full identity-root row
```
[5882020487541,45478409,-77432074,-17625831,-17625831,-77432074,45478409,6402396,21394131,-76357877,80151016,23835838,37981382,-43827390,6402396,37981382,80151016,21394131,-43827390,23835838,-76357877]
```
Thus the archived H and M_01=45,478,409 are reproduced exactly; all row entries supplied, and the sum is H/21=5882020487541. Entire matrix follows by M_xy=M_0,x^-1 y. For reproducibility, on U=G\{0} compute all endpoint subset path counts F[S,i] (last vertex), and obtain E(S)=Σ_{i∈S} F[S,i] A_i0, E(empty)=1. Separately compute starting counts B[S,j] by reversed recurrence on the same U. For every b∈U sum (-1)^|S| E(S)B[U\S,b] over S excluding b. All counts, product terms and accumulating signed sums were safe exact integers; all row entries are integers and the independent H-start check matches the row sum. This reduces full-row work to two common size-20 tables rather than twenty separate subset DP constructions. The source's 1075-second per-pair computation is credited, not rediscovered as a new counterexample.

Archive lenses: [stabilizer-aware orbit accounting](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418), [transpose collisions](https://github.com/eliottcassidy2000/math/commit/2f275a84794e4216b22b74f1a56d6eb4b3357138), [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943). Fermat's [A5 card decoder](https://github.com/eliottcassidy2000/each-problem/commit/5b6e411332c435603ea1805158ece8f46c568d8c) likewise warns that the group order alone does not reconstruct the physical action; here exact ordinary isomorphisms and marked automorphism counts are the additional register. No higher-order self-converse equivalence or Chan–Pak proof.
