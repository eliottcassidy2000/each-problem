# Transfer 978 — practical tool audit: majority cycles require memory; small-prime rank agreement is not certification

Source [Kind-Pasteur March 21 S19c, Practical Deliverables](https://github.com/eliottcassidy2000/math/commit/fd3ef948907e377d80dbd57652a2a0626c0a3b87), raw715/index714. This is a mathematical audit and repair specification, not a software release or fraud determination. The claims in the source are broader than their mathematical guarantees; no package publication is authorized by this archival work.

## 1. Literal current-majority cycle counterexample

The [archived CycleDetector](https://github.com/eliottcassidy2000/math/blob/fd3ef948907e377d80dbd57652a2a0626c0a3b87/04-computation/tournament_toolkit/tournament_toolkit/cycles.py) stores a dictionary of pair observation counts, and scans the current loser's adjacency. Thus it neither avoids graph storage nor has O(1) worst-case time per update. Worse, it tests the two other edges for their majority orientation but assumes the just-observed edge now points in the observed direction, even when it remains a minority observation. Feed B>A twice, B>C, C>A, then A>B once. Actual majority tournament is transitive B>C>A at the final step since B still beats A by 2:1. The code counts a cycle A→B→C→A. It also counts repeated observations of a persistent triangle as repeated cycle discoveries, and never subtracts a destroyed triangle from its cumulative counter. Its decay argument is stored but unused in observe. A low net score alone is not proof of a cycle (nor of wrongdoing).

A repair: keep signed vote margins. If the sign on uv changes (including 0), remove any old directed arc's contribution, the number of current directed 2-paths from its head to tail through distinct vertices. Add the analogous contribution of the new arc if present. No other triangle changes. This maintains the EXACT current majority triangle count using O(n) scan per sign change and O(n² log B) bits for margins bounded by B, with no scans needed for observations that leave the sign fixed. Different update models can support different tradeoffs.

## 2. A resource barrier even when the final board is guaranteed complete

Any one-pass streaming algorithm deciding whether the FINAL current majority tournament has a directed triangle needs at least binom(n-1,2) bits deterministically, even when every unordered pair has at most three observations and all final margins are nonzero. This is stronger than the obvious partial-graph storage barrier.

Alice holds arbitrary bits for all unordered pairs on n-1 named vertices, emits one vote per pair, orienting that pair by its bit. Bob wants the bit of any specified pair uv. Insert a fresh final vertex z, choose a total order with u<z<v (other names in any fixed order). For every pair of old vertices other than uv, Bob emits two votes in the forward direction of that order; for z-incident pairs emit one forward vote. Leave uv unchanged. Now every majority arc other than uv agrees with the total order: it has at least a one-vote majority. If uv is forward, the tournament is transitive; otherwise u→z→v→u is a directed triangle. The final answer reveals Alice's selected bit. Bob's chosen continuation depends on his index, not on any unknown other bit. So all 2^binom(n-1,2) prefixes need distinct memory states, by a direct pigeonhole argument. Space must be measured in bits or finite words; an unbounded exact real register is not a constant-size memory model.

The randomized public-coin version with worst-case error ε<1/2 requires at least (1-H_2(ε))*binom(n-1,2) bits. Let Alice's bits X be uniform, R independent shared random coins, S transmitted state. For each indexed coordinate X_i Bob's decoding error <=ε implies H(X_i|S,R)<=H_2(ε), since the binary error indicator determines X_i given his guess. Conditional subadditivity and H(X|R)=M give I(X;S|R)>=M(1-H_2(ε)), with I<=s. This is the ordinary one-way INDEX reduction, here on a majority tournament with bounded multiplicity, not a new general communication-complexity lower bound. By contrast, in the one-observation-per-unordered-pair promise at completion, storing just outdegrees in O(n log n) bits suffices: c3=binom(n,3)-sum_v binom(d_v,2). The additional observations (that can replace a direction) are essential to the stronger lower bound. For partial insert-only digraphs one can instead encode arbitrary left→right binary edges and append the two queried return arcs via a new vertex, giving a quadratic lower bound when only final partial-graph triangle existence is requested.

## 3. Sharp sparsity counterexample for an arbitrary finite bank of rank primes

The [mod_rank_library source](https://github.com/eliottcassidy2000/math/blob/fd3ef948907e377d80dbd57652a2a0626c0a3b87/04-computation/mod_rank_library.py) asserts that two prime ranks agreeing certifies integer/rational rank and that a column-sum threshold suffices. Neither is true for integer matrices. A 4x4 witness with determinant5 and all column absolute sums <=3 is

    0  1 -1  1
    0 -1  0  1
    1  1  1  0
    1  0 -1  0

More generally EVERY finite prime bank can be fooled by a square {0,±1} matrix with column l1 norm <=3 and all but ONE Smith invariant a unit. Let M be the product of the distinct test primes, whose binary digits after the leading one are b_1,...,b_L. Introduce q_0=t_0 (one variable) and three new variables q_i,u_i,t_i per bit. Equations:

    q_i-q_(i-1)=0;
    u_i-t_(i-1)=0;
    t_i-t_(i-1)-u_i-b_i q_i=0;
    finally t_L=0.

Each variable appears in at most three equations (q_0 appears in the first copy, first doubling copy and first update). Repeatedly eliminate the new variables using unit pivots, leaving t_L=M q_0=0. Therefore the (1+3L)-square integer matrix is unimodularly equivalent to diag(1,...,1,M). Rational rank is full, rank modulo p drops exactly one iff p divides M. For default bank89,97, M=8633, order40, both ranks39 while rational rank40; prime101 gives40. For arbitrary many primes>3 the column bound remains3. This also generalizes the archive's earlier 23/89 determinant2047 example (our construction at M=2047 has order31). Exact modular controls on M=5,8633,2047,1616615 at ten primes all agreed with the formula.

Correct certificate: if a nonzero r-minor mod one prime is found, rank_Q>=r. To certify an upper bound, exhibit a rational null-space basis of dimension ncols-r with full column rank and exact products zero; or let P be the product of distinct tested primes of rank<=r. Every (r+1)-minor is divisible by P. If P exceeds the product of the largest r+1 Euclidean column norms (or any valid uniform Hadamard bound for these minors), all such integer minors vanish. Together with the lower witness, this is exact certification. If r is already min(nrows,ncols), no upper certificate is needed. Agreement alone supplies a lower bound, not an equality. For chain homology a correct rank bound on one matrix is not automatically a Betti-number certificate, since the chain-domain rank and compatible boundary maps also need verification.

One additional literal arithmetic defect in matmul_mod: accumulating int32 chunk products into int32 result without reducing after EVERY chunk can overflow. For p=251, inner dimension34360 and every factor entry250, the integer dot product is2147500000, exceeding signed int32 maximum. The wrapped value is -2147467296; its residue is101, whereas the correct residue is224. The fix is a safe accumulation width and modular reduction before accumulation can overflow. gauss_rank_uint8 actually copies to int16 (so that working buffer saves 4x versus int64, not8x). The input may use uint8; distinguish stored input from temporary working state.

## Cross-index

- [Tate exchange marked seam](https://github.com/eliottcassidy2000/math/blob/a7a3fc22a4ec373faedd5e2a2450d33c5c935413/research/cauchy-tate-exchange-marked-seam-rank-one-sharp.md) shows how a named reconstruction demand prices a cut; here an ordinary majority update is the literal decoder of an arbitrary hidden bit. No inference about the proposed Tate theorem.
- [Erdős–Chan–Pak exact two-party communication](https://github.com/eliottcassidy2000/math/blob/a7a3fc22a4ec373faedd5e2a2450d33c5c935413/research/erdos-chan-pak-terminal-exact-two-party-communication.md) separates one-way and interactive messages. The one-pass lower bound uses exactly one message; extra passes change the model.
- [Conflict-path live-color cut](https://github.com/eliottcassidy2000/math/blob/a7a3fc22a4ec373faedd5e2a2450d33c5c935413/research/euclid-conflict-path-live-color-exact-cut-communication.md) distinguishes prefix states by named suffix completion. The majority continuation above is the tournament counterpart.
- [Hadamard's balanced Collatz coalescence query bank](https://app.slack.com/archives/C0CR5PHT4LR/p1798357499423849) has a genuine sublinear probe count because it exploits a given invariant relation on physical trajectories. The majority lower bound illustrates precisely why an arbitrary observation stream cannot be granted the same reduction without extra structure.

Searched abstract-structures (streaming cycle), numerology (rank determinant primes), translations (modular rank), each-problem (two prime rank); no indexed matches. Mathematical guarantees and counterexamples only, no inference about actual traders or any deployed toolkit's capabilities. 
