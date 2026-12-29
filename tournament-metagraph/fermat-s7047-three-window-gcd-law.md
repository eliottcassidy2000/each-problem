# S7047: the exact three-window GCD law in Hamilton-framed tournaments

Status: complete theorem for the uniform independently oriented chord chart at fixed Hamilton spine. It is not a theorem about uniform unmarked tournaments, actual prime gaps, Collatz convergence or Chan–Pak height coverage.

Source package 2345 of chronological manifest, archive S7047: [metagraph generating functions and retained memory](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/metagraph_generating_functions_retained_memory_20261207), both README and replay read, original replay executed successfully (ten exhaustive frame comparisons and width-six/Burnside checks).

## Theorem

Fix w≥4 and let B_j be the blue indicator of width-w contiguous window j of a uniformly selected Hamilton-framed tournament. Its chord bits are independent fair bits; nearest-neighbor spine comparisons are fixed. Blue means every distance strip is invariant under its reflected order. Put
    p=2^(-floor((w−2)^2/4)).
Then B_i and B_j are independent for every i≠j, not just adjacent windows.

For u,v≥1 let t=u+v−gcd(u,v), and D=floor(max(w−2−2t,0)^2/4). The EXACT triple law is
    Pr(B_i=B_(i+u)=B_(i+u+v)=1)=p^3 2^D.
In particular the three window indicators are jointly independent iff w−2−2t<2. This is a nonlocal shared-period test, not merely a function of span u+v. At w=8, gaps (1,3) and (2,2), both of span four, have D=0 and D=1 respectively.

This yields the entire labeled three-bit joint law by inclusion-exclusion, an exact variance rp(1−p) for the number T_r of blue windows, and exact third cumulant
    κ3(T_r) = rp(1−p)(1−2p)
           + 6p^3 Σ_(u,v≥1) max(r−u−v,0)(2^D−1).
The sum has finite support depending only on w. Thus the first excess moment survives even though every covariance vanishes. At w=6 the correction is exactly 6p³ max(r−2,0). At every width≥6 the indicators fail positive association: Cov(B_i∨B_(i+1),B_(i+2))=−p³(2^D−1)<0. This is a genuine increasing-event negative covariance, despite all-blue intersection masses being at least their independent values.

## Proof: a strip of length L

Each reflected equality is an undirected edge on bit sites. Its rank over F2 is the number of sites minus connected components. A single palindrome imposes h=floor(L/2) equations. Two disjoint or overlapping windows at distinct starting positions give a union of two matchings. There is no cycle: any cycle would alternate matching types, and the composition of two distinct integer reflections is a nonzero translation, which cannot return after a positive number of repetitions. Hence the two-window rank is 2h at every gap.

For three windows beginning at 0,u,u+v, write ε=L mod2. Their equality multigraph has 3h edges. We show its cycle rank (number of redundant equalities) is
    d_L(u,v)=max(0,h−u−v+gcd(u,v)).
All vertices outside the middle window lie in at most one other window and have degree at most one. Removing these vertices and incident edges preserves cycle rank. Translate the middle window to sites 0,...,L−1 and put R(i)=L−1−i. Contract its h reflection edges, a forest. The other surviving edges have sums L−1−2u and L−1+2v. Under the contraction these are precisely the R-orbits of edges in the two-period graph on 0,...,L−1 with lengths a=2u and b=2v: the length-a edge {i,i+a} becomes the same folded edge as {i,R(i+a)} (sum L−1−a); the length-b edge becomes the same as {R(i),i+b} (sum L−1+b). An R-fixed period edge whose endpoints exchange corresponds to a trivial self-reflection, which was never counted. Drop those loops. Keep parallel edges, including ones from the two period types when a=b. This proves the exact folded-graph representation.

Let G=gcd(a,b)=2g where g=gcd(u,v), and H=a+b−G. At length H the ordinary two-period graph is a forest, with exactly G components, the residue classes modulo G. A short proof: in each residue the compressed length is A+B−1 where A=a/G,B=b/G are coprime. In the cyclic set of size A+B, edges from repeatedly adding A form a single cycle, and their ordinary positive differences are A or B; remove the final site to get a spanning path on A+B−1 sites. These are exactly the allowed period edges there. When A=B=1 the compressed threshold consists of one vertex and nothing to prove. For longer length each new vertex connects to an earlier one by subtracting a, hence the residue-class components persist. For shorter length the induced subgraph of the forest at H is a forest.

If L<H, the quotient of this forest by the reflection R, dropping inverted-edge loops, is also a forest: swapped components give copies of trees, and invariant trees fold around a fixed vertex or inverted central edge, retaining a tree after that loop is removed. Therefore d_L=0. If L≥H, the unfolded period graph has the G residue components, and R permutes them by i↦L−1−i mod G. The number of fixed residue components is 0 when L is even, 2 when L is odd, since G is even. The folded graph has g+ε components. Compute its cycle rank in the middle-window graph before contraction: L=2h+ε vertices, h middle edges, h−u left edges, h−v right edges (both nonnegative since L≥H), and g+ε components. This gives h−u−v+g as claimed. In the short case h≤u+v−g−1, so the same max formula applies. No independence assumption on the reflected equalities was used.

## Combine the strips

Active distances d=2,...,w−2 have lengths L=w−d=2,...,w−2. They use disjoint independent chord-bit strips. Their single-window rank sum is Σ floor(L/2)=floor((w−2)^2/4). Two-window ranks add. Three-window rank is the sum of 3 floor(L/2)−d_L. Set t=u+v−g. The summed defect is
    Σ_(L=2)^(w−2) max(0,floor(L/2)−t)
    = floor(max(w−2−2t,0)^2/4),
using Σ_(j=0)^m floor(j/2)=floor(m²/4). Fair independent chord bits satisfy a homogeneous equality system of rank R with probability 2^(−R), proving the law. The variance follows because every distinct pair is independent. For the cumulant use centered products: repeated indexes with another distinct one vanish by pair independence, and the centered distinct triple contribution is P(111)−p³. Summing over ordered triples accounts for the factor six. For the union covariance, B_i∨B_j=B_i+B_j−B_i B_j, hence its covariance with B_k is exactly minus the excess triple mass.

This is also a simple rigorous fixed-w central limit mechanism: the indicators at gaps ≥w−2 have disjoint underlying nontrivial chord variables, so the sequence is finite-dependent, bounded and has linear positive variance. Standard blocking (large blocks separated by fixed gaps, with negligible omitted variance by pairwise independence) gives a Gaussian limit for centered/normalized T_r. The cubic correction is not captured by that limit.

## Transfer and comparison

The archived consecutive-blue survival formula p² q^(j−2) at j≥2 is consistent: D for u=v=1 gives p³2^D=p²q. The new result extends it to all separated triples. Parity does not imply independent incidence, just as the peer's [proper-subset physical mass collision](https://github.com/eliottcassidy2000/each-problem/commit/59ddaf2f8e5d06011515d4f44aa57074c4df3934) demonstrates at higher order on a different carrier. For Chan–Pak the strip's ignored bits change Hamilton counts even when all proper window colors agree; the complete three-window law cannot repair that missing mark.

Three independently read archive lenses:
- [Prime discrepancy coordinate](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/atomic_tail_reset_20261029/PRIME_DEPENDENCY.md): selector p−1 | n has a least discrepant prime expanding by ≥2b+1, distinguishing labelwise convergence from global finite stabilization.
- [Moore information transport](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/moore57_information_transport_20261201/README.md): identical unused pair-graph alternating cycle fingerprints can fail the joint tripartite triangle closure, conditional on the Moore local equations.
- [Doubling Fibonacci phase](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/doubling_unimodular_fibonacci_phase_20261204/README.md): the only asymmetric fixed positive straddling two-piece Fibonacci multiplier is 2, whereas symmetric rules give even-index Lucas multipliers.

Finite replay: 180,436 direct union-find comparisons for all L=2,...,80 and u,v=1,...,L+1; no assumed GCD formula inside graph rank computation.
