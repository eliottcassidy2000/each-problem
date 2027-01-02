# HN §20: joint shade witnesses and the exact weak-order SCC test

Source: [pinned HN PDF](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/paper.pdf), complete §20 and opening §21, layout lines 5492–5780. PDF SHA-256 94b692e32940f7e57da8c3af112f0c4b61b4dee55017efe703f54351376d7c75; layout text SHA-256 e419513b1fbd26ce4beeb09367242c57d615a14c3c5a45efb0eaf8be4eb72a46. Visually inspected Figure 14 on page 111 (two rhombi/parallelogram squares sharing the actual active edge, common Y direction on both sides, varying Z). Also read [sheets.rs:185–300](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/build/verification/sheets.rs#L185-L300), specifically actual span/shade/prepare. No solver or full Rust replay.

## Source mechanism

The Sheet carries a single profile and a list of Staffs marked with six Labels in slots, with a parallel performance. The profile's mark multiplicity is at most two; presence and double presence are distinct, and (20) moves marks via symmetric difference then restores the second occurrence. The press operation reads mark and diagonal support via (potentially different) walks; at most 14 bits for D and 30 for P. The pair table merges frames over stabilizers and the Shadow of an active edge transfers Y to the other endpoint. The shade check requires ONE far-side pipe w for Y, but for each mark independently selects z, l, comparison h and a compatible far-side pipe. See code lines 205–248. This is a sound necessary local filter; neither that code nor the following proposal equates it with a global physical realization. The next Section 21 explicitly remembers profile-selected Voices and Ports separately from the union of pair tables.

## A general weak-order realization theorem

Let n named events have unknown real phases x_i. For every pair i<j supply a nonempty allowed comparison set C_ij subset of {<,=,>}, with converse labels for the reverse pair. Form a directed graph of forced weak inequalities: put i→j iff > is forbidden, and j→i iff < is forbidden. (No edge is required for a wholly unrestricted pair.) This finite system has a solution iff every pair in the same strongly connected component admits "=".

Necessity: along an edge x_i≤x_j. Mutual reachability forces equality. Sufficiency: topologically order the SCC quotient, give each component a distinct increasing real phase, constant inside it. Every forced weak direction is respected. On distinct components the strict order is allowed: if the chosen direction were forbidden, the reverse weak edge would contradict the topological order. On equal components equality is admitted by the test. Thus one SCC computation and one pair check, O(n²) for dense tables, replaces enumeration of all ordered partitions. The theorem also allows a fixed set of absolute ordinal anchors by including them as vertices and prescribing their comparisons; any order of distinct anchored classes admits real phases in the intervals between them when those intervals are nonempty. This is an exact consistency test for order-only data, not metric geometry or cyclic event timing. For the source the phases are relative to a common sweep/clock, with the slot kept separately, so no cyclic order ambiguity is being silently resolved.

A strict abstract obstruction: three named events have C_ab={<,=}, C_bc={<,=}, C_ac={>}. All individual domains nonempty and every two comparisons can be satisfied; all three cannot. Equivalently a≤b≤c<a. For larger banks n successive weak inequalities plus a reversed strict one give obstructions requiring all n named pair constraints. Thus pairwise nonempty comparisons and even bounded smaller subbanks cannot replace joint consistency in this abstract register.

## Stronger sound shade filter

Fix a mark-level test for (y,x,k). Choose one actual candidate w in its Shadow. For every mark select enough literal occurrence witnesses (one or two according to the profile's multiplicity); count an occurrence already at Y only once, and at X if explicitly identified. Each selected occurrence carries the near-side Label z, its slot, a comparison l with X from the current Relation, and a chosen far-side pipe in f(z,l). For a twice-mark the two designated directions must differ. Two DIFFERENT marks are allowed to select the same actual direction, if their labels and far pipes coincide. For each pair of selected witnesses (including anchors X,Y), intersect the permitted phase comparisons according to current Relation at u and the valid pair table at v, using the source's gap formula and consistent frame; for X one may use the actual reverse pivot when additionally enforcing far pairs. Only enforce equality at same slot if actual near and far pipe data are identical; forbid same angle for a twice-mark's two occurrences. Computing the allowed set per pair includes the known comparisons to X and the direction-nonzero test of Lemma 20.4 wherever required. All these are finite tests. Because z and q_z are chosen, pair domains are now plain subsets of {<,=,>}. The SCC theorem solves the comparison part exactly without branching on all phase permutations. If no choices survive, delete the pair and its converse.

**Soundness**: at an actual carrying Sheet, use the actual common far pipe at Y and actual occurrences of all marks at u. Shadow supplies a corresponding far pipe for each selected direction under the same positive frame. The actual Relation and valid pair table contain all their comparisons. Physical distinctness for each twice-mark is guaranteed by the Sheet invariant. Their actual phases solve the finite system, so by the theorem no carrying pair can be removed at the first supposed loss of support. This recovers Lemma 20.4's direction and strengthens only its necessary filter. It is more expensive to choose witnesses and no claim is made that a fixed witness bank is always jointly realizable geometrically, that the filter has been integrated into the Rust source, or that a new SAT or plane theorem follows.

## Exact small-domain census

All nonempty allowed subsets per pair, compared with direct enumeration of weak orders:
n=2: 7 banks, 0 infeasible.
n=3: 343 banks, 41 infeasible (13 weak orders).
n=4: 117649 banks, 46395 infeasible (75 weak orders).
Total 117999 banks, every classification matched. Reproducible standard-library Python:

```python
import itertools as it
def edges(n):return list(it.combinations(range(n),2))
def scc(n,mask):
 E=edges(n); reach=[1<<i for i in range(n)]
 for (i,j),M in zip(E,mask):
  if not M&4:reach[i]|=1<<j
  if not M&1:reach[j]|=1<<i
 for k in range(n):
  for i in range(n):
   if reach[i]>>k&1:reach[i]|=reach[k]
 return all(M&2 or not (reach[i]>>j&1 and reach[j]>>i&1) for (i,j),M in zip(E,mask))
def weak_orders(n):
 E=edges(n); S=set()
 for x in it.product(range(n),repeat=n):
  S.add(tuple(1 if x[i]<x[j] else 2 if x[i]==x[j] else 4 for i,j in E))
 return S
for n in (2,3,4):
 S=weak_orders(n);tot=0;bad=0
 for M in it.product(range(1,8),repeat=len(edges(n))):
  x=scc(n,M);y=any(all(a&b for a,b in zip(M,R)) for R in S)
  assert x==y
  tot+=1;bad+=not x
 print(n,len(S),tot,bad)
```

The archived [common-endpoint min-plus proof](https://github.com/eliottcassidy2000/math/commit/01643ab0c6f485f3711262accfd87d7c5be32257) retains a per-state vector rather than treating a single average as a witness; [hidden cycle lifts](https://github.com/eliottcassidy2000/math/commit/bb20cadff37ffcf466508ee2c082514169c63b05) separates local defects from global lifts; [full bad-indicator span](https://github.com/eliottcassidy2000/math/commit/fcbab37127c5d3e2469ebd12d5738eca618a7633) refutes a scalar/low-dimensional extrapolation. In the present exact comparison problem the obstruction is a forced equality component containing a forbidden equality, not the count of suspect marks. Ramanujan's actual local Harp geometric permission can disappear after an isolated seam step; this fixed-choice SCC consistency is therefore not asserted as a monotone physical transition rule.
