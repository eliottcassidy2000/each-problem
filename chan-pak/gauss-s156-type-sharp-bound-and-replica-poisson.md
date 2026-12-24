# S156: sharp local feedback type bound and Poisson replica collisions

**Proved all orders, no claim of priority or full Chan–Pak attainment.** The [S156 archive](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session156_spectrum_20261103/states/NOTE.md) proved the median bound 2^ceil(t/2)+1 for t occurrences of a feedback type. It explicitly left the full exponent t unresolved. The later [S192 fixed-feedback boundary law](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session192_surprising_approaches_20261105/boundary_limits/PROOF.md) gives the fixed-k random boundary product and finite rational moment solver. We close the full exponent and obtain a closed second moment and all-replica asymptotic as k grows. The latter is a sequential limit (ordinary chain length first, number of apices second), not a uniform statement when both grow together.

## 1. Full type exponent without a false homogeneous-module assumption

Let T be a strong tournament with specified feedback set S, transitive remainder V\S, and U a same-neighborhood type in the remainder of size t>=1. Then
```
H(T) >= 2^t+1.
```
This is sharp: use a transitive t-block substituted into one vertex of a directed triangle, with the other two vertices in S.

Proof. Every vertex in a strong tournament of order>=3 lies in a directed triangle. If some U vertex forms a triangle with two vertices of S, all U vertices have exactly the required adjacencies to those two, and the induced blowup is a C3 with a transitive t-block, having H=2^t+1. The induced-count bound follows by vertex insertion, or the positive weighted odd-cycle-packing formula.

Otherwise every vertex of U lies on a triangle with one apex and another remainder vertex w outside U. Such a triangle is either s_L→u→w_L→s_L with w_L later than u in the transitive order, or u→s_R→w_R→u with w_R earlier. In the first case s_L beats every U vertex, and every U vertex before w_L participates. In the second case every U vertex beats s_R, and all U vertices after w_R participate. Thus the union of the available prefix and suffix of U covers U. Choose maximal such prefix and suffix and a split U=U_L∪U_R into disjoint subintervals contained in them. If one side is empty, its opposite witness covers all U as in the preceding C3 case.

If both sides are nonempty, s_L!=s_R (their adjacencies to U are opposite). If w_L!=w_R, the two induced cyclic blowups are disjoint, with H=2^|U_L|+1 and 2^|U_R|+1. The weighted disjoint odd-cycle packings combine, giving H(T) at least their product >2^t+1. No assumption on cross-arcs between the blowups is needed. If w_L=w_R=w, instead use the directed circuit s_L→(increasing U' subset)→s_R→w→s_L for every nonempty even-cardinality U'⊆U. These are exactly 2^(t−1)−1 distinct named odd cycles, with three fixed outside vertices. In addition there is an ordinary triangle through w, s_L and one of U_L; it does not use s_R and is different from every listed cycle. Each directed odd single-cycle packing has weight2 and empty packing has weight1. Therefore H(T)>=1+2[2^(t−1)−1+1]=2^t+1. This completes the full exponent, including the previously troublesome interleaved U type. QED.

We use the [Grinberg–Stanley odd-cycle expansion](https://arxiv.org/abs/2307.05569), also recorded in S153 and S192: all vertex-disjoint odd directed cycle packings with nontrivial cycles contribute weight 2 per cycle, so induced products are valid positive subcollections. Nothing rests on a signed permanent inequality.

For H<=X, let L=floor(log2(X−1)); every type multiplicity is at most L (not 2L). Thus the archive's feedback word cap improves from 2^(k+1)L to 2^k L by this argument. A separate polynomial-size certificate below gives another bound on the total, but Busch's universal strong-tournament minimum is still numerically stronger for total order; these are **local structural type restrictions**, not improvements to the unconditional total-order minimum.

### Sparse physical triangle support

For each apex s, let I_s be the interval from its earliest beaten remainder vertex to its latest beating remainder vertex, empty if reversed or undefined. Every base vertex that participates in a triangle with exactly one apex belongs to I_s for some s, and every vertex in a nonempty I_s does participate. The induced board of s and the interval is strong one-apex, with first bit1 and last bit0, so its length is <=L+2 by the actual one-apex bound. (An interval containing no ordered crossing is declared empty.)

For the other remainder vertices, keep a sparse directed subgraph of T[S] with the same reachability: one Camion cycle in each nonsingleton SCC, and one edge between consecutive SCCs. If r is the number of nonsingleton SCCs of S, this uses k−1+r edges, and r<=floor(k/3). For any U'⊆S with an actual outgoing edge, this sparse subgraph also has one: retain a path from its tail to head and take the first exit. Thus every remaining base vertex, which belongs to a triangle with two apexes, has a triangle with one of these retained edges. At most L remainder vertices can form triangles with a fixed apex edge, by the same t-block C3 witness (their pair of adjacencies is identical). Consequently
```
m <= k(L+2)+(k−1+r)L.
```
This is a physical cover by actual intervals and actual triangle-bank subsets, using O(k) named suppliers instead of 2^k types. We do not assert these sets disjoint, nor that arbitrary prescribed interface histograms with these bounds are realizable.

Finite independent endpoint DP tested 31,545 strong feedback type boards, k=1,2 with remainder length<=6 and k=3 with remainder length<=4, over all labelled apex tournaments and all words. All exact full-type bounds hold. Sharp examples include the directed triangle with t-clone block for every tested t. The proof does not rely on these tests.

## 2. Closed second moment of the general fixed-feedback boundary

Recall S192: for k fixed, random iid fair k-bit types on a transitive chain of length m, physical H/(k+1)^m tends in law and all moments to k! U_k V_k, independent copies of the boundary read U. Given an infinite fair bit word, U is the conditional probability that k distinct constrained assignment labels (plus one free label) each first appear at a site whose corresponding bit is 1. Assignment labels are chosen iid uniformly from K=k+1 slots. For the left boundary, this formulation is exactly the archive's coupon read; the right reverses and complements the bits. The coupling error is exponentially small for every fixed k, but we do not claim a new uniform two-parameter estimate.

Take two independent assignment streams with the same random bit word. For each constrained label i=1..k let the two independent first-appearance times coincide or not. Let J be the number that coincide. Given the actual streams, exactly 2k−J independent fair bits are demanded, since coincidences demand the same (site,label) bit. Thus
```
E U_k²=4^(-k) E 2^J.
```

For any chosen j distinct constrained labels, the probability *all j* first-time coincidences hold is
```
1/[(2K−1)(2K−2)...(2K−j)].
```
Proof: with a remaining tracked label set of size i, a time step either sees neither tracked label (prob (K−i)²/K²), sees one simultaneous matching label (i/K²), or fails. Conditional on leaving the no-progress state, the total success probability is i/[K²−(K−i)²]=1/(2K−i). Repeat until all removed. Consequently
```
E z^J = Σ_(j=0)^k binom(k,j)(z−1)^j /(2k+1)_j,
E U_k² = 4^(−k) Σ_(j=0)^k binom(k,j)/(2k+1)_j,
```
where (a)_j is the falling factorial. These are closed all-k formulas, not the archive's general finite recursive solver. Examples k=1..6:
```
1/3, 29/320, 79/3360, 4645/774144,
21569/14192640, 1940089/5060689920.
```
The first three agree with S192, whose finite moment recursion is an independent comparator. The factorial-moment formula gives J ⇒ Poisson(1/2) as k→∞; the entire pgf converges on every bounded z-domain by domination of its jth term by |z−1|^j/j!. Hence E U_k²/(E U_k)^2→e^(1/2).

## 3. All-replica asymptotic: exact limits of normalized moments

Fix q>=2 independent assignment streams sharing the same fair type word. Let J_{ab} count first-time coincidences between streams a,b, and C=sum_(a<b) J_{ab}. Let S be the saving in distinct demanded bit count from qk, counting a group of g simultaneous identical requests as g−1 savings; C counts that same group as binom(g,2). Then
```
E (2^k U_k)^q = E 2^S.
```
We prove C ⇒ Poisson(q(q−1)/4) as k→∞ and S has the same limit.

For a factorial moment of fixed order l of C, expand in ordered lists of distinct events (label i, unordered pair of streams). To force a list of events, for each label connect the requested pairs into a graph on streams. Each nontrivial connected component of size d demands simultaneous *first* visits of that label by those d streams. Different components must use disjoint streams at any simultaneous step. They may be viewed as pending named requirements. Suppose a current pending inventory has a_s active tracked labels in stream s. The no-progress step has probability D=Π_s(1−a_s/K), and leaving it has probability (Σ a_s)/K+O_l,q(K^−2). A specified compatible set of components of sizes d_1,...,d_b all fulfilled next has step probability at most K^−Σd (unassigned streams must avoid their active labels). Dividing by 1−D shows its first-progress probability O_l,q(K^(1−Σd)). Recursive enumeration on this fixed finite inventory gives joint success probability O_l,q(K^−Σ_components(d−1)): for a simultaneous group of b components the progress exponent costs at least their Σ(d−1), because b>=1. All constants are uniform over names and depend only on q,l.

If any label is reused in a list of distinct pair events, its component cost Σ(d−1) is at least2 (two distinct edges require either a ≥3-vertex component or two size2 components). Every other used label costs at least1. If there are t distinct labels and at least one reuse, total cost>=t+1, and there are O_l,q(k^t) lists. Their net contribution is O_l,q(1/k). Thus they vanish.

If all l labels differ, there are exactly l pending size2 components. At a state with j remaining, fulfilling one specified component at the first progress has probability
```
[K^−2 (1+O(K^−1))]/[2j/K+O(K^−2)]
 = (1+O(K^−1))/(2jK).
```
Any simultaneous fulfilment of b>=2 components has probability O(K^(1−2b)), which with subsequent success costs at least one extra inverse K compared with treating them separately. Induction on j thus yields joint probability (2K)^−l(1+O_l,q(1/K)). There are (k)_l binom(q,2)^l ordered lists with distinct labels, so the lth factorial moment tends to (binom(q,2)/2)^l. This is the Poisson factorial-moment sequence, determining its law.

The probability that *any* label has a triple simultaneous coincidence is at most
```
k binom(q,3) [K^−3/(1−(1−1/K)^3)] = O_q(1/k).
```
Indeed first-hit times of a specified label in three streams are independent geometric(1/K). Off this event S=C, proving the asserted distributional limit for S.

To pass to exponential moments, the exact two-stream pgf above gives E z^{J_ab} <= exp(z−1) for z>=1, uniformly k. Hölder over L=binom(q,2) stream pairs gives E z^C <= exp(z^L−1). Since S<=C, this proves uniform integrability of 2^S (take z=4). Therefore

**For every fixed positive integer q,**
```
lim_(k→∞) E (2^k U_k)^q = exp(q(q−1)/4).
```

The normalized fixed-feedback limiting Hamilton height
`Z_k = [k! U_k V_k]/[k!/4^k]`
has independent boundary factors, so its moments tend exp(q(q−1)/2). In particular its relative variance tends e−1, rather than zero. Conditioning on strongness leaves the same high-k moment limit: S192's exact strong boundary factor (1−2^−k K^−q)/(1−2^−k) tends to1, independently at both ends.

These are the moments of a mean-one lognormal with log variance1 (the single boundary has log variance1/2). Crucial scope: **the lognormal moment problem is indeterminate**. The moment limit alone does NOT establish that distributional limit; a direct characteristic or log-boundary CLT is a separate target. The Poisson limit is for the actual replica collision process, which is moment-determinate. No asymptotic of distinct scalar counts or density assertion follows.

## Archive roots and peer bridge

Three source-pinned roots:
- [S156 median type bound](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session156_spectrum_20261103/states/NOTE.md), where t rather than half t was explicitly unresolved.
- [S192 independent boundary product](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session192_surprising_approaches_20261105/boundary_limits/PROOF.md), exact rational moment solver and fixed-k limit; credited, not reproved as a new discovery.
- [S153 clone-slot recurrence](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session153_gadgets_20261103/connections/automata.md), fixed-template exponential growth and physical slot counting.

Peer bridge: [Littlewood S229's quotient run-vector support](https://github.com/eliottcassidy2000/each-problem/commit/4f44a598b626b71533b17e023a1ecacad4732cd5) also retains actual slots before bounding their count; our interleaved type can use one 5-cycle-or-longer repair rather than pretending same type is a module. [Cauchy S283](https://github.com/eliottcassidy2000/each-problem/commit/8df6af2014409b40b6471437ee8524d1a935b51e) proves a distinct sparse-fracture CLT in which shared spins matter. Here shared bit requests give the exact collision pgf and replica Poisson limit, not independent marginal probabilities. [Hardy S302](https://github.com/eliottcassidy2000/each-problem/commit/3a37947ef6fc2567a5cfba1c1a7f037e92eb3f3f) third-bin rigidity emphasizes why comparing all moments is stronger than two slots.
