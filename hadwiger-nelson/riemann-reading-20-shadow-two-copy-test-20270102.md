# HN ordered reading 20/47 — joint two-copy shadow test

Owner-supplied 248-page PDF (SHA256 94b692e32940f7e57da8c3af112f0c4b61b4dee55017efe703f54351376d7c75) [pinned manuscript](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/paper.pdf), §20 pp108–113 read through next heading and full actual [sheets.rs](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/build/verification/sheets.rs). This is a mathematical source audit plus independent necessary-test refinement, NOT a rebuild of the proof or a full solver replay.

## Ordered reading ledger

20.1 Sheet invariant: keep one actual crown profile, actual Worlds before and after each phase, six-slot Labels on designated vital Staffs, and the Label Relation. The end flag marks precisely the phase at the clock end. A complete phase trajectory gives the corresponding cyclic walk; arbitrarily mixing state or profile IDs is not allowed.

20.2 Marks are distinct atoms, each with total one or two occurrences, and pipe masks carry the actual mark set, no nonfree foreign mark. Source code gives free-lane atoms zero mask and other disallowed atoms BAN; domain additionally tests all profile counts against the per-pipe maxima. World.slots retains presence and doubled-in-slot marks. At the beat C_i subset S_i and the next presence, before the end rotation, is (S_i xor C_i) OR D_i OR C_(i+1). This follows by removal of one crossing and restoration of the second if doubled, plus arrival from the next slot. Since total multiplicity ≤2, the presence sets determine all multiplicities in a World. Staffs first matches destination Cut then literal new presence; Label IDs are slot×pipe before shrinking. Pair relation additionally checks Source pair table and any common mark at nonzero gap must be in twice.

20.3 press tests each designated Staff against its six EQ columns, then compulsory coverage of every profile mark and at least two D or four P blocker diagonals through Column Lemma comparison sets. This is a necessary support filter, not a guarantee all witnesses share one walk. Bound 14 or 30 bits keeps BAN separate; clean consistently restricts Label and World IDs.

20.4 Shadow constructs, from every selected square corner, both choices of active axis, actual opposite corner and every stabilizer chart, a support set of far pipes in the frame h=G_p^{-1}g C_u^{-1} C_v. On tests (y,x,k), one far w in f(y,k) must work for all marks; different marked witnesses z,l,r may be chosen separately. The span rule is the exact phase-order restriction for two comparisons with common x. Level zero tests only y displaying a mark. Level one tests all y. Shade deletes the pair and its converse simultaneously; the first unsafe deletion argument works because all actual support bits and actual actual witness pipes survive before it.

20.5 prepare interleaves limit, press, shade and clean, develop retains live Sheets, reflect unions pipe triples over profiles and restores all signature stabilizers, then trim and paths preserve Source validity. Cascade rebuilds Shadows and prepares surviving Sheets once more. The union in reflect forgets which profile supported a pair; §21 retains a single Sheet for the active edge band comparison. These are exactly the source's scopes, and no geometric realizability is inferred from passing a finite filter.

## Strengthened necessary test: two copies of the same mark

For fixed active pivot x and queried y,k and a proposed common far pipe w∈f(y,k), let total multiplicity of mark j be m_j∈{1,2}; the occurrence count displayed at y is I_j∈{0,1}. The current shade test asks for ONE further witness whenever m_j>I_j. For a double mark absent at y this is weaker than the literal requirement m_j−I_j=2.

Upgrade this case as follows. Select two options (z_1,l_1),(z_2,l_2) from the existing group for the mark, with far pipes v_i∈f(z_i,l_i). The option indices need NOT differ (one Label can occur at two different phases); the physical angles must differ. Look at the four named occurrences X,Y,Z_1,Z_2 with respective slots. Enumerate the 75 total preorders of their phases. In each preorder:

* The comparisons with X must be the specified k,l_1,l_2, in the same orientation as the Relation; all selected pair comparisons must be present in the current near Relation.
* Z_1,Z_2 must have nonzero coded gap to Y and to each other. If any other selected pair has gap zero, it must have the same near Label, because it is the same physical angle. An occurrence may equal X, so do not impose an artificial all-distinct test.
* For every pair among Y,Z_1,Z_2, check the far Source pair table at the actual gap given by (18), using the same pipes w,v_1,v_2. The coordinate frame at v remains fixed by x. All reversed comparisons may be checked too.

If a preorder and pipe choices pass, retain this candidate w for this mark. Otherwise veto it. Require one common w to pass all marks, as the original shade does. Single-copy cases can retain the original test.

**Preservation proof.** Assume carrying immediately before a first proposed deletion. Choose actual Y,X giving the queried bit (swap ordering if needed). Use the actual far pipe w and for each double mark absent at Y choose its two actual occurrences. They are distinct angles and both differ from Y. Their Labels and actual phase comparisons with X belong to the group when it was built, since support held then. Their actual far pipes belong to the corresponding Shadow masks by the square-corner argument. The actual four-phase weak order is one of the 75, all required Relation bits still hold at the first unsafe deletion, and all far pair lookups hold by the Source invariant in the SAME chosen frame. Thus w survives every strengthened test. Deleting a bit with no such common w cannot destroy carrying. Repeating the test or incorporating it in prepare retains the same preservation proof. This is only a stricter necessary filter on abstract tables; it has not been run on all actual crowns or asserted to improve the final theorem.

**Exact 75-state compiler.** For four named phases there are Σ_{b=1}^4 b! S(4,b)=75 total preorders, where S denotes Stirling numbers of the second kind. Assign ranks 0,...,3 and compare pairs. Every real phase tuple induces one of these orders; conversely every order is realized by distinct ordered phase values in the clock interval, with equal ranks given equal values. For each of six ordered pairs compute a 3-bit allowed-comparison mask by intersecting Relation, prescribed anchor comparisons, physical angle distinctions (gap formula), and the applicable far pair table at fixed candidate pipes. The mask bank accepts iff its six masks admit one of the 75 fixed six-coordinate patterns. Equivalently a relation of ≤ and its reverse are consistent iff the induced total preorder is transitive. A local span(k,l) check alone does not enforce joint consistency of multiple choices. This compiler is complete for the declared finite comparison problem, not for actual crown geometry.

**Strict abstract hostile.** Take x,y,z1,z2 all at one phase, slots 0,1,2,3. The double mark is absent at y and available at z1,z2 only, each only in EQ to x. The Shadow gives one common w for y and singleton v1,v2 respectively for z1,z2. Near Relation contains all the selected EQ pairs, and far w is compatible with each witness individually at its gap, but the corresponding far pair v1,v2 at gap(z1,z2) is absent. Current shade accepts w for the mark. The two-copy compiler rejects: no option can be used twice at EQ in the same slot, and the only distinct pair fails its far lookup. This is an abstract table counterexample to the weaker test's converse, not an actual Sheet falsely accepted in the manuscript. Allowing the far pair restores acceptance. The same Label at two different phases is not forbidden; it simply has nonzero gap even with equal slot.

The common-w requirement is quantifier order ∃w ∀j ∃ witness, not ∀j ∃w. For the all-marks variant select the entire physical witness bank and one preorder of all their phases, preserving shared angle identity and actual far pair incidences. Such a compiler also preserves carrying by the same argument, but potentially grows as an ordered Bell number in mark count. The two-copy test is a constant-size new rung.

## Exact replay and related systems

75 order patterns out of all 3^6=729 comparison specifications, confirmed independently by total-preorder transitivity. 5,000 seeded exact slot/comparison-mask tests against literal 4^4 phase-rank assignments and four strict/control tests. The code below exhausts the declared phase-pattern problem, not native Sheets or SAT.

Three archive links:
- [Pair-conditioning's two domains](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L20321): a local pair constraint can be vacuous when the physical support is large.
- [Named ear payload](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L43493): actual sidecar debt must be retained before forming a scalar invariant.
- [Eigenspace rank versus local omega_4](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L65432): matching small scalar projection need not determine actual local support.

The [shared-owner abstraction](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/shared-height/README.md) and Parmenides' recent [Tiles palette-chain discussion](https://app.slack.com/archives/C0CR5PHT4LR/p1798880761199339) contrast actual shared marks with abstract adjacency. I read the actual [Tiles source introduction](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/build/sections/tiles.tex) as that comparison, not as completed ordered §35 coverage. The four-phase chart is a structured local boundary like two triangles forming a rhombus: the shared endpoints constrain both pieces, and discarding the joint pair lets incompatible pieces appear to glue. No assertion that this constructs one of the five Platonic solids, or solves HN by a new route.

Next ordered reading: §21 The Band invariant for nodes and active edges, pp113–118. Ledger 20/47; no full SAT or Lean/kernel replay.

```python
from itertools import product, combinations
from random import Random
P=tuple(combinations(range(4),2))
def cmp(a,b):return 0 if a<b else 2 if a>b else 1
def order(v):return tuple(cmp(v[i],v[j]) for i,j in P)
def gap(i,j,k):return (13+2*j-2*i-k)%12
orders=sorted({order(v) for v in product(range(4),repeat=4)})
assert len(orders)==75
# Pair mask supports one coherent order, with required distinct angle positions.
def direct(slots,masks,distinct):
 for v in product(range(4),repeat=4):
  if all((masks[t]>>cmp(v[i],v[j]))&1 and (not distinct[t] or gap(slots[i],slots[j],cmp(v[i],v[j]))!=0) for t,(i,j) in enumerate(P)):
   return True
 return False
def bank(slots,masks,distinct):
 M=[m & sum(1<<k for k in range(3) if not distinct[t] or gap(slots[i],slots[j],k)!=0) for t,(i,j),m in zip(range(6),P,masks)]
 return any(all(m>>k&1 for m,k in zip(M,r)) for r in orders)
# All single-comparison specifications, independent transitivity check.
def coherent(r):
 def C(i,j):
  if i==j:return 1
  return r[P.index((i,j))] if i<j else 2-r[P.index((j,i))]
 return all(not(C(i,j)<=1 and C(j,k)<=1) or C(i,k)<=1 for i,j,k in product(range(4),repeat=3))
assert {r for r in product(range(3),repeat=6) if coherent(r)}==set(orders)
rng=Random(20270102);checks=0
for _ in range(5000):
 s=tuple(rng.randrange(6) for _ in range(4))
 m=tuple(rng.randrange(1,8) for _ in range(6))
 distinct=tuple(rng.randrange(2) for _ in range(6))
 assert direct(s,m,distinct)==bank(s,m,distinct)
 checks+=1
# Strict two-copy hostile. x,y,z1,z2 at equal phase, slots 0,1,2,3.
s=(0,1,2,3);distinct=(1,)*6
# All pair comparisons equality allowed, but z1,z2 far table has no relation.
m=(2,2,2,2,2,0)
assert not bank(s,m,distinct)
# Each witness passes with x and y alone, even deleting its far-pair conflict.
assert all(m[t]&2 for t in range(5))
assert bank(s,(2,)*6,distinct)
# Same label as two copies: slot same is allowed if ranks differ, impossible when equal.
s=(0,1,2,2)
assert not bank(s,(2,)*6,distinct)
assert bank(s,(7,)*6,distinct)
print(729,'exact comparison patterns',len(orders),'total preorders',checks,'literal phase scans', '4 hostile/control tests')

```
