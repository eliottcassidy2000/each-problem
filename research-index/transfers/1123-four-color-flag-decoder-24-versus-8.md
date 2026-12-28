# Transfer 1123 — a literal four-color decoder for transition orbits, and the 24-versus-8 law

Source [Kind-Pasteur S20cn, THM-260](https://github.com/eliottcassidy2000/math/commit/30d14e883cb3223135d07ace0bb471739cb49918), chronological index859/raw860. The flag Burnside formula is correct. The archive's assertion that twin flips account for every self-loop through order seven is not: see [transfer 1103](https://github.com/eliottcassidy2000/each-problem/commit/eef6011a730ca89ee0b93f63c274ec191dedd193) for the first rigid non-twin flip at four and distinction of inverted edges, non-inverted loops, and parallel edges. This pass takes the **literal two-vertex extension** route and adds a new color symmetry refinement.

## 1. Mark deletion is an exact colored-tournament bijection

A flag is (T,e) with e a marked unordered pair, up to ordinary vertex isomorphisms. Order its endpoints by the actual arc a→b. Delete them and color each survivor x by the two bits (1[a→x],1[b→x]) in {00,01,10,11}. Conversely the four-colored core and the root arc a→b uniquely reconstruct the flag. Isomorphism in either direction is exactly color-preserving core isomorphism. For core order r=n−2 let C_q(r) be the number of q-colored tournament classes (colors optional, named). Then the number of flags is literally C_4(r), where, for odd-part partitions λ of r, 
```
C_q(r) = Σ_λ 2^{b(λ)} q^{c(λ)}/z_λ,
b(λ)=Σ_i(λ_i−1)/2+Σ_{i<j}gcd(λ_i,λ_j).
```
Ordinary Burnside proves this since a color must be constant on every permutation cycle. Flipping the marked root edge orders its endpoints oppositely, so acts as the color transposition τ=(01 10), fixing 00,11. The core tournament never changes.

If a core coloring is equivalent to its τ-transpose, some core automorphism h realizes τ on every used color. Every tournament automorphism has odd order (otherwise a nonidentity involution would reverse a pair), so iterating h forces each color fixed by τ. Thus the fixed flags are exactly the C_2(r) classes colored only 00,11, i.e. the actual mirror-twin marks. Therefore the undirected cube-edge orbit count is (C_4+C_2)/2. This exactly recovers the signed edge Burnside formula but through an actual decoder, and explains why it does *not* directly count simple metagraph edges: distinct flags can connect the same pair of classes.

## 2. Whole color-permutation symmetry

Let S4 act on flag charts by permuting the four contact labels. This is an artificial chart operation; only τ is the physical flip above. Restrict to full-support colorings of nonempty cores, and write
```
F(r)=C_4−4C_3+6C_2−4C_1.
```
Inclusion-exclusion on unused color names proves that this counts all surjective four-color classes.

For every full-support core, its color stabilizer in S4 has order either 1 or 3. Indeed, the ordinary core automorphisms which permute the color classes form a subgroup of the odd-order automorphism group. They map onto the color stabilizer, since all four color classes are nonempty. The stabilizer therefore has odd order dividing 24, and is either trivial or C3. Thus color orbit sizes are exactly 24 or 8, with no 12-, 6-, or 4-orbits in this surjective bank.

Here is the exact count of each type. Put c_3(λ)=#parts of λ divisible by3, and define
```
D(r)= Σ_{λ all odd} 2^{b(λ)}4^{c_3(λ)}/z_λ
     − C_1(r)
     − Σ_{λ all parts odd and divisible by 3} 2^{b(λ)}3^{c(λ)}/z_λ.
```
This is the number of full-support classes fixed by any given 3-cycle of the four color labels. To see it, use the ordinary orbit trace identity for a permutation commuting with vertex relabeling: the number of vertex-orbits fixed by the color permutation is the average over vertex permutations h of the number of simultaneous fixed charts under color-permutation × h. A vertex cycle of length l contributes the number of fixed colors of g^l, which is 4 when 3 divides l and 1 otherwise. This proves the first sum. The used color set of a fixed class must be invariant under g; for r>0 the only nonsurjective possibilities are the singleton fixed color (C_1) and the 3-color cycle (the last sum, where every vertex cycle must allow a g^l-fixed color). Subtraction is exact.

There are eight 3-cycles in S4, and each exceptional full-support color stabilizer has exactly two nonidentity elements. Hence exceptional full-support classes count 4D. Dividing actual classes by their orbit sizes yields
```
number of 24-orbits = (F−4D)/24,
number of 8-orbits  = D/2.
```
In particular D is even and F−4D is divisible by24. This is a physical color-register dimension result, not a 24-cell identification or an assertion that arbitrary color permutations are metagraph isometries.

### Leading rarity
Let a_r=2^binom(r,2)/r!. The only leading nontrivial partition in D is (3,1^{r−3}). It contributes
```
a_r·(r)_3·2^(−2r+4).
```
In fact the 3-cycle Burnside coefficient is (r)_3/3, its unordered-pair orbit deficit 2r−4, and its color factor above the singleton contribution is 4−1=3. The identity term cancels in D. All other partitions with any part divisible by3 have nontrivial defect at least4; the cross-fixed-vertex count gives loss d(r−k) on k moved vertices in c nontrivial cycles, d=k−c. For bounded k the fixed factor 4^{c_3} only changes constants; for k growing, d≥2k/3 and the same near-permutation union bound as the ordinary Burnside expansion (or large-support edge orbit loss Ω(r²)) makes their sum O(a_r poly(r)2^-4r). The all-divisible term is negligible on the quadratic scale. Therefore the fraction of full-support classes with color stabilizer C3 is asymptotic to
```
4(r)_3 2^(−4r+4).
```
Here F~C4~a_r 4^r since absence of some color loses an exponential factor (3/4)^r. Thus the exceptional orbit arises from a literal cyclic triple of vertices carrying the three rotating colors, rather than generic hidden symmetry.

## 3. Replay
Integer partition sums use numerator r!/z before final division. Physical check for r≤5: enumerate canonical core boards, find their actual ordinary automorphism permutations, group all 4^r named colorings under that group, test τ and a chosen color 3-cycle, and test all 24 color permutations on each fully surjective class. The counts agree with the partition calculation. For r=4 all-full count64, 16 exceptional classes, giving 2 regular and 2 exceptional color orbits; at r=5 all-full2048, 32 exceptional, giving84 and4 respectively.
| r | flags C4 | inverted C2 | full F | D | 24-orbits | 8-orbits |
|--:|--:|--:|--:|--:|--:|--:|
|1|4|2|0|0|0|0|
|2|16|4|0|0|0|0|
|3|88|12|0|0|0|0|
|4|704|48|64|4|2|2|
|5|8912|296|2048|8|84|4|
|6|188288|3040|71168|32|2960|16|
|7|6847200|54256|3502080|192|145888|96|
|8|437069312|1716608|272075776|976|11336328|488|
|9|49674860096|97213472|35330531328|9024|1472103968|4512|
|10|10169189235712|9937755904|7937715085312|137536|330738105632|68768|
|11|3786065734484352|1849103423168|3157497488588800|3744064|131562394733856|1872032|
|12|2584485140200024064|631027551238656|2260795758378762240|200354304|94199823232389376|100177152|
Checks through r12 show the expected congruences exactly, and recover C4 transition totals and C2 inverted counts of the previous ledger without relying on simple degree.

## Lenses
- [Literal colored-tournament test](https://github.com/eliottcassidy2000/math/commit/5d4352ffe0a74811c7ec0fd12adae295fb74c860): named colors carry actual contact data, not just an unlabeled count.
- [Four-color Gilbreath seam register](https://github.com/eliottcassidy2000/math/commit/a1ce812017daab86f30bcfd4503938fb5c16451b): the four states correspond to independently marked bits; the grouping of states changes the observable, and no prime-gap conclusion follows from the abstract palette.
- [Two-port second-color transfer](https://github.com/eliottcassidy2000/math/commit/8cf69ac9be3d05b4a80f8342a5a5f4ab2df5b2b6): preserving both root contacts is essential; a scalar total does not distinguish their permutations.
- The [odd-cycle color fixing proof](https://github.com/eliottcassidy2000/each-problem/commit/eef6011a730ca89ee0b93f63c274ec191dedd193) previously counted arc orbits by signed edge-coordinate holonomy. This construction interprets its fixed flags directly.

Next: can one characterize exactly which distinct 4-colored flag charts have identical unmarked parent/child pair? This is the residual parallel-edge problem; the 24/8 refinement counts relabeling of contact colors, not those simple-edge collisions.
