# Transfer 2260 — Complete finite Kuratowski obstruction set for odd-cycle conflict graphs

Source: https://github.com/eliottcassidy2000/math/commit/4dc8d17fbb4fcbeed739df50da81895b7c1b3a92 (KPS S2; follows S1 OPEN-Q-106, not a minor-monotonicity claim). Here Ω(T) uses *all* simple directed odd cycles.

## Result
Ω(T) is planar iff T has no induced subtournament from an explicit bank of eight isomorphism types: four on five sites and four on six sites. In fact Ω(T) is planar iff each SCC has order ≤5 and every five-site SCC has exactly four odd directed cycles. In every nonplanar case Ω already contains a K5 subgraph; no independent K3,3-driven minimal obstruction survives.

Proof: different SCCs contribute disjoint conflict graphs. At orders≤4 there are at most two odd cycles. At order5 all odd cycle supports intersect, so Ω is complete and planar exactly up to four odd cycles. A strong tournament on ≥6 vertices contains a directed 6-cycle: start with a triangle, extend any directed cycle C of length l<n. If an outside vertex is mixed to C, insert it into a consecutive edge. If none is mixed, partition outside into vertices dominating C (U) and dominated by C (V). Strongness forces both nonempty and an edge V→U (otherwise U dominates the whole complement). Replace one vertex of C by the two endpoints of this edge, following the remaining l−1 vertices in their consecutive cyclic order. The result has l+1 vertices and is directed. In particular the induced six-vertex support of a 6-cycle is strong.

Exact census: all 22,320 labeled strong tournaments of order6 contain a clique of five odd cycles in Ω. The proof's finite base enumerates every one of 2^15 boards, searches directed odd cycles, and finds a K5; no inference from mere counts is used. Therefore every SCC of size≥6 forces nonplanarity. For minimal obstructions, all proper induced subgraphs are planar iff all single-deletion cards planar by heredity. Among n5 strong boards four classes are nonplanar (304 labelings); among n6 strong boards exactly four minimally nonplanar classes (2,880 labelings). No order≥7 can be minimal because a strong induced six-card already fails. Non-strong minimal obstructions are impossible by SCC decomposition.

## Explicit masks and census
Each mask gives the outgoing vertices of the indexed site, bit j denoting vertex j.
Five-site:
- [24,1,3,6,14] (5 odd cycles; 120 labelings)
- [16,9,3,5,14] (7;40)
- [18,8,3,5,14] (6;120)
- [24,17,3,6,12] (7;24)
Six-site:
- [32,1,3,7,15,30] (8 odd cycles;720)
- [36,1,2,7,15,30] (7;720)
- [44,1,2,6,15,30] (7;720)
- [38,8,2,5,15,30] (6;720).

Exact replay pseudocode:
```
for orientation x in [0,2^binom(n,2)):
  construct outmasks in lexicographic pair order; bit1 orients i→j
  test reachability from vertex 0 in graph and converse
  if not strong: continue
  C = list of masks of directed simple odd cycles
  for each start i: DFS on unused vertices >i, record mask whenever
      current last vertex sends arc to i and odd length>=3
  # retain repeated masks: distinct cyclic orientations are distinct cycles
  clique(C,k):
      if k==0: return True
      for each index i with enough remaining items:
          if clique([b for b in C[i+1:] if b&C[i]!=0], k-1): return True
      return False
  check clique(C,5) on every n6 strong board
  if (n==5 and len(C)>=5) or
     (n==6 and every i has sum(1 for D in C if not D&(1<<i))<=4):
        canonical=min(orientation integer over all n! relabelings)
        record canonical and multiplicity
```
Counts: n4 strong24, none with K5; n5 strong544, odd cycle histogram {4:240,5:120,6:120,7:64}, 304 K5; n6 strong22320, every one K5; n6 minimal canonical codes 16,18,22,83. n5 canonical codes 12,40,41,76. All exact finite enumeration; all-order reduction is the cycle extension argument, not sample-based. This settles archive OPEN-Q-106 by finite forbidden **induced tournaments**, not Robertson–Seymour minor theory. The two distinct SCC orders 5 and 6 are a real structural cutoff.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/ccd1c37b9b31a9ca106f2bcfa5d2d01db7aa6064 — boxeph-2026-07-17-S60: close-out -- LEM-031 the factorization law (frame-law character spectrum factorizes; two exact vanishings; the last open = a finite list of character-mass pr
- https://github.com/eliottcassidy2000/math/commit/a297ac67f0e847390666a948b767664293825839 — opus-2026-03-24-S305: session close — hypotenuse, waggly, Euler product
- https://github.com/eliottcassidy2000/math/commit/45ed1ca5fd8324ebcdd4b3a31d69c9192aad8252 — klein-2026-07-09-S215: (PC) run (HYP-5790) -- VERIFIED SUB-POISSONIAN (ratios 0.96-1.00, eps <= 0, all 8 killers both banks, delta = 1/29); Bernstein step verified 4-20x slack => T
The gcd-class factorization suggests literal decomposition; hypotenuse/waggly Euler-product distinctions warn against counting disconnected cycles as one; the sub-Poisson finite kill-bank motivates explicit certified obstruction types rather than an asymptotic assertion.
