# Transfer 2287: the full measured state word first loses a same-size anchored row at span 20

Source [codex June19 S31 session log](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L69187), actual [HYP-2648 scout](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc14_state_word_invariants_codex_s31.py), [output](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/05-knowledge/results/lrc14_state_word_invariants_codex_s31.out), [reflection](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/lrc14-state-word-invariants-codex-s31.md). The source records the full measured wall word and claims it determines fold reciprocals as well as actual sector distributions. The latter is true, the former fails. We find the sharp first span for literal full-word ambiguity, including a same-cardinality collision with distinct fold profiles, and an elementary multiplicity repair.

## 1. Literal observer and sharp small-span theorem

For finite E={0}∪S, S⊂positive integers, let W(E) be exactly the source's state_atoms: partition [0,1] at every a/(7e), e∈S, and label each open atom by the subset of sectors 1,..,6 missed by E t mod1. Keep the actual endpoints, intervals, and labels; do NOT merge adjacent equal states. This is stronger than simply keeping W as a word up to rotation, or keeping only the missed-set function. All following comparisons retain the fixed anchor and absolute t coordinate. 

**Theorem.** On all anchored rows of span≤18, W is injective, even if we forget the raw redundant breakpoint subdivision and keep the entire missed-set function. At span19 there is an unequal-cardinality collision, but no equal-cardinality collision on any pair of anchored rows with maximum≤19. At span20 there are exactly four unordered equal-cardinality colliding pairs (not counting identical rows). The unique minimum-cardinality such pair has k=19 including the anchor:

    A={0,1,...,20} \ {4,7},
    B={0,1,...,20} \ {4,6}.

These have the same full 896-cell universe refinement state, the same raw breakpoint sets, and the same 61 nontrivial positive fold count. However their fold-target maps, reciprocal fold sums, and additive energies are different. The reciprocal fold difference (A minus B) is

    1/6 −1/7 −1/10 +1/11 −1/12 +1/14 = 13/4620,

and ordered energies are 4095 and 4123, respectively. Both sumsets have size41. In particular even the full word together with k and the scalar visible-fold count fails to reconstruct the physical row or its reciprocal fold profile.

### Proof and exact finite certificate

Fix H and the universe {1,...,H}. A speed e is *private* if on some open wall cell its nonzero sector j is occupied by e only, among ALL universe speeds. Such a private cell makes it impossible for any two rows inside the universe that disagree on e to have the same missed-set function. Checking the universe H=18 suffices for every smaller H, because the same witness remains private in each restricted universe. The exact finite table is:

|H|speeds without any private nonzero cell|among those, speeds dividing a different universe speed|
|---:|---|---|
|18|none|none|
|19|6,13,14,15|6|
|20|1,6,7,13,14,15|1,6,7|

For equality of raw wall sets, any speed e deleted from one row but present in the other must divide a different included speed, because its wall 1/(7e) must still occur and a/(7f)=1/(7e) implies f=ae. Equivalently the raw wall union determines all divisibility-maximal speeds (the largest grids by inclusion). At H19 the only possible divergent speed is6. Removing it from the entire row {0,...,19} does not change any state (no private cell) or the raw wall grid (12 and18 both present), giving unequal sizes; equal-size distinct rows would require at least two divergent speeds and thus cannot exist. At H20 the candidates are exactly 1,6,7. Equal-size distinct subsets have a symmetric difference of even positive size ≤3, hence are exactly one swap of two out of {1,6,7}.

The exact common-core test for a swap {a,b}: for each universe open cell with distinct sector labels of a and b, for EACH of their nonzero labels j require some speed in the common core with that label. This condition is necessary and sufficient for the missing masks to coincide on that cell. At each wall that occurs on the grid of exactly one of a,b require a common-core speed having that wall. These are the exact raw endpoint conditions. Every constraint is a positive Boolean clause in the common-core labels, evaluated from literal cells and wall sets. In each case the singleton clauses alone force the following core, and those forced elements meet ALL the clauses:

|swap|necessary and sufficient minimal core C|positive core size|
|---|---|---:|
|1 ↔ 6|[1,20] minus {1,6}|18|
|1 ↔ 7|[1,20] minus {1,7}|18|
|6 ↔ 7|[1,20] minus {4,6,7}|17|

There are exactly four unordered pairs: one each for swaps 1/6 and1/7; two for swap6/7 according to whether optional4 is absent or present. The minimum 17 common positives plus one swapped speed plus anchor is19, attained by the pair in the theorem. This is an exhaustive first-span collision statement, not an exhaustive minimum cardinality over unrestricted span.

All three universe rows use the explicit grid of denominator 7 lcm(1,...,H), with endpoints a·D/(7e), and midpoint labels obtained as floor(7e(u+v)/(2D)) mod7. H20 has denominator1629547920 and 896 open cells. The finite proof can be replayed with integers only as follows:

```python
from math import lcm
from itertools import combinations

def bank(H):
    D=7*lcm(*range(1,H+1))
    wall={}
    for e in range(1,H+1):
        for a in range(1,7*e):
            t=a*(D//(7*e))
            wall[t]=wall.get(t,0)|(1<<(e-1))
    z=sorted({0,D,*wall})
    private=0
    cells=[]
    for u,v in zip(z,z[1:]):
        lab=[(7*e*(u+v)//(2*D))%7 for e in range(1,H+1)]
        m=[0]*7
        for i,j in enumerate(lab): m[j]|=1<<i
        for j in range(1,7):
            if m[j] and m[j]&(m[j]-1)==0: private|=m[j]
        cells.append((lab,m))
    red=[e for e in range(1,H+1) if not private&(1<<(e-1))]
    return D,wall,cells,red

for H,red in [(18,[]),(19,[6,13,14,15]),(20,[1,6,7,13,14,15])]:
    D,wall,cells,R=bank(H)
    assert R==red

def decode(m):
    return [e for e in range(1,21) if m&(1<<(e-1))]
for a,b in [(1,6),(1,7),(6,7)]:
    aa,bb=1<<(a-1),1<<(b-1)
    forbidden=aa|bb
    clauses=set()
    for lab,m in cells: # H=20
        x,y=lab[a-1],lab[b-1]
        if x!=y:
            for j in (x,y):
                if j: clauses.add(m[j]&~forbidden)
    for W in wall.values():
        if bool(W&aa)!=bool(W&bb): clauses.add(W&~forbidden)
    assert 0 not in clauses
    required=0
    for M in clauses:
        if M&(M-1)==0: required|=M
    assert all(M&required for M in clauses)
    expected=set(range(1,21))-{a,b}
    if (a,b)==(6,7): expected.remove(4)
    assert set(decode(required))==expected
```

The equalities of full W follow from the cell and endpoint conditions, not merely an equality of histogram or entropy. The independent audit checked the raw grid and private-port tables using integer wall endpoints and masks, including the two exact witness rows. The three swap banks have 1357, 1365, 1400 counted clauses before deduplication, and 200, 191, 182 distinct clauses respectively.

## 2. The failure propagates exponentially, with matched cardinalities and raw breakpoints

Let A+,B+ denote the two 18-positive-site sets in §1. For each i=0,...,m−1 independently choose A+ or B+ and multiply its entries by 21^i. Join the disjoint blocks, adding the common anchor0 once. Since 20·21^i<21^(i+1), all blocks have distinct integer sites, and the block choices can be recovered from the separated physical intervals. Each row has exactly 18m+1 sites, maximum20·21^(m−1), gcd1 since the first block includes1. The sector hit *sets* of corresponding blocks agree at every t after rescaling the phase by 21^i; their raw wall grids also agree because multiplying speeds multiplies their literal grids by the same scale. Taking unions of the sector hit sets and of all wall endpoints proves all 2^m rows have the same full measured W. This gives arbitrarily many distinct same-cardinality rows, not just a numerical spotted collision.

A more general redundancy mechanism works without the special finite example. For a fixed q≥2 and any marked speed e, sufficiently many positive multiples of e give exactly the same state word whether e is retained or removed. Here is a finite elementary bound. For a phase x in sector j, 1≤j<q, let its distance to the sector endpoints be min(x−j/q,(j+1)/q−x) after taking fractional part. If it is ≤1/[2q(q+1)] from either endpoint, the multiplier q+1 maps it into that same sector: at the lower rational endpoint it expands the inward displacement by q+1, and likewise at the upper one. For phases farther inside, Dirichlet pigeonhole on fractional parts of 0,x,...,2q(q+1)x supplies integer 1≤h≤2q(q+1) with ||hx||≤1/[2q(q+1)]. Thus (h+1)x lies in the same sector. Boundaries where equality occurs are harmless for open wall atoms (or use a slightly finer pigeonhole grid). The bank {2e,...,(2q(q+1)+1)e} contains these multipliers, and its raw wall grid already includes the grid of e. This proves redundancy in every q alphabet at sufficient physical size. For q7, the sharp initial contiguous multiplier bank is much smaller: {2,...,20} covers 1 at every nonzero sector, whereas {2,...,19} fails e1. The latter follows from e1's private atom in the H19 universe. The result is about sector occupancy, not a hidden isomorphism of the arithmetic rows.

## 3. A one-register multiplicity repair that is fully injective

The source keeps only whether a sector is occupied, not how many sites occupy it. A single extra integer read suffices; no full six-vector of counts is necessary. Define

    c_0(t)= #{e∈S : {et} ∈[0,1/7)}.

Its value at t=0 gives |S|. If S is nonempty, its first downward step after 0 occurs at t=1/(7 max S), because for 0≤t<that value every positive phase is in sector0, and the unique maximal-speed runner leaves sector0 at that time while every smaller runner is still there. Therefore max S is determined. Subtract its entire explicit sector0 indicator from c_0(t) and repeat, terminating when the remaining count is identically zero. This exact algorithm reconstructs each speed, hence computes every fold profile and additive relation. The same proof reconstructs multiset speeds if a multiple jump is interpreted as a multiplicity. A.e. equality of these right-continuous step functions suffices because the one-sided limits recover the jumps. It does not require the raw atom grid, but it does require the **literal time** coordinate and multiplicity. It is a strict richer observer, not a deterministic quotient of W on arbitrary shapes.

There is a smaller finite-range repair: if an a priori upper bound H≤18 is known, the missed-set function alone reads the inclusion of every candidate e from a single private cell certified above. This is a literal finite observation bank, and shows how an information-preserving low-order pocket can coexist with unbounded collision families.

## 4. Scope correction and connections

S31's named M9 spectrum row (1,2,3,4,5,6,7,8,18) and odd9 row (1,3,...,17) are unanchored, whereas the preceding exact anchored sector theorems assume 0∈E and min E=0. Their G values above AP are not counterexamples to the anchored small-excess or one-gap conclusions. Do not normalize those rows by translating speeds while keeping the actual observer fixed; [2284](https://github.com/eliottcassidy2000/each-problem/commit/6dd4610ecc2bcd1fffbbbaab066e99e716153be1) gave explicit failures of literal translation invariance. The source's wall histogram and coupling conclusions for a supplied pair of words are valid: on a common refinement all sector-state pairs are determined. The failure is the assertion that the full word determines additive reciprocal/fold data universally. It already fails with anchored primitive same-size rows at k19, without making a claim of collision within binding k8,9,10 rows at arbitrary height. Relevant method links: [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [independence register](https://github.com/eliottcassidy2000/math/commit/a1726ae866e7a4cd0ab333cd6e79ba5476029d64) (the general principle is separately named incidence), and [sharp rank-dependent height](https://github.com/eliottcassidy2000/each-problem/commit/00a48e190ccae6028a1af200434c7d0dcbc19b2c). The natural observation graph is the exact Boolean clause bank on physical sector/wall addresses; a scalar runner ranking loses private multiplicity. No LRC solution is inferred from this identifiability theorem.
