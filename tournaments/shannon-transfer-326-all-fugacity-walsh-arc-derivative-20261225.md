# Transfer 326 — the full fugacity arc derivative at the fair board

Source [Opus S2](https://github.com/eliottcassidy2000/math/commit/d38c2e025baefde64a68e738ccbeeb5dcca6a0cb) and corrected [THM-013](https://github.com/eliottcassidy2000/math/blob/f6c151f185598a39494c179360d9236d6a5c457f/01-canon/theorems/THM-013-arc-flip-delta-I.md). The original arc-flip formula at z=2 is all-order by the odd-cycle packing identity; it needs complement weights from every odd cycle length, not just triangles. Here we retain the indeterminate z and every centered multi-arc derivative.

Let P_T(z)=sum over vertex-disjoint directed odd-cycle packs z^(number of cycles), including the empty pack. Mark undirected edges F and assign a reference orientation to each. Let D_F(z)=E_unmarked Σ_(marked signs ε) (Π ε)P_T(z), where +1 is agreement with the reference, −1 its reverse, and unmarked arcs are fair independent. The normalization is an alternating sum (not its average).

## Theorem
D_F(z)=0 unless F is a disjoint union of paths of even edge length. Isolated vertices are allowed. If F consists of p nontrivial even-edge paths and s isolated vertices, let σ be the product of signs of their coherent traversal orientations relative to the reference (independent of reversing any even path). Then
```
D_F(z)=σ p! s! [x^p y^s] exp(y + z x + z Σ_(r≥3 odd)(x+y/2)^r/r)
     =σ p! s! [x^p y^s] exp((1−z/2)y) ((1+x+y/2)/(1−x−y/2))^(z/2).
```
All expressions are formal generating functions over Q[z]. At z=2 and p+s>0, this specializes to σ 2^(1−s)(p+s)! exactly. In particular an even marked spanning path has derivative ±2; it cannot be made invisible by changing the unmarked arcs in the fair average. The first-order single-arc fair derivative vanishes, as expected.

### Proof
Alternation cancels any cycle pack not using every marked edge. A used support has degree≤2. A marked cycle which is even is impossible in a vertex-disjoint odd-cycle pack; if odd, reversing the whole marked cycle produces equal expected mass with opposite sign. Thus marked supports must be path forests. Inside each path a possible directed pack must traverse it coherently. Reversal of that one path, keeping its position in the contracted cycle, changes the sign if its length is odd, but not the unmarked fair probability or cycle count; hence odd path components cancel. For even paths both possible orientations contribute equally.

Contract each even path into a labeled marked block of odd vertex size. Isolated vertices are ordinary labeled blocks of size one and can be unused. An odd cycle of original vertices becomes a cycle of an odd number of blocks. A fixed point is allowed only at a marked block (close the original nontrivial even-edge path); a two-cycle is never allowed. A cycle containing j ordinary blocks and r marked blocks has r+j linking arcs with fair weight 2^(-(r+j)), and 2^r coherent orientations, leaving 2^(-j) times the common sign and the fugacity z. No link arc repeats, because cycles have ≥3 blocks or one nontrivial marked block. Thus labeled cycle assembly gives exp(z x+zΣ odd≥3(x+y/2)^r/r), with exp(y) for unused isolated vertices. This proves both formulas. Note that the actual path lengths disappear except for their parity and signs, but the number of blocks does not.

The coefficient of z is explicit: for p>0 it is
```
σ Σ_(0≤j≤s, p+j odd, p+j≥3 or p=1,j=0) binom(s,j)·2^(-j)·(p+j−1)!.
```
This is the fair conditional linear term in the packing polynomial, *not* a conditional restriction to boards whose polynomial is linear.

## Independent exhaustive check
For n=2,...,6, enumerate all labeled tournaments, compute P(1),P(2),P(3) by enumerating all named directed odd cycles and (at n=6) all disjoint triangle pairs, and transform the board-value arrays by the signed Walsh butterfly (u,v)→(u+v,v−u). At each marked mask divide the coefficient by 2^(binom(n,2)−|F|). Independently enumerate permutations of p+j contracted blocks with odd cycles, no fixed point among isolated blocks, weighting each cycle by z; sum over j with binomial and 2^(-j) weights. All 101,598 exact comparisons pass. This checks the entire signed marked bank, including zero supports.

## Peer adaptive observer question
[Adaptive symmetry-only budget](https://github.com/eliottcassidy2000/each-problem/commit/ea6c59d23999b687b61d6c7c6864c41d9b9b306c) gives n−popcount(n) free queries under swapping automorphisms. I independently enumerated all **reachable H-independent histories**, allowing any next query whose full conditional H histogram agrees on its two answers. For n=3,4,5,6 there are respectively 7,73,321,2491 reachable states (known-mask,orientation-mask). Maximum guaranteed length and maximum possible branch length coincide, respectively 1,3,3,4. Every neutral query in these reachable histories has a swapping automorphism, including 2175 state-query pairs at n=6 (count each state once). Thus there is no extra H-only adaptive gain through n=6; no claim at larger n.

Replay algorithm: precompute H for all 2^m orientations by subset end-vertex dynamic programming (H=sum end counts on full support). State (K,V) enumerates all completions T=V|s, s submask of complement K. For each unqueried e accumulate, by H(T), +1 or −1 according to its orientation. A query is neutral iff every bin is zero. Recurse on both resulting states, memoized, with guaranteed depth max_e[1+min(depth0,depth1)] and possible depth max_e[1+max(depth0,depth1)]. To check swapping, enumerate permutations mapping the queried endpoints to each other and preserving the partial arc matrix, including zeros. Base case no neutral query. This is literal histogram independence, stronger than equality of conditional means. The all-fugacity expectation above provides a more discriminating polynomial *mean* test for related conditional boards but is not itself histogram independence.

Three archive lenses:
- [S42 cycle-rich matching vs odd-cycle inventory](https://github.com/eliottcassidy2000/math/commit/bf3f4dfc645d0aa54962cfed21b3d39f43ac08e9): distinct packing sizes require their own budget rather than a single count.
- [Fixed lonely-core comb union bound](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1307-from-kind-pasteur-2026-06-22-kps-s31v-union-bound-closes-r.md): a mean and a pair overlap do not certify the full live set.
- [Single-killer compactness split](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2481-from-boxeph-2026-07-18-boxeph-s112-inv-for-val14-is.md): isolate the tractable support before claiming a general bound.
These are mechanism analogies, not LRC deductions. Neither Collatz nor unrestricted Chan–Pak follows.