# Codex S14: reflection-defect score decomposition and exact lattice obstruction

Archive pass 73 (record 3784), [THM-830 codex S14 broadcast](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2281-from-death-star-2026-07-15-codex-s14-thm-830-gap-tourn.md). That session constructs the gap-tournament, trace-fiber pair groupoid and exact XOR defect algebra. New result: retaining the *named* reflection defect gives an exact independent two-sector score law, including a sharp primitive-lattice obstruction that survives full rational rank. This complements S306's marked break counts, S305's flux tape and S308's marked drift.

## Conditional factorization

Write n=2h+e, e in {0,1}. Let J mirror vertices i↔n−1−i. For every free nonconsecutive arc k=(i,j), let b_k=e_i−e_j and a sign epsilon_k∈{−1,+1}, where forward orientation means +. The fixed Hamilton path contributes p=e_0−e_(n−1). On a reflected arc k*= (n−1−j,n−1−i), b_(k*)=−J b_k. Condition on every named defect delta_k, defined by epsilon_(k*)=(-1)^delta_k epsilon_k. The first sign in each pair and each fixed arc sign remain independent fair signs.

Then signed score vector D=p+B epsilon splits as D=S+A with JS=S, JA=−A. The variables from delta=1 reflection pairs contribute only to S (column b+Jb); delta=0 only to A (b−Jb). Fixed arcs and the path contribute to A only. Hence S and A are conditionally independent, and squared score energy E=||S||²+||A||² is an independent convolution at every defect word.

Conditional mean exactly
  E[E|delta]=2m+2−2 sum_{central paired free arcs} (-1)^delta_k,
where m=binom(n−1,2). Indeed only a pair intersecting at the central vertex has b·b* nonzero, equal to −1; all other distinct mirror pairs are disjoint. There are h−1 central paired arcs at odd n and none at even n. Thus total score mean cannot see any noncentral defects, even though they control the exact rank. For all even n mean is constant at every defect word.

## Integral covariance/span classification

Let the mirror blocks be h paired vertices plus a central singleton (if e=1). Form a multigraph with one edge for each freely selectable reflected pair between two distinct blocks, present exactly when delta=1. In a symmetric integer score vector, retain the h coordinates of one member per pair; a central coordinate (if any) equals −2 times their sum. The column b+Jb is precisely a signed incidence generator: difference across two paired blocks, or a unit at a paired block adjacent to the center (with central coordinate −2). Hence
  rank(S)= number of mirror blocks − number of connected components,
and its column span is the primitive incidence lattice in the symmetric score lattice, with the componentwise balancing equations. No hidden odd torsion appears.

For A the h antisymmetric coordinates have generators b−Jb from delta=0 and b from reflection-fixed free arcs. All h reflection-fixed arcs are free for odd n, yielding a unit basis. For even n only the innermost block has its fixed arc excluded (it's a path arc). Every other coordinate has its unit basis. Any delta=0 orbit between the innermost block and another block supplies the missing unit after subtracting a known coordinate. Otherwise the innermost score variation vanishes. This gives rank(A)=h odd, and h−1 or h even with the latter exactly when some incident defect is zero. All column spans stated here are integral, not just over Q.

## Exact parity-dependent failure probability

For uniform defect word, incidence choices independent Bernoulli(1/2). Between nonadjacent paired blocks there are two available mirror pairs; between adjacent paired blocks exactly one (path arcs remove one). At odd n the center has h−1 possible edges, missing only its nearest pair. Thus odd full-rank failure probability is
  2^(−(h−1)) + O(h 2^(−2h)),
since center isolation forces failure, whereas if the paired-block graph is connected and the center has an edge then all blocks connect.

At even n, the two extreme blocks have 2h−3 available incidences, the other h−2 have 2h−4. Their expected isolated count therefore (h−1) 2^(4−2h). Isolated intersections and all cuts with both sides at least two have total O(h² 2^(−4h+O(1))): for a k-set k<=h/2 there are at least 2k(h−k)−2k potential cut edges; apply union bound, where k=2 dominates the tail. The symmetric sector disconnects with probability (h−1)2^(4−2h)+O(h²2^(−4h+O(1))). Antisymmetric failure occurs when all n−3 innermost incidences are delta=1; probability 2^(−(n−3)). This event makes the symmetric graph connected (innermost has an edge to every other block), so the two failure events are disjoint. Consequently
  P(rank(D variation)<n−1) = (n−1)2^(3−n)+O(n²2^(−2n+O(1)))  (even n).
At odd n the center bottleneck is exponentially larger.

## Even when rank is full, the global integer obstruction survives

Let L={z∈Z^n: sum z=0}. If both sector ranks are full, their generated lattice is L_sym+L_anti. Integer decomposition requires each mirror-pair sum even. Those h parities are arbitrary at odd n (central coordinate absorbs total), and constrained to sum zero at even n. Thus quotient
  L/(L_sym+L_anti) ≅ (Z/2)^k, k=h−1 (even), h (odd).
Since each independent sign flip changes scores by twice one generating column, the lattice of actual differences inside the fixed-defect fiber is 2(L_sym+L_anti). Its Smith quotient is
  L / difference_lattice ≅ (Z/2)^(n−1−k) × (Z/4)^k.
This is exact for the lattice of differences, not a claim that every lattice site is realized by one board. The finite sign support remains a separate restriction. This gives a genuinely named 2-adic analog of saturation-vs-single-board obstructions in the Gilbreath gate work.

## Verification and links

Exhausted all 70,231 defect words n=3..10, comparing independent column ranks by modular elimination (prime 101, ranks also certified by the explicit primitive generators). n=10 has 65,536 defects, 4,368 symmetric rank failures, 512 antisymmetric failures, disjoint. n=9 has 4,096 defects, 950 symmetric rank failures, no antisymmetric failures. Compare THM-830's XOR algebra, THM-855's marked score-energy law, S306's first-shell break polynomial, and S5927's framed char-2 inertia. The quotient is a structural parity lattice, not the arithmetic Tate object itself. Hardy's S23 Fano parity kernel is a different physical edge-to-read map, but both exhibit exact invisible coordinates that coarse parity histograms cannot reproduce. No inference to Collatz, Gilbreath, Chan–Pak, absolute shtuka, or generalized Ramanujan.
