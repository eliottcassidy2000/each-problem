# Deficit-four centers have effective order cutoff 66

Chronological entry 4837 S15: [deficit-two archive](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/deficit_two_centers_20261020). Crucial correction to the preceding S48 historical open question: S15 already proves D(z)=z^4 by 2,121,984 complete normalized frame certificates and two audits. The mixed-leaf series z^4/(1-z²-z⁶) follows, and no new pendant classification is claimed. New question: the next strong center deficit Delta=4. Roots S15 half-supported even permutations, S47 exact named directed-chain conservation, S48 mirror SCC divisor factorization; peer Shannon's one-ear strong core theorem suggests exploiting a finite local extension rather than enumerating all large boards.

## Theorem
Every strong self-converse tournament with Delta=tc-bm<=4 has order <=66. In fact if n>=12 then vertex connectivity is at most6. This is a finite reduction, not the determination of the deficit-four polynomial.

### Four-word local witness (finite-exact)
Every strong tournament on eight vertices contains a seven-vertex induced subset with four Hamilton words having the same last vertex v, and each pair's relative permutation of the first six positions has even order. The seven-subset need not itself be strong.
Complete reproducible finite search:
1. Generate representatives of all tournaments through order7 by adding one vertex with all 2^(n-1) possible incidence words to the previous representatives and canonicalizing. Use sorted outdegree groups and within-group permutations: choose least integer adjacency mask (bit index of i<j in lex order, bit1 when i->j). This covers all types by deletion induction.
2. For each strong order7 class generate all Hamilton words by directed path DFS. Group by last vertex. In each group join words when their relative permutation has an even cycle (equivalent to even order). Search for a clique of size4. Among 456 classes there are 353 strong classes, of which 346 pass. The seven canonical misses are masks 524296,20482,16386,790786,231558,528386,524424.
3. Every strong order8 tournament contains a strong induced order7 tournament (Moon vertex-pancyclicity, as in the source archive). If that has the witness we are done. Otherwise it is an extension of one of these seven named masks. For each of 7*128 extensions, discard nonstrong by forward/backward reachability. For every one of the 882 strong extensions, delete each of the eight possible vertices and apply the exact same terminal-word clique4 test; every extension succeeds. No isomorphism pruning at this last step. No strong8 exhaustive census needed. This proves the local witness by complete finite certificates.
As smaller hostile controls, among all 22,320 strong labelled n6 boards, 13,200 have clique4 on a fixed-last six-word and 9,120 fail. All 9,120 are also 3-colorable in every terminal-word comparison graph. This explains why a naive order-six upgrade of S15 fails.

### Connectivity
Let T be strong self-converse, n>=12, kappa(T)>=7. Moon gives strong induced order8; find the seven-set above, S its first six vertices and v terminal. Since removing six vertices leaves a strong tournament, T-S has a Hamilton cycle and hence Hamilton word beginning v. Append its suffix to each of the four prefixes. Pairwise relative permutations have even order and support in the first six positions, disjoint from the positional-reflected last six because n>=12.

For completeness S15's comparison lemma: an even-order permutation q supported disjointly from r_P(supp q) cannot relate two blue words, equal path orbits, or paired black orbits. In the blue or paired cases a product of anti-automorphisms gives an automorphism equal to a product of two disjoint conjugate permutations of even order, impossible in a tournament; equal path orbits would itself make q an even-order automorphism. Thus among four words at most one blue, and at least three other distinct and not converse-paired black orbits. Each contributes a distinct paired partner, so Delta>=6, contradiction. More generally any graph of such comparisons has chromatic number <=1+Delta/2 by coloring blue one color and each black pair another. That turns future prefix searches into chromatic as well as clique certificates.

### Global cutoff
Choose any Hamilton cycle, R successor, m=|Aut(T) intersect <R>|, q=n/m, m odd. The q rotation-cut orbits are distinct presentations. Among these, at most gcd(q,2) are blue: for two blue cuts at positions i,j the product of their anti-reversals is R^(2(i-j)), so q divides 2(i-j). Consequently q<=Delta+gcd(q,2)<=6 (odd q<=5). Every R^q orbit is a regular m-cycle vertex orbit, with directed perfect-match links along consecutive orbit shores. The archive's S15 connectivity argument gives kappa>=ceil(m/2) if q>=2 and kappa>=ceil(m/3) if q=1. Hence n>=12 and deficit<=4 imply m<=12, so m<=11 (odd) for q>=2, and n=qm<=66. For q=1, n<=18, in fact <=17 odd. Orders below12 are already within66. For unsettled n>=12 a necessary candidate list is q=2,3,4,5,6, odd m<=11, qm>=12, plus odd n=13,15,17 in q1. No claim all these candidates occur.

### Replay pseudocode
```
reps={one_vertex}
for n in 2..7:
  reps={canonical(add_vertex(T,b)) for T in reps for b in [0,2^(n-1))}
bad=[]
for T in reps:
  if strong(T) and not terminal_clique4(T): bad.append(T)
assert length(bad)==7
for T in bad:
  for b in [0,128):
    U=add_vertex(T,b)
    if strong(U):
      assert any(terminal_clique4(U-v) for v in U)
terminal_clique4(T):
  generate all directed Hamilton words by DFS
  for each common terminal v:
    for each 4-subset of words ending v:
      if every relative permutation has an even cycle: return true
  return false
```
Finite enumeration of bad7 extensions was replayed independently via path DFS and direct induced-subset reindexing; all 882 pass. Strong labeled six-board check gives the stated hostile. Use the original audited [Moon theorem source](https://doi.org/10.4153/CMB-1966-038-7) for cycle extension (Theorem 1). The result reduces the next center problem to a bounded set of rotation frames, but sweeping them is outstanding. No claim the finite cutoff implies unrestricted A000568, black connectivity or Moore existence.
