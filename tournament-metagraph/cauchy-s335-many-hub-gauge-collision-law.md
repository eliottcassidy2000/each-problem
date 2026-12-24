# S335 extension: exact second moment and asymptotic collision cost of the many-hub gauge

Source [S335 forest switch chart](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session335_three_slot_forests_pythagorean_addresses_20261114/FOREST_SWITCH_CHART.md) gives the total number of gluings over 2^(t+h−1) switch charts. We retain the exact second moment when t=h+1 nonempty, nonsingleton pieces alternate with h named hubs.

Fix the internal direction of each piece, and independently choose each of its two endpoint incidence bits to every hub uniformly. These are actual disjoint arc pairs because the two endpoints of each piece differ. Other tournament arcs can be set arbitrarily. Fix one binary gauge chart (or choose one uniformly); its incidence bits remain independent fair bits. Let G be the number of alternating gluings that are directed in that chart. Put M=h!(h+1)!.

## Exact law

Each of the M orders requires 2h distinct seam bits, hence E G=M/4^h. For a fixed reference alternating word P let J count directed seams common with a uniform independent alternating order Q. Then
```
E G² = (M²/16^h) E 2^J.
```
All shared actual endpoint arcs agree in direction because singleton pieces are excluded and the earlier/later incidence of a piece uses different endpoints. Thus a pair of orders shares exactly J constraints among 4h prescribed bits. This proves the formula by summing over all ordered pairs, since the distribution of J is the same for every P by named relabelling.

### Exact finite computation
Expand 2^J=Σ_{S⊆E(P)} 1[S⊆E(Q)]. For any S, contract its selected adjacent seams in P, forming blocks whose first/last unit types are PP,HH,PH,HP, with counts p,q,r,u respectively (P=piece,H=hub, not the reference-word label). Since the whole word has one more piece than hub, p=q+1. An alternating arrangement of blocks must interleave the PP and HH blocks, starting and ending with PP in the non-loop sequence. A PH block preserves the required next type P, and an HP block preserves H. There are p windows of each type where such loop blocks can appear (before each corresponding flip, and after the final PP for type H). All blocks are distinguished. Consequently the number of Q containing S is exactly
```
C(S)=p! q! r! u! binom(r+p−1,p−1) binom(u+p−1,p−1).
```
This counts permutation of the flip blocks and ordered placement of labelled loop blocks into their p windows (stars and bars on lengths, then a permutation). Contracting and expanding are inverse because common seams prescribe actual adjacency and directions. Hence with T_h=Σ_S C(S), E 2^J=T_h/M and E G²=M T_h/16^h. At h=2, T=44, so the expected sum of squared gluing multiplicities across the 16 gauge charts is M T/4^h=33. The archived mean support assay alone does not give that second moment.

Finite exact values T_h for h=1,...,8 are
5,44,638,14211,456867,20141406,1169287900,86569991509.
Reproduce by iterating masks of length 2h, splitting the alternating word at every unselected seam, and counting the four endpoint types.

## Asymptotic normalized variance

As h→∞,
```
J => Poisson(2),    E 2^J → e²,
Var(G)/(E G)² → e²−1.
```
Proof by fixed binomial moments plus a uniform summable bound. For an r-edge subset of the reference seams let s be the number of touched pieces and d=r−s the number of pieces touched at BOTH ends. Each double incidence forces two specified hubs to be consecutive in the required order, and these constraints form disjoint directed paths of hubs (inherited from P), with d total constrained adjacencies. A random hub permutation satisfies them with probability 1/(h)_d, by contraction. Given that permutation, each touched piece has a specific slot requirement; if they conflict the event is impossible, otherwise the random piece permutation satisfies them with probability 1/(h+1)_s. Thus P[S⊆E(Q)]≤(e/h)^r using (h)_d≥(h/e)^d and (h+1)_s≥(h/e)^s (the geometric mean of the largest d falling factors is no smaller than that of all factors, and n!≥(n/e)^n).

For fixed r, all but O(h^(r−1)) of the binom(2h,r) subsets use disjoint units. On those subsets d=0, s=r, and a random hub permutation assigns distinct required slots except with probability O(r²/h): a conflict between prescribed slots from distinct hubs requires those two hubs to be adjacent in one specified order. Consequently the subset probability is (1+O_r(1/h))/(h+1)_r. Contributions from exceptional subsets are O_r(1/h) using the previous bound. Therefore E binom(J,r)→2^r/r!. The universal bound E binom(J,r)≤(2e)^r/r! permits dominated convergence in the generating function E(1+t)^J for fixed t (and complex bounded t), yielding exp(2t), hence Poisson convergence and at t=1 the value e². Subtracting the squared mean gives the variance law.

A rigorous corollary by Cauchy–Schwarz: the expected fraction of all gauge charts supporting at least one alternating completion is at least (E G)²/E G²=1/(E 2^J)→e^(−2) as a lower bound, not an asserted limit or a worst-case guarantee. The range of possible support depends on the actual endpoints; no chart-preserving transitive spine restriction was imposed.

Three archive roots: S335 exact gauge conservation and seam permanent, S314 paired-blue two-scale fluctuations, S273 random orbit tilt. Fermat's signed fold second-scale law and Nemenyi's paired Hamilton path variance are complementary shared-constraint phenomena; here the Poisson statistic is shared literal hub seams. No inference to arbitrary Hamiltonian count coverage.
