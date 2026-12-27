# Transfer 2037 — triangular-lattice bootstrap is a graph-only exclusion for dense unit-distance graphs

Archive https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L56531 (S614). Attribution update: Alexeev–Mixon–Parshall's primary paper https://arxiv.org/abs/2412.11914 gives exact values through 21 and range 60–61 at 22 (not Alexeev–Tikhonov). The September 2026 certificate-first project https://artwaste.land/strata/the-sixty-first-distance/ reports u(22)=60 by a canonical augmentation run and four final obstructions, followed by 23 and 24; it explicitly states these later results are not externally refereed. The reported census is not independently replayed here. The new exclusion below applies whether one uses the original upper bound or the later project result.

## Lattice closure lemma

Let Λ be a unit triangular lattice (complex integers Z+Z exp(iπ/3)). Any two distinct lattice sites have only lattice common unit-neighbors. For if they share a unit neighbor their separation is ≤2; their squared separation is a positive integer of form a²+ab+b²≤4, so it is 1,3,or4 (2 is impossible modulo3). For each length the unit circle intersections at lattice sites are explicit: after translation, rotation or reflection, the center difference is a unit, a sum of two unit vectors with 60° included angle, or twice a unit vector, respectively. The first case has the two usual equilateral apices, the second the two summands, and the third the midpoint; all lattice. To check the enumeration, solve a²+ab+b²≤4 by |a|,|b|≤2 and list the norm 1,3,4 vectors, which form one dihedral orbit each.

In a graph known to be unit-distance, start from any edge and iteratively mark every vertex adjacent to at least two already marked vertices. Every marked vertex necessarily belongs to the same translated/rotated triangular lattice in EVERY embedding, by induction. Start with an edge rather than a triangle. This is a purely graph-readable bootstrap certificate: a graph with a spanning such ordering is lattice-constrained, not merely one that admits a lattice embedding.

More generally, for the saturated closure of size k in an n-site graph, every remaining vertex is adjacent to at most one marked vertex. The internal marked graph is the contact graph of separated lattice sites, so Harborth's planar contact bound is h(k)=floor(3k−sqrt(12k−3)); see the established theorem quoted in Bezdek's original paper https://link.springer.com/content/pdf/10.1007%2Fs00454-012-9405-9.pdf. Hence

    |E| ≤ h(k)+(n−k)+u(n−k).

The same inequality holds for the set of ALL points in any one triangular lattice coset, since any outside point with two contacts to that coset would belong to it. This is a certificate with no numerical embedding tolerance.

At n22 the right side for k=9 is 59 and is ≤59 for every k=9,...,22, using the published AMP exact u values up to13 (for smaller k use those up to20). Thus *every edge-seeded 2-neighbor closure in any 22-site unit-distance graph with at least 60 edges has size at most eight*. Likewise any triangular lattice coset contains at most eight of its sites, regardless of connectivity. This structural pruning rule applies to all hypothetical 61-edge candidates and to actual 60-edge extrema. Exact table (k,h(k),outside size,u(outside),bound):

```json
[[2,1,20,54,75],[3,3,19,50,72],[4,5,18,46,69],[5,7,17,43,67],[6,9,16,41,66],[7,12,15,37,64],[8,14,14,33,61],[9,16,13,30,59],[10,19,12,27,58],[11,21,11,23,55],[12,24,10,20,54],[13,26,9,18,53],[14,29,8,14,51],[15,31,7,12,50],[16,34,6,9,49],[17,36,5,7,48],[18,39,4,5,48],[19,42,3,3,48],[20,44,2,1,47],[21,47,1,0,48],[22,49,0,0,49]]
```

This is not an independent proof of u(22)=60 (the project report gives that separately), and it does not rule out nonlattice algebraic embeddings. It supplies a graph-only early rejection gate before the expensive number-field embedder. At degree ≥3, every hypothetical new contact center can also be listed without square roots by solving the two linear bisector equations through three noncollinear anchors and checking radius1; every true unit circle has no collinear triple, so this finite center atlas is complete over the field of a fixed old embedding.

## Lateral sources
- https://github.com/eliottcassidy2000/math/commit/06c3b6a5ab76114021cc6949c859e2867dba9fa7 — klein-2026-07-13-S276: van der Corput O(k) bound CONFIRMED — Error·w ≤ 0.61·R(E',w) ≤ 0.61(k−1), Σe'-independent (resonance sum caps each offset at O(1) via Denjoy-Koksma + coupling); closes k=8 tail (peel w=d, Error≤3.66/d, box→d≤38); HYP-6350
- https://github.com/eliottcassidy2000/math/commit/2719ece851ee3d89a3f018b43d7b43ba1fe5a578 — opus-2026-11-09-S88: close-out - letter (THM-5020 word law at every order, THM-5021 tight-colouring automaton, HYP-9590 gap law; audit PASS WITH CORRECTIONS; MISTAKE-745)
- https://github.com/eliottcassidy2000/math/commit/ff54e64a12370d7bdc41f5d0f468ac8c89525381 — klein-2026-07-20-S349: THM-1560 -- the halving dictionary A=(J-I+S)/2 ({-1,0,1} vs {1,1/2,0} = sign vs fraction coordinates, 1/2 dies mod 2); mod-2 collapse principle S==J-I makes every integer polynomial in S constant mod 2 (Pfaffian-oddness = corollary); Redei class is SMALL (hp blind, 4 companions not); asymmetry = the usable rule
