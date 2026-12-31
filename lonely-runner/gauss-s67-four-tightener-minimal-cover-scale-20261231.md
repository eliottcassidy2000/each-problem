# S67 transfer: classify every minimal blocking orbit with at most four tighteners

31 December 2026. Source [opus S67, THM-616](https://github.com/eliottcassidy2000/math/commit/754c876684b73e6c27f4dc4a1a74b2b1ad419364) proves one non-divisible runner is harmless at every scale for margins <=1/4 and explicitly leaves joint two-or-more tighteners. The full theorem, reflection, code, and broadcast in that commit were read. The following closes the *scale classification* for up to four tighteners at threshold h=1/14, not their remaining small-scale physical phase problems.

## Setup and exact list

Core speeds mU, additional speeds w_i with m not dividing w_i. At time t the core is constant along the orbit t+j/m, j in Z/m. Let q_i=m/gcd(m,w_i)>=2, and B_i={j: ||w_i(t+j/m)||<h}. This set is periodic modulo q_i. Its quotient positions form consecutive residues after multiplying by a unit modulo q_i. Its size in Z/q_i is at most ceil(q_i/7) for h<=1/14, because the bad open arc has length 2h<=1/7. A blocking cover is a union of the B_i equal to the entire orbit. Call it minimal if deleting any bad set breaks coverage. We classify the **possible order multisets of minimal covers**, not assert the orders alone imply the physical phases cover.

For h<=1/14 and at most four tighteners, the only possible multisets, sorted, are
```
two:   2,2
three: 3,3,3 ; 2,4,4
four:  2,3,3,6 ; 2,3,6,6 ; 2,6,6,6 ; 2,4,8,8 ;
       3,3,6,6 ; 3,9,9,9 ;
       4,4,4,4 ; 4,4,8,8 ; 8,8,8,8.
```
Every listed order multiset actually admits a minimal cover at h=1/14 for suitable independent phases, and even for suitably chosen integer speeds and a common time, as explained below. Any unlisted order pattern is impossible for a minimal cover at any smaller threshold. The cases with at most three gates even hold at h<=1/12 by the same proof (replace q/7 by q/6).

### Two and three gates

For any orbit of order q>=2, bad fraction <=ceil(q/7)/q. This is <=1/2 with equality only q=2; <=1/3 for q>=3 with equality only q=3; and <=1/4 for q>=4 with equality only q=4 or q=8. All are elementary by checking the small q and bounding ceil(q/7)<q/7+1 thereafter. For the first two inequalities one can use ceil(q/6) instead, so they hold up to h=1/12.

A single set cannot cover. Two require two q=2 singleton parity classes covering opposite parity. Three without q=2 require all q=3, selecting three distinct classes. If a minimal triple contains q=2 it contains exactly one such gate: two such gates are equal (one redundant) or complementary (already a cover). Restrict to its unblocked parity. A remaining gate of order q has restricted order q'=q/gcd(q,2) and its bad fraction obeys the same bound for q'. Both restricted gates must have order 2 to cover, hence both original q=4. This proves the triple list.

### Four gates: a gate of order 2

Minimality permits at most one q=2. Upon restricting to its surviving parity, the three other sets must form a minimal triple cover (any redundancy there would be redundancy globally). Their restricted orders are either 3,3,3 or 2,4,4 by the preceding proof. Thus original orders are (2,q,q,q) with q in {3,6}, or (2,4,8,8). In the first case all three q cannot be 3: the same three residue classes would cover the whole orbit and make the order-2 gate redundant. This yields exactly the first four listed quadruples.

### Four gates: no order 2, but an order 3

Each order-3 gate forbids one residue mod 3. Duplicate residue gates violate minimality. If three such gates occur they cover all classes (redundant fourth), so there are one or two.

If two, the two remaining gates restricted to the sole surviving mod-3 class must cover with effective order two. For restriction to a mod-3 class the order is q'=q/gcd(q,3), so both originals are q=6.

If only one order-3 gate occurs, there are two surviving mod-3 classes, each needing coverage by three gates. A q=6 gate blocks only one residue mod6 and therefore can have hits in only one mod-3 class (ceil(6/7)=1). If such a gate exists, the other surviving class must be covered by the two remaining gates, which requires both q=6. But then all three q=6 gates can cover at most three of the four surviving mod6 residues, impossible. So q=6 is absent. Now each restricted gate has order >=3; to cover either surviving class they must ALL have order 3. Since originals q=3 and6 are excluded, this forces q=9 for each. This gives (3,9,9,9).

### Four gates: no orders 2 or 3

Each bad fraction is <=1/4, so a cover requires equality for every gate and all four sets must be pairwise disjoint. Only q=4 and q=8 attain equality. On a common mod8 cycle a q=4 gate covers 2 residues of the same parity, while a q=8 gate covers two residues separated by a unit modulo8, hence one even and one odd. If a q4 gates cover even parity and b q4 gates cover odd parity, with k q8 gates, equality implies 2a+k=4=2b+k. Thus a=b and the number of q4 gates is even. This yields 4^4, 4^2 8^2, 8^4.

### Sufficiency examples and physical phases

For (2,2), (3,3,3) use the singleton partitions. For (2,4,4), take the even residues mod4 and the two odd singleton residues. For (2,3,3,6), (2,3,6,6), (2,6,6,6) on mod6, cover even residues with q2, and use the three odd residues separately: an order3 gate covers that odd residue and its even companion, while q6 covers only the chosen odd residue. At least one q6 makes q2 essential. For (2,4,8,8) on mod8, choose even residues, {1,5}, {2,3}, {6,7}. For (3,3,6,6), choose residue classes 0,1 mod3 and singleton residues 2,5 mod6. For (3,9,9,9), choose residue class 0 mod3 and pairs {1,2},{4,5},{7,8} mod9. For q=4 and q=8 patterns use the obvious mod4 singleton partition (q4^4), {0,4},{1,5},{2,3},{6,7} (q4^2 q8^2), or four adjacent pairs mod8 (q8^4).

All two-residue q8/q9 sets in these examples are legitimate open-arc bands: their consecutive grid spacing is 1/8 or 1/9 <1/7; phases near the midpoint can realize exactly those two. Singleton phases can be centered. Thus every example has a nonempty open interval of phases giving the indicated cover. Fix one irrational t and choose each w_i in its required residue class mod m (and distinct positive speeds), varying by multiples of m. The phases w_i t are dense independently over these choices; consequently the prescribed open phase bands can occur at the same actual time. This shows sharp local order patterns, not failure of the global LRC bound.

## Uniform removal of spectator orders, and a finite folding scale

Fix the order vector of a bank of at most four speeds. Call an entry a possible participant if it lies in some submultiset among the displayed minimal patterns. At every core-good phase, full coverage occurs iff it occurs after all other entries are discarded. Indeed every cover contains a minimal subcover and each of its entries is a possible participant. So outside-pattern orders are harmless *simultaneously*, not only individually.

Moreover, the lcm of all participant orders in a fixed vector of length <=4 is one of 1,2,3,4,6,8,9. If there is a four-entry pattern then it is the entire vector and its lcm appears in that list. Otherwise only two- or three-entry patterns can contribute. A (3,3,3) requires three slots and cannot coexist with a (2,2) or (2,4,4) subpattern among four slots. The other two types involve only 2 and 4. This proves the lcm assertion.

Let q_* be that lcm. Each participating w_i and every core speed mU are divisible by m/q_*. Dividing those speeds by their common scaling factor preserves their global maximum clearance. Consequently the indicator of whether M(mU plus all <=4 tighteners)>=1/14 is exactly the indicator for a reduced family at folding scale q_*<=9 after deletion of spectators. This is a genuine all-scale reduction, but the finitely many small folding orders still allow infinitely many actual W and U. It does not prove a global bound. In particular for a hypothetical threshold counterexample, every outside-pattern gate can be removed and the resulting family still fails, so any known smaller-runner theorem (such as the one assumed by the source) would exclude such a spectator.

## Exact finite replay

All nonempty allowed consecutive bad sets (up to the exact cardinality ceilings), including multiplication by every unit, were generated for m=2..12. Enumerating irredundant covers with <=4 sets visited 981,589 recursive branches. The resulting maximal-mask superset census by order pattern was:
```
2,2:6; 3,3,3:4; 2,4,4:6;
2,3,3,6:12; 2,3,6,6:12; 2,6,6,6:4;
2,4,8,8:100; 3,3,6,6:6; 3,9,9,9:18;
4,4,4,4:3; 4,4,8,8:8; 8,8,8,8:24.
```
Counts include repeated realizations at larger base m. The proof is uniform for arbitrary m and does not depend on that finite census.

## Structural junctions

- [Named coset packet locks](https://github.com/eliottcassidy2000/math/commit/a7bd8ca4ed21c3035fe4ac301634b1c908043f4c): restriction to a physical coset changes the true orbit order, unlike a global marginal count. Here restriction to a good parity or residue class drives the classification.
- [Coarse prime-menu union cover](https://github.com/eliottcassidy2000/each-problem/blob/41c6f954271ba69733c784fdc2b48459566e2a6d/gilbreath/reusable-short-prime-menu-for-coarse-meshes.md): the resource bound forbids a union after taking named incidences. The small-order equality patterns here improve the naive sum of marginal fractions.
- [Conditional sieve gate debt](https://github.com/eliottcassidy2000/each-problem/commit/fecc5ab4de86d27a3bfb4f6778bbc1eff8fe7244): a full union need not follow from independent-looking marginals. The indispensable set is the named minimal cover.
- [Earlier S65 detuned-parity theorem](https://github.com/eliottcassidy2000/each-problem/commit/358b65467f368801754d91a748f4e4ae031a73f5) treats two odd tighteners on gcd folds; S67 adds a single arbitrary order. This S67 transfer supplies a different small-arity all-scale classification. The [ternary central-lift ladder](https://github.com/eliottcassidy2000/proven-conjectures/commit/7be63fd101b644c58901c2c49f018e6289be7b40) likewise retains joint named marks even when each marginal is harmless.

Next: prove exclusion of the remaining ≤9-scale order patterns from actual core argmax phases, or characterize five-tightener minimal cover orders.
