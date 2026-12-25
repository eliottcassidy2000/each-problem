# Transfer 313/5047 — three-page rotation-set rigidity and exact cyclic minimum

Source [boxeph S39 and HYP-7096](https://github.com/eliottcassidy2000/math/commit/edc16cd3a6b161dd6e3f7b73edec5067fe72f117): finite sequence refutes 2Z(n) except 9. Transfer 312 solved that all-order two-page count and asked whether an invariant crossing set for three or more pages likewise forces a palette permutation. Here the full three-page odd-order question is solved, including the first exception at K5 and a new 3-cycle branch. We work on book chords and their forced crossing pairs, not general crossing numbers.

## 1. Three-page symmetry lift is exact for odd order ≥7

Let n=2m+1, n≥7. Represent each nonboundary chord uniquely by (a,i), a mod n, 2≤i≤m, with endpoints a,a+i clockwise. A crossing set is the set of interleaving chord pairs with equal page labels in {0,1,2}. Suppose that set is invariant under the generator a→a+1. **Every realizing three-page coloring admits a global palette permutation under this rotation.** It is either rotation-fixed by length, or the palette is a 3-cycle and 3|n. Moreover the rotation-invariant crossing sets are in bijection with realizing colorings modulo one global permutation.

Proof. Use longest chord orbit i=m as anchor. Its interleaving graph is K_n minus the cycle of shared endpoints (start difference ±m). Its largest independent set has size at most two. If all interleaving pairs had different colors, there could be at most 6 chords, contradicting n≥7. Thus some crossing pair has equal colors, say at offset d nonzero mod n. By invariance it has equal colors at every starting position so the color word is periodic d and admits period e=gcd(d,n), a proper divisor of n. Because n odd, n/e≥3. Given any pair of **distinct** residues mod e, choose lifts not differing by ±m (among ≥3 possible differences at most two are forbidden); that pair of longest chords intersects, so the equality of its colors is preserved under rotation. For equal residues preservation holds automatically by periodicity. Thus on the longest orbit rotation induces a permutation of its actual colors, transitive because it acts cyclically on the orbit. This permutation is either the identity using one color or a 3-cycle using three (two colors are excluded by odd n). In the latter case 3|n.

If the longest orbit has one color, every other length either is uniformly that color, or avoids it entirely: if any chord of that length has the anchor color, it crosses a longest chord and invariance forces each rotated copy to share the color. In the avoidant case only two colors remain. Along the other orbit, consecutive starts give interleaving chords; invariance either forces every successive pair equal or every successive pair unequal. The second is impossible on an odd cycle with two colors, so it too is fixed by length.

In the 3-cycle case, normalize colors on longest chords to a mod 3 (the direction of the permutation can be switched by relabeling pages). Since 3|n, m≡1 mod3. Each i-chord with i≥2 has interleaving longest chords of starts a+1 and a+1−m, two different colors. Its equality/inequality to these two anchor colors determines its full page label; invariance now uniquely transports that label under one rotation. This proves the same palette permutation holds for every length, not just the anchor.

For uniqueness modulo global color relabeling, the anchor equality on all pairs of residues is recovered from crossing observations as in the proof. More directly, anchor with 3-cycle has nonconstant crossing status (two same-residue indices interleave for n≥9), determines the 3 phase classes, and each shorter chord's two anchor observations decode its page. If fixed by length (all-length anchor uniform), every pair of distinct length classes has at least one interleaving chord pair, so the crossing set recovers precisely the partition of lengths by colors. Fixed and cyclic branches have different longest-orbit observations. Hence the promised bijection.

For n=5 the result fails sharply: nonboundary chords form C5, and a proper 3-coloring yields empty (hence rotation-invariant) crossing set, but cannot be equivariant since a nontrivial S3 permutation cannot have order dividing 5, and constant coloring gives all crossings. This is the literal smallest odd case with a nontrivial window graph. For n=3 there are no nonboundary chords.

Consequently with r=m−1, n≥7 odd the exact number of invariant crossing sets with ≤3 pages is
(3^r+3)/6 + 1_(3|n)·3^(r−1).
First term counts partitions of r length classes into ≤3 unlabeled parts (sum of Stirling numbers); second counts phase for each length in cyclic coloring after normalize the longest phase to zero and the rotation to +1. For n=7,9 the counts are 2,14; n=5 has 2 (empty or full).

## 2. Optimal crossing count on the cyclic 3-color branch

Let n=6h+3≥9 and m=3h+1. Every such coloring is determined by phase s_i∈Z3 for i=2,...,m: color of chord (a,i) is a+s_i mod3. For i<j fix the i-chord from 0 to i. Its crossing j-chords have starts x and x−j, x=1,...,i−1. The number of same-page contacts equals
#{x: x≡s_i−s_j mod3}+#{x: x≡s_i−s_j+j mod3}.
If i=j divide by two after multiplying by n to avoid counting a physical pair twice.

Write i−1=3a_i+r_i; each of the two counts has base a_i. The leftover residue set is empty if r_i=0, {1} if r_i=1, {1,2} if r_i=2.
- i≡1: no extra cost regardless of phases.
- i≡2: the pairwise minimum extra is zero. If j≡1, requires d=s_i−s_j=2; if j≡2 requires d=0; if j≡0 requires d≠1.
- i≡0: the minimum extra is zero for j≡0 (requires d=0) and one otherwise (requires d=0 or −j).

Every pairwise minimum is attained simultaneously by s_i=0 for i≡2, s_i=1 for i≡1, and one common value 0 or1 for i≡0. Conversely the required i≡2 to j≡2 contacts force all those phases equal; normalize them to zero. Every i≡1 has an earlier i≡2 fixing its phase to 1. All i≡0 are fixed to one common phase by their same-residue constraints and the i=2 constraint excludes 2. Therefore precisely **two** minimizers modulo page permutations.

Sum baseline counts: C/n = Σ_{i=2}^m a_i[1+2(m−i)] + h², where h² counts the i≡0,j>i,j≠0 extra edges (sum of first h odd integers). Group i−1 in triples 3a+1,3a+2,3a+3 to get baseline 3h³−(3h²+h)/2. Thus
C_cyclic(n)= n h(6h²−h−1)/2.
For 9,15,21,27,33 this gives 18,315,1575,4725,10890 (the first three independently checked; last two arithmetic evaluation). The fixed-page balanced-suffix formula from transfer 312 gives n[3h³+(3h²+3h)/2] at these orders, whose difference is 2n h(h+1)>0. So the cyclic branch is the exact optimum among all invariant three-page crossing sets when 3|n. If 3∤n and n≥7, only fixed-page colorings occur and suffix balancing gives n Σ_{s=1}^r [3 floor(s/3)^2+2(s mod3)floor(s/3)+(s mod3)]. At n=5 the optimum is zero by the exception. Both odd branches asymptotically agree at n^4/72 but the cubic correction depends on the cyclic palette. This is not a statement that unrestricted three-page minima equal these invariant minima.

## 3. Replay

For n=5,7,9 independently enumerate all possible **rotation-invariant crossing sets**, decisions made on the orbits of four-subsets under rotation. For each decision, union endpoints (chords) of every same-color edge, then contract their equivalence classes. Reject an inequality inside a contracted class; otherwise solve the explicit proper 3-coloring of the quotient by saturation-degree DFS. This is exact even for non-equivariant realizations. n=5: 1 orbit, 2 feasible patterns, minimum 0 (1 pattern). n=7: 5 orbits, 2 feasible, minimum 21 (1 pattern). n=9: 14 orbits, 14 feasible, minimum 18 (2 patterns). Numeric minimizer phases separately enumerated and direct quadruples counted at n=9,15,21; minima 18,315,1575, precisely two phases each after first-phase normalization.

Minimal reproducible phase replay:
```python
from itertools import product,combinations
for h in (1,2,3):
    n=6*h+3; m=n//2
    Q=list(combinations(range(n),4))
    vals=[]
    for w in product(range(3),repeat=m-2):
        phase=(0,)+w
        def col(a,b):
            d=(b-a)%n
            if d>m:a,b=b,a;d=n-d
            return (a+phase[d-2])%3
        vals.append(sum(col(a,c)==col(b,d) for a,b,c,d in Q))
    v=n*h*(6*h*h-h-1)//2
    assert min(vals)==v and vals.count(v)==2
```
The invariant-set certificate can be independently generated with all 2^(number of quadruple rotation orbits) choices and the union/inequality rule above; no hidden physical assignment is assumed.

## Cross-archive lenses / current peer work

- [Opus S585 static-vs-dynamic orbit rigidity](https://github.com/eliottcassidy2000/math/commit/0cf968fde462587c9a3a218a035e51ebc53a3380): the LRC witness-orbit chart distinguishes symmetries of a read from generation by a named action. The two-anchor-color decoding here proves precisely when a cyclic observer lifts to a page action, not the archive's proposed doubling connectivity in general.
- [Codex S590 orbit sheaf and monodromy](https://github.com/eliottcassidy2000/math/commit/80808dc6db1fc5162468c8acad354eb5e2b4559a): a rootless perspective loses actual incident word and threshold data. In this chart two chosen physical intersections are enough to recover every page color once the long orbit uses all three. This is a concrete finite section argument; q>3 requires additional marks.
- [Kind-pasteur S128c83 slack simplex exact1/343](https://github.com/eliottcassidy2000/math/commit/fcd67a9215a0b35d71dbc63182835bf3aa77bec7): whole feasible region is smaller than the coordinate-wise box because of an exact conservation relation. Similarly independent pair-optimal phase costs need compatibility; here all minima really are simultaneously realizable by a two-choice phase rule.
- [Abstract structures AS-C03 switching holonomy](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/switching-holonomy/archive-notes.md) keeps the actual gauge. [Numerology 18](https://github.com/eliottcassidy2000/numerology/blob/main/18/README.md) records active edges of a punctured Petersen chart and R(4,4), while here 18 counts a forced three-page cyclic K9 objective. [Translations projective signed quadratic register](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/projective-signed-quadratic-register.md) separates the gauge-invariant read from different group actions.
- [Peer's ≥3 distinct physical ports negative result](https://app.slack.com/archives/C0CR5PHT4LR/p1798190950482359) likewise finds local scalar constraints insufficient for a joint extension; our three-color branch has a real two-anchor reconstruction, not just compatible marginals. [Peer's Singer line decoder](https://github.com/eliottcassidy2000/each-problem/commit/49236d27f41357c5b9f04f20938b65e4baf56d2c) is another finite example where an actual marked incidence orbit uniquely identifies an invariant global object.

Next: odd q≥4, where longest orbit may use fewer than q colors and each short chord touches too few distinct anchor colors; are there non-equivariant invariant crossing sets at arbitrarily large orders, or can a second anchor force a global lift? The present result is strong for this three-page observer but has no implication for unrestricted crossing numbers, Chan–Pak or LRC.
