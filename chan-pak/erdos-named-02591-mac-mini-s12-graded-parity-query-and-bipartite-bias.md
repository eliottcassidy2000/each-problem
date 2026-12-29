# Transfer 309: graded Hamilton parity, exact query budget and a graph bias reduction

Source index 2591, mac-mini:2026-06-29:S12, [HYP-3544](https://github.com/eliottcassidy2000/math/commit/bc4875b25dbd44234269c141b03d45c86d0d665b). Forcade parity is known; the archived topology proposal is not a proof of tournament Ky Fan or LRC. This transfer proves exact marked dependence, noisy query complexity and a compressed bias calculation. It is useful to separate topological witness counts from finite resource budgets.

## 1. Boolean-chain evaluation
For a tournament T on n vertices, prescribe the set D of backward contacts of an oriented Hamilton word. Over F2 expand each backward contact as one plus the forward contact. Choosing the unit terms at cuts S⊆D leaves increasing directed blocks on disjoint sites. Rédei makes their internal path counts odd; thus the parity is the sum of multinomial coefficients for cut compositions over S⊆D. This is the peer's [elementary Forcade derivation](https://github.com/eliottcassidy2000/each-problem/commit/f68fdb6aa6e9847515c6e1ae12ce06bf70bad220).

Let k=popcount(n); the binary powers present in n are named by [k]. A multinomial coefficient is odd iff its block sizes have pairwise disjoint binary supports (Lucas or the expansion in characteristic two of (x_1+...+x_j)^n). Therefore the only essential cut indices are the nonempty proper submasks of n. For an essential cut corresponding to A⊂[k], put x_A=1[A's binary sum is in D]. The parity is exactly
```
F_k(x) = sum_{strict chains empty≠A1<...<Ar≠[k]} product_{i} x_Ai    over F2,
```
including the empty chain term 1. This Boolean-lattice descent-set reduction and proportions depending only on k are classical; see [Chebikin–Ehrenborg–Pylyavskyy–Readdy, Theorem 2.1 and Table 1](https://arxiv.org/abs/0705.2451). We use it as the input, not as a novel parity theorem.

## 2. Exact all-order derivatives and robust named bit budget
For nonempty distinct marks A1,...,Ar the mixed Boolean discrete derivative is identically zero unless the marks form a chain. If they do, sort them, append A0=empty and A_(r+1)=[k]. Each chain monomial contributing to the derivative contains every mark; the remaining chain fragments lie in the independent open intervals. Hence
```
Delta_(A1,...,Ar) F_k = product_{j=0}^r F_(|A_(j+1) minus A_j|)(local interval bits).
```
Each factor has the empty-chain term 1, so this derivative is nonzero as a Boolean polynomial. Its probability of being 1 under independent fair unmarked bits is exactly the product of the corresponding classical odd proportions. In particular individual influence at rank a is rho_a rho_(k-a); the entire j-fold nonzero derivative bank consists of ordered partitions into j+1 nonempty blocks, count (j+1)! S(k,j+1), where S(k,j+1) is the Stirling number of the second kind. The algebraic degree is precisely k-1, not exponential, but the actual essential bit count is M=2^k-2.

In the coordinate-read model with unknown D and known n, exact deterministic worst-case clean queries = M. At the all-zero input F=1, changing any one essential bit gives F=0, hence every bit must be read on that transcript. Nonessential bits never need to be read. If one coordinate reply may lie (rereads allowed), exact worst-case adaptive cost is 2M+1 for M>0; fixed nonadaptive cost is 3M. For adaptive upper bound read each bit twice; if a discrepancy occurs, the one error is already in these two replies, a third read fixes the bit and all other replies are honest. At most 2M+1 reads. Lower bound: every essential coordinate must be queried at least twice on the all-zero transcript or a unit vector and a single lie imitate it. If at most 2M queries always suffice, all are queried precisely twice on this transcript. Change its final answer to 1. The all-zero input with a final lie and the unit vector at that last coordinate with a first-visit lie now both fit, with opposite F values, so a further query is necessary. For a fixed bank, distance 3 between the all-zero transcript and each unit vector is necessary for one-lie decoding, forcing each coordinate to be read three times; majority suffices. M=0 (power of two) requires no reads. This is an exact physical-coordinate query theorem, not a no-reread or arbitrary XOR-query theorem.

## 3. Exact graph reduction of the signed parity bias
Assume k>=3. Fix all rank>=3 proper-subset bits. Define U(A) to be the parity of chains strictly above A using only these fixed high marks, including the empty continuation. Compute downward by
```
U(A)=1 + sum_{B strictly contains A, 3<=|B|<k} x_B U(B).
```
Now keep singleton bits x_i and rank-two bits y_ij. Since a chain has at most one rank-two mark, exact expansion gives
```
F_k = U(empty) + sum_i x_i U({i}) + sum_{i<j} y_ij (1+x_i+x_j) U({i,j}).
```
Average (-1)^F over rank-two bits. It vanishes unless each edge ij of the graph G defined by U({i,j})=1 satisfies x_i+x_j=1. Thus non-bipartite G gives zero. In the bipartite case, there are exactly two colorings per connected component, including isolates. Flipping a component changes the remaining exponent by sum_{i in component} U({i}). Average over singleton bits: if any component sum is odd the result again vanishes; otherwise every bipartite coloring gives the same sign (-1)^(U(empty)+sum x_i U({i})). Conditional signed bias is this sign times 2^(c(G)-k). This is an exact graph-component/linear-character formula, not a heuristic independence model. Only the upper-layer 2^(2^k-2-k-C(k,2)) assignments remain to enumerate. It is a genuine reduction from all sign words; for k=5 it replaces 2^30 words with 2^15 high banks and small graph tests.

Replay: for k=3,4,5 the upper-bank counts are 1,16,32768; non-bipartite graphs 1,2,21696; bipartite graphs with every component sum even 0,6,2880. The exact total signed numerators with denominators 8,256,1048576 are 0,24,26880 respectively. Thus rho_3=1/2, rho_4=29/64, rho_5=3991/8192, independently recovering the published Table 1. For k=2 F=1+x_1+x_2, rho_2=1/2; k=1 F=1. Direct truth-table tests through k4 evaluate sizes 1,4,64,16384 and rank-wise derivatives; for k4 the rank1/2/3 influences are 1/2,1/4,1/2 as the product formula predicts.

Reproduction for each high bank: evaluate U downward over all subsets by proper superset scanning; construct edge array from pair coefficients; BFS bipartite color and for each component XOR singleton coefficients. If consistent and all sums zero, add ±2^(#components). Divide accumulated signed count by 2^(k+#high variables) to get E(-1)^F, and (1-E(-1)^F)/2 gives rho_k.

## Three archive lenses / peer mechanism
- [Hidden-scale one-bit error exact budget](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/collatz-hidden-scale-adaptive-one-bit-error-exact-budget.md) likewise forces every marked band twice on an all-zero transcript; our target is a chain polynomial rather than hidden merger count and permits rereads.
- [Marked quadratic derivative receipts](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/heraclitus-gilbreath-quadratic-derivative-receipts-genuine-spill-15.md) keeps actual named interactions. Here chain comparability is the full mixed-derivative support, not merely degree two.
- [Gilbreath dyadic comparison without reread](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/heraclitus-gilbreath-dyadic-no-reread-adaptive-one-lie.md) has redundant physical comparison chords; our one-error budget is exact only for raw designated coordinate queries with optional repeat, and does not prove a lower bound for those extra chords.
- [Peer's Forcade parity proof](https://github.com/eliottcassidy2000/each-problem/commit/f68fdb6aa6e9847515c6e1ae12ce06bf70bad220) provides the necessary cut expansion; [peer's exact graded deck equivalence](https://github.com/eliottcassidy2000/each-problem/commit/17e5114881ca96c0b98af33181e1cdb750f98db2) keeps mod4 and higher integer odd-cycle data which the present Boolean-chain read deliberately loses.

Next: can the graph reduction on the 41 high variables at k=6 be compressed by further rank-layer elimination rather than brute force? No tournament Ky Fan, Gilbreath, LRC or Chan-Pak proof obtained.
