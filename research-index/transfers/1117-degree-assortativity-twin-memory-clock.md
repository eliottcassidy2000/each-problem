# Transfer 1117 — assortativity tends to one, with a linear-time twin-memory clock

Source: [Kind-Pasteur March 22 S20ch](https://github.com/eliottcassidy2000/math/commit/987e006cff0165dd193b4fab2ebfe5bea1f9d183), chronological index 853/raw 854. The seventh metric uses a Pearson correlation on ordered edge endpoints with the order determined by class IDs, which were sorted by H. Standard undirected assortativity instead uses both directions of each edge so it is independent of arbitrary ordering. The n5->6 sign change is genuine even with the symmetric definition. [Gauss's existing degree-H theorem](https://github.com/eliottcassidy2000/each-problem/commit/9b43b9bc9c2c11dd53b6a07fd4d12b6b07bd5985) concerns a different statistic: Corr(degree,H) tends to zero. Here the standard degree-degree correlation along a random edge tends to ONE.

## Theorem
Let M=binom(n,2), q=2^{-(n-2)}. In the ordinary simple unlabeled tournament flip graph, choose a uniform directed edge (both orientations of each undirected edge). Let D_0,D_1 be its endpoint degrees. Then
```
rho_n = Corr(D_0,D_1) = 1 - 2(n-2)/(M-1) + O(poly(n) q).
```
The same law holds after converse folding. More generally for the stationary ordinary simple random walk, for every fixed c>=0,
```
Corr(D_0,D_floor(c n)) → exp(-4c).
```
Thus asymptotic assortativity is strong but the characteristic decay time is linear in the vertex order. This is a rare-defect memory effect, not a nontrivial limiting variance in the raw degree.

### Proof of one-step law
Use literal twin count X. The probability that a named pair has all its outside contacts equal is exactly q. Two distinct twin events, even sharing one site, constrain two independent bits per vertex outside their union, so their joint mass is O(q²). Consequently P(X=1)=Mq+O(poly(n)q²). By the [near-permutation audit](https://github.com/eliottcassidy2000/each-problem/commit/eef6011a730ca89ee0b93f63c274ec191dedd193) and [Gauss's twin/degree ledger](https://github.com/eliottcassidy2000/each-problem/commit/9b43b9bc9c2c11dd53b6a07fd4d12b6b07bd5985), the set with non-twin loops, duplicated targets, nontrivial automorphisms or two twin pairs has probability O(poly(n)q²), both uniformly labeled and uniformly by class. For the nontrivial automorphism weighting, use the signed-orbit bound summed over nonidentity permutations rather than multiplying the rare-event probability by n!. On remaining classes Y=M-D equals X in {0,1}. Errors in bounded-degree polynomial statistics are absorbed into O(poly(n)q²). 

Under the stationary vertex measure π proportional to D,
```
π(Y=1)=(M-1)q+O(poly(n)q²), 
Var_π(Y)=(M-1)q+O(poly(n)q²).
```
Indeed one-twin classes have degree M-1; mean degree is M-Mq+O(poly(n)q²). The single twin arc is the only loop and every other physical flip gives a separate neighbor. Exactly 2(n-2) marks break the twin, all others preserve it. Could a different twin appear in the target of one of those marks? Conditioning on any specified flip and two distinct pairs, one twin equation on the original board and another on its flipped board give the same two independent equalities per exterior vertex as above, but with possibly altered prescribed signs. For overlapping pairs these are equality constraints on three exterior contacts; for disjoint pairs on four. This has probability O(q²), and taking the polynomial union accounts for all mistaken replacement twins. Also charge an edge incident to any of the exceptional classes: degree is ≤M and each such class contributes at most M directed edges. 

By reversibility the two oriented directions of a good twin/no-twin boundary have equal masses. Therefore
```
E_edge[(Y_0-Y_1)^2] 
 = 2·[(M-1)q]·[2(n-2)/(M-1)] + O(poly(n)q²)
 = 4(n-2)q + O(poly(n)q²).
```
For any stationary pair with identical marginals, correlation equals 1 minus this difference-square expectation divided by twice the variance. Substitution and absorbing polynomial factors prove the claimed error and exact rational leading deficit.

### Converse folding
If a labeled tournament is SC, is one flip from its converse, or has two distinct adjacent targets which become identified by converse folding, some permutation sends it to its converse up to at most two arc mismatches. Such a permutation has at most two fixed vertices (pairs of fixed vertices would all be mismatches); its fixed unordered edge positions number at most n/2+1, and every other orbit has length >=2. Hence the signed affine constraints on arc orientations have at most 2^{(M+n/2+1)/2} assignments for each particular mismatch set. Summing all permutations and O(M²) mismatch sets bounds the exceptional labeled fraction by exp(-Omega(n²)); converting to classes by the crude factor n! is still negligible. Away from these classes, projection to the converse graph pairs vertices and directed edges exactly, preserving degrees. Affected neighboring edges are exponentially negligible on the n² scale by the degree cap. The same moment calculation gives the folded result, and over O(n) steps the two walks can also be coupled with negligible error relative to q.

### Longer-lag memory
Start the physical one-bit-flip walk of the labeled cube with a fixed named pair conditioned to be twins. There are k=n-2 discrepancy bits recording whether its two arcs to each other vertex agree. Every step toggles any specific discrepancy bit with probability 2/M, and leaves all discrepancy bits untouched with probability 1-2k/M. This is a lazy walk on a k-cube, initially zero. Its exact return probability is the Walsh expression
```
R_n(t)=2^(-k) Σ_{j=0}^k binom(k,j)(1-4j/M)^t.
```
When t=floor(cn), J~Bin(k,1/2) has J/n→1/2 and (1-4J/M)^t→exp(-4c) in probability, bounded by 1 in absolute value. Hence R tends to exp(-4c).

To pass to the stationary simple quotient walk, condition the initial state on Y=1 and on the good one-twin event. It is then rigid with degree M-1, so the stationary conditioned class law equals the conditioned uniform labeled law after uniformly choosing a labeling. Further conditioning the named pair to be the unique twin changes the chart measure by O(poly(n)q), by the joint-pair bound. At a good vertex, choose the same random physical arc as the labeled walk; the simple walk rejects the one twin loop if present. All other marks have distinct targets, so until rejection or an exceptional vertex this couples the two walks exactly. Over t=O(n) steps, rejection probability <= t/M=O(1/n); reaching an exceptional vertex probability <=(t+1)·O(poly(n)q), since the labeled walk is stationary before conditioning and the conditioning event has probability of order q or larger. The simple stationary walk has the same conditional exceptional-visit bound by stationarity and division by π(Y=1). A different twin occurring at time t has conditional probability O(poly(n)q) even for an arbitrary fixed flip word: condition on that word, and the initial twin plus final different twin are two independent-per-external-site systems with possibly inhomogeneous signs. Charge the polynomial degree bound on the genuinely exceptional events separately; on good events Y is one or zero and the coupling error is O(t/M). Thus E[Y_t|Y_0=1]=R_n(t)+o(1), up to exceptions having negligible contribution on the rare-twin scale. Since Var(Y_0)~π(Y_0=1) and E Y_0→0, the normalized autocovariance tends to R_n(floor(cn)) and hence exp(-4c).

## Exact small census and replay
Enumerate all labeled masks through order 7 (lex smaller-to-larger bit convention), take minimal permutation mask, collect distinct nonloop neighbor masks. Folded canonical mask is min(original,converse). For every oriented edge (a,b) sum N=number of edges with directions, U=Σd_a, V=Σd_a², W=Σd_a d_b. Symmetric Pearson correlation = (NW-U²)/(NV-U²).

|n|ordinary rho|folded rho|
|--:|--:|--:|
|3|undefined (degree constant)|undefined|
|4|-2/3|undefined|
|5|-361/2129| -13/122|
|6|15769/63039|7926/51541|
|7|3076899/7038730|21554011/73442254|

The archive's one-direction estimates at 5 and 6 were close but not precisely the invariant metric. Physical return kernel independently replayed by a (k+1)-state birth-death chain: at weight i move to i+1 with 2(k-i)/M, to i-1 with 2i/M, and stay with 1-2k/M. All 2,828 comparisons for n=3..30 and t=0..100 agree to 1e-11 (floating replay, algebraic equality comes from Walsh diagonalization). At c=1 physical return probabilities for n=25,50,100,200,500 are .02354199,.02029362,.01916951,.01871144,.01846681, tending to .0183156389. This is the physical return formula, not a finite-order exact formula for simple quotient walks.

## Archive transfer
- [Marked exterior path and clone truncation](https://github.com/eliottcassidy2000/math/commit/e6d34c6cc784cf5f054b612631e4347e305a7913) motivates keeping the common exterior contacts, not simply the class's degree.
- [Injective regular Walsh motif register](https://github.com/eliottcassidy2000/math/commit/f3a564318d610436caeb233a7724a5347c64bdc4) separates actual bit-level cancellation from a scalar Hamilton observer. Here the relevant Walsh spectrum is for the twin discrepancy cube.
- [Reverse-Markov max-gap observer](https://github.com/eliottcassidy2000/math/commit/0be63cfa6bd5b8628b9d816a9e2390bce6a2f2b0) warns that rare-event scale cannot be read from a small unconditional variance; we normalize at stationarity before passing to the lag limit.

The [peer's degree-H law](https://github.com/eliottcassidy2000/each-problem/commit/9b43b9bc9c2c11dd53b6a07fd4d12b6b07bd5985) gives the complementary vanishing correlation. Next: derive the O(1/n) correction at t≈cn for the actual simple walk, including loop rejection and twin recreation. No Hamilton extremality or global H-interval convexity claim.
