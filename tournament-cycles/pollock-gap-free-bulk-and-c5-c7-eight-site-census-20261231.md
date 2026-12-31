# Every fixed tournament cycle length has an asymptotically gap-free bulk

Source [kind-pasteur June 13 S3 / THM-498](https://github.com/eliottcassidy2000/math/commit/48146c8a2dfcbcc447d5b5979b62927cf445eb6a), [THM-498](https://github.com/eliottcassidy2000/math/blob/48146c8a2dfcbcc447d5b5979b62927cf445eb6a/01-canon/theorems/THM-498-cycle-spectrum-pollock-completeness-hierarchy.md). The older result determined the first c5 gap on six vertices, left seven-site c5/c7 open, and proposed the Pollock analogy. We prove an actual asymptotic gap-free bulk for every fixed cycle length, and complete the exact finite c5/c7 spectra through eight vertices.

## Theorem: all missing values lie in a shrinking relative top window

For fixed integer k>=3, let c_k(T) count directed simple k-cycles up to cyclic rotation, and let M(n)=max c_k(T) over n-vertex tournaments. There is a constant C_k such that, for all sufficiently large n, every integer
0 <= x <= M(n-ceil(C_k n^(1-1/k)))
is realized by an n-vertex tournament. In particular the potentially missing values lie entirely within an interval of width O_k(n^(k-1/k)) below M(n); their proportion among integers 0..M(n) is O_k(n^(-1/k)). The exponent constants are for fixed k, not uniform for k growing with n.

Proof. M is nondecreasing by transitive sink padding. For n>=k, uniform independent edge orientations give expected (n)_k/(k 2^k), since every cyclic ordered k-tuple needs k independently oriented arcs. The trivial upper bound is (n)_k/k. Hence M(n)=Theta_k(n^k). Delete a uniformly chosen vertex of a maximizing tournament. Each directed k-cycle survives with probability 1-k/n. Some deletion has at least the average, proving M(n−1)>=(1−k/n)M(n) and thus M(n)-M(n−1)=O_k(n^(k-1)).

Ordinal sums add c_k exactly: all arcs between components point one direction, so no directed cycle crosses. The transitive order on k vertices with just the extremal arc reversed has exactly one k-cycle, because any full directed cycle must use that arc and the remaining path is increasing. So every integer is attainable at some order.

Let F(x) be the minimum order realizing x, allowing F(0)=0 by empty tournament. For x>=1 choose the largest m with M(m)<=x; it exists by monotonicity and unbounded growth, and m=O_k(x^(1/k)). Residual r=x−M(m) satisfies 0<=r<M(m+1)−M(m)=O_k(m^(k−1)). By ordinal sum F(x)<=m+F(r). Strong induction gives F(x)<=A_k x^(1/k): fix C with m<=C x^(1/k), take x0 large so r/x<=2^(−k) for x>=x0; choose A>=2C and enlarge it to cover all x<x0 using copies of the k-vertex unit founder. Since r<x and F(r)<=A r^(1/k), the induction step is <=C x^(1/k)+(A/2)x^(1/k)<=A x^(1/k). Inserting the bound for r back into the original recurrence gives the stronger F(x)<=m+O_k(m^(1−1/k)).

Now put s=n−ceil(C_k n^(1−1/k)) with C_k sufficiently large to cover that overhead. For x=M(s) use an s-vertex maximizer directly and pad. For x<M(s) the greedy m is <s and F(x)<=m+O_k(m^(1−1/k))<=n. Pad with transitive sinks. Finally telescope the deletion bound, M(n)−M(s)=O_k((n−s)n^(k−1))=O_k(n^(k−1/k)). Since M(n)=Theta_k(n^k), the fraction bound follows.

This is a genuine additive-composition argument (a greedy basis with smaller residual cost), not a claim of a singular-series identity or a solution of Pollock's tetrahedral conjecture. It does not apply to Hamilton-path counts, whose ordinal composition is multiplicative, or to the Hamiltonian cycle length k=n with growing k.

## Exact small spectra

All integers between zero and the listed maximum are attained except the listed gaps.

| n | k | max | missing |
|---:|---:|---:|---|
|5|5|3|none|
|6|5|12|10|
|7|5|42|34,37,38,39,40,41|
|8|5|84|82|
|7|7|24|16,18,19,20,21,22,23|
|8|7|114|105,111,112|

In particular the old c5=10 gap is filled already at n=7 (then persists as an attained value by sink padding). The six missing c5 values at n=7 all fill at n=8; instead 82 is missing near the new maximum. The seven-site c7 gaps likewise fill at eight; only new high gaps remain. These finite outcomes illustrate and do not prove the all-order bulk theorem.

### Exhaustive replay algorithm

Every tournament has a directed Hamiltonian path (Redei's insertion induction: add a vertex just before the first vertex it beats, or at the end if it beats none). Relabel along this path and fix all consecutive arcs i→i+1. Enumerate only the N=binom(n,2)−(n−1) nonconsecutive edges. To count all c_k simultaneously, allocate an integer array of length 2^N initialized to zero. Generate each cyclic ordered k-tuple once (first vertex is its least index, remaining k−1 vertices any permutation of greater distinct vertices). For each cycle, reject if a fixed path arc opposes it. Encode other required arcs as disjoint bit masks on/off. Every board containing that cycle is exactly on|t with t a submask of free=(2^N−1) XOR (on|off). Increment counts over all such submasks including zero. Each cycle contributes once per board, so the resulting count array is exact and covers every isomorphism class, with weight redundancy irrelevant to the value set. Pinned-spine sizes for n=5,6,7,8 are respectively 64,1024,32768,2097152. The numbers of compatible cycle templates for c5 are 9,62,243,708; for c7 at n7/8 are 265,2384. At n7, free-bit mask 21 (ascending nonconsecutive edges indexed lexicographically, bit1 oriented low→high) witnesses c5=10. At n8 maxima c5=84 (1971 spine masks), c7=114 (1971 spine masks), not a claim that the extremizer classes coincide. The finite enumeration can be replayed directly with this submask algorithm. Independently reviewed general proof; prior finite c5 n5/6 matches THM-498.
