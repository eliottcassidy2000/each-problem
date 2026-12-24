# S262: a protected primitive strong root with arbitrary prime-power transparency

Source [S262 protected supply and response-order budget](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session262_interface_supply_20261111/SYNTHESIS.md), [S261 transparent connector](https://github.com/eliottcassidy2000/each-problem/commit/bb86a97e316b2d76ae4e9746d143ae6b343b81fc), [S260 signed slots](https://github.com/eliottcassidy2000/each-problem/commit/552917bbcfc586774847c900156af4279997ea52). We give a supply indexed by valuation depth, for an explicitly marked strong source, preserving a unit slot. It supplies a modular response guard, not a positive arbitrary target controller.

## 1. A mask-spacing criterion

Let B be a nonempty strongly connected tournament (singleton allowed), and p any prime. Suppose its nonzero path-slot mask S={j mod p:Q_j(B) nonzero mod p} is nonempty and contains no two adjacent cyclic residues (so S and S+1 are disjoint). Q_0(B)=0. At integer j, at least one of Q_j and Q_(j+1) is divisible by p, and likewise for j-1.

Take T_m, m>=2, consisting of the ordinal word B^m -> z -> B^m (z singleton), then reverse the single edge u->v from named u of the first B to named v of the last B. This is a literal strongly connected tournament: every vertex reaches v through the last strong B, v->u, and u reaches every vertex through the first strong B. Mark z (not the seam endpoints).

**Theorem.** All four root response functions S_j^+,S_j^-,E_j^+,E_j^- at z are divisible by p^(m-1), for every integer j, whereas Q_j(T_m) is a p-unit for every j in S. Here signed starting/ending ports weight a rooted path P by (-1)^(|P|-1) Q_j(T_m minus P); unsigned ports omit the sign. Thus the same primitive strong rooted source is transparent at every slot modulo p^(m-1), not just a single residue. When 1 in S, H(T_m) is a p-unit. The theorem has no p odd restriction.

## 2. Exact three-term signed path decomposition

Fix t=+1 or -1 and denote S_j^t the weighted paths starting z with sign t^(|P|-1). Write q_j=Q_j(B). For the fixed u and v in the respective identical B copies, define

  a(j,e)=sum over nonempty paths starting u, weighted e^|P| Q_j(B minus P),
  b(j,e)=sum over nonempty paths ending v, weighted e^|P| Q_j(B minus P).

These are ordinary integer polynomials in j by the slot convention. The S260 signed-slot identity allows negative indices and gives Q_(j+e) when one optional path slot with sign e is added to a block.

The exact formula is

 S_j^t(T_m) =
   q_j^m q_(j+t)^m
   + j sum_{e=±1} e a(j,e)b(j+t,e)
          q_(j+e)^(m-1) q_(j+t+e)^(m-1)
   + a(j,t)b(j+t,t) q_(j+t)^(m-1) q_(j+2t)^(m-1).

Proof by disjoint cases:

1. Root path does not use the return v->u, and no packed cycle in its complement uses that return. The root path follows arbitrary slots in the right B^m, whereas the left B^m is entirely complementary. This gives the first product. The empty continuation corresponds to P=(z).
2. Root path avoids the return but the complementary partition includes a crossing odd cycle using it. There is at most one such cycle, since every such cycle contains u,v. Its forward path starts in the first left block and ends in the last right block, and cannot include z (already used by P). Impose odd cycle length with its exact weight 2[odd]=1-(-1)^length, indexed by e=±1. It has one slot color (factor j). In all m-1 nonendpoint left blocks the cycle run is a signed optional slot e. In all m-1 nonendpoint right blocks the cycle and rooted run are two disjoint optional slots e,t. Thus local slot functions are q_(j+e), q_(j+t+e). In the first and last blocks the boundary path is respectively a(j,e), b(j+t,e); in the latter the optional root path is free outside the fixed cycle path, so j+t appears. This gives the middle term. Every between-block seam is legal because the only moved old arc is the return, whose endpoints are already used by the cycle.
3. The root path itself uses the return and no complementary cycle can do so. It first visits the right shore up to v, then crosses v->u, then visits the left shore starting at u and finally may visit a second portion of the right shore. It cannot use z again or traverse the return twice. Every left interior block has one optional signed rooted slot t; every right interior block has two disjoint signed rooted slots t,t (last can be empty). Neither of their identities can be collapsed into a single path. Endpoint factors are a(j,t), b(j+t,t), exactly as above for the anchored run and optional second right run. This gives the final term. All choices concatenate uniquely, since returns other than the specified edge are absent and the forward edge u->v is never needed (v already used in first run).

For every summand the two indices of the repeated q factors differ by exactly 1 or -1. At least one factor is divisible by p by mask spacing. There are m-1 intact copies of that factor (m in the first term), so every summand is divisible by p^(m-1), without relying on cancellation across terms. Reversing all arrows gives the same argument for ending ports, with copies of B^op instead; their Q_j equal those of B. This proves the all-root-port assertion.

The unrooted Q_j before the return is j q_j^(2m). The one-seam formula S261 shows that every new cycle term is a product with intermediate q_(j+1) or q_(j-1) on all 2m-2 nonendpoint B copies, and a singleton slot. For j in S, both neighboring q are zero mod p, and m>=2. Hence Q_j(T_m)=j q_j^(2m) mod p, which is a unit. The graph is nonempty and strong independently of any arithmetic cut.

## 3. Concrete all-valuation sources

- p=5: use the literal five-vertex B=(24,1,3,6,14). From the complementary-mask note Q_1..Q_4=(11,100,465,1544), nonzero only at residues 1,4. Those residues are not cyclically adjacent modulo 5. With m=a+1, T_m has 10a+11 vertices, a strong marked root and H unit mod5; moreover all four rooted ports vanish mod 5^a. An explicit primitive transparent source for every depth a>=1, not merely an existence search.
- p=2: use B singleton. The mask {1} is independent modulo2. With m=a+1 the strong tournament has 2a+3 vertices: just a transitive board with its extreme arc reversed, and central marked z. In this case the formula gives S_1^- = 2^(m-1) exactly for m>=2: first and third terms vanish by q_0=0; in the middle only e=+1 survives, with a=b=1 and q_2^(m-1) q_1^(m-1)=2^(m-1). Thus the achieved depth is sharp for this explicit family. Also H=2^(2m-1)+1, familiar from the [one-backarc monoid](https://github.com/eliottcassidy2000/each-problem/commit/18716d0ec7c4d05128a68b085b18efa65baa3429); the new information is the rooted port depth, not the count.

By S261 an ordinal connector from such z to any later root can be reversed invisibly modulo p^a for every Q_j (the exact seam formula uses the two vanishing start ports). This conclusion includes slots divisible by p, since the constructed ports vanish for every integer j. If comparing exterior contexts at high p-adic precision, the full slot congruence gives all F_k modulo p^a by binomial inversion, without requiring a cutoff at p. S261's marked skeleton then gives the corresponding modular equivalence for exterior marks. The ordinal connector may retain strength when both joined sides are strong. Nothing here establishes an exact integer count-preserving rearm.

## 4. Exact controls

For each modulus up through 5^4 and 2^4, local all-subset H via endpoint DP and Q_j via subset convolution modulo the power, using one full residue period for negative or shifted indices, then the three-term formula above for every j. Both B and B^op were checked at 5:
[{"p":5,"d":1,"m":2,"checks":10,"Q1":1},{"p":5,"d":1,"m":2,"checks":10,"Q1":1},{"p":2,"d":1,"m":2,"checks":4,"Q1":1},{"p":5,"d":2,"m":3,"checks":50,"Q1":11},{"p":5,"d":2,"m":3,"checks":50,"Q1":11},{"p":2,"d":2,"m":3,"checks":8,"Q1":1},{"p":5,"d":3,"m":4,"checks":250,"Q1":6},{"p":5,"d":3,"m":4,"checks":250,"Q1":6},{"p":2,"d":3,"m":4,"checks":16,"Q1":1},{"p":5,"d":4,"m":5,"checks":1250,"Q1":226},{"p":5,"d":4,"m":5,"checks":1250,"Q1":226},{"p":2,"d":4,"m":5,"checks":32,"Q1":1}]
Independent full-board rooted subset-DP controls compare the entire formula at j=1,2,3,4, including the nontransparent m=1 head and the dyadic depth sharpness:
[{"B":[24,1,3,6,14],"M":25,"m":1,"obs":[[3,13],[1,12],[7,1],[3,13]]},{"B":[0],"M":8,"m":3,"obs":[[0,4],[0,0],[4,0],[4,4]]},{"B":[0],"M":16,"m":4,"obs":[[0,8],[0,0],[8,0],[8,8]]},{"B":[0],"M":32,"m":5,"obs":[[0,16],[0,0],[16,0],[16,16]]}]
The proof gives arbitrarily large valuation depth; finite calculations are checks of the literal carrier.

## 5. Archive lenses and peer connection

- [March 16 S116m3 Eisenstein splitting](https://github.com/eliottcassidy2000/math/commit/50af0ab0d93cfa406e001b8a82a7505dc54f6e4e): unit/nonunit shores can have different structural meaning. Here the independent residue mask is derived from actual path-slot counts, not inferred from cyclotomic norms or forbidden Hamilton values.
- [July 7 S63 Schur-exchange hostile](https://github.com/eliottcassidy2000/math/commit/ab7e4f1d4c97c024b0d96dcb9a42aa1964815ec5): a single scalar extremal read does not control local transfer. Our three terms have individually protected factors; no monotonic exchange assumption is needed.
- [July 20 S128c117 alternating factorial moment identity](https://github.com/eliottcassidy2000/math/commit/c1f706f8739e36dec0b8cd549559683f541e0810): signed cancellation can coexist with a marked nonzero observer. Here exact F(-z)=1/F(z) is a finite combinatorial identity, and the marked H observer remains a p-unit. No Gaussian moment conjecture or Jacobian claim follows.

The [peer one-backarc factor order theorem](https://github.com/eliottcassidy2000/each-problem/commit/18716d0ec7c4d05128a68b085b18efa65baa3429) provides a natural dyadic carrier and independently prices actual counts. Next: construct a physical primitive mask with adjacent-zero spacing at further primes p>=7, or prove an obstruction. This is a sharp dyadic family depth and an all-depth p=5 source, not full Chan–Pak, RH or Collatz.
