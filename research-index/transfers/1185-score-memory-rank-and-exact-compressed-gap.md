# Transfer 1185 — exact score-memory rank and spectral gap despite non-lumpability

Source [Opus S191, spectral projections](https://github.com/eliottcassidy2000/math/commit/2c2e4917d0f26d05404960fe766560bafb23385f). Orbit partitions under actual cube symmetries are Markov lumpings. Sorted score and Hamilton-count partitions in general are not; in particular the [prior exact score adjacency transfer](https://github.com/eliottcassidy2000/each-problem/commit/562121cd29c07543eea95ac117a74b3a071309d5) exhibits representatives of one score class having different available next classes. Nevertheless spectral compression is a genuine self-adjoint operator. The following captures exactly how much hidden linear state the named-score observation needs, and separates that memory from its preserved leading spectral gap.

## I. A joint law from just three consecutive observations

Let T_t be the stationary single-arc walk on the M=binom(n,2) labeled tournament cube, with uniform initial board. Write S_t for the named outdegree vector. For a fixed score s put X_e∈{0,1} for the literal direction bit of named edge e at time t, p_e=E[X_e|S_t=s] and C_s=Cov(X|S_t=s).

Conditional on the entire T_t, the previous and next flipped edges are independently uniform among all M edges (reversibility). Each of S_(t−1)−s and S_(t+1)−s identifies the unordered chosen edge e and its direction at t, since it has one +1 and one −1 in named coordinates. Thus conditional past/future joint matrix K_s, indexed by (e,a) with a∈{0,1}, is exactly
```
K_s[(e,a),(f,b)]=Pr(X_e=a,X_f=b | s)/M².
```
Let π_s indexed by (e,a) be its common marginal, and B be the 2M×M matrix with column e carrying +1 at (e,1), −1 at (e,0), zero elsewhere. Then
```
K_s−π_s π_s^T = M^(-2) B C_s B^T.
```
In particular it is positive semidefinite. Its rank is exactly rank(C_s), since B has full column rank. The rank of K_s is 1+rank(C_s): the covariance part has zero sum of rows, whereas π_s sums to one, and both contributions are PSD.

This gives an observable dimension, not a heuristic resemblance to Hodge theory.

## II. Exact rank from SCCs of a single representative

If a tournament with named score s has strong-component sizes k_1,...,k_h in its unique ordered SCC decomposition, then
```
rank(C_s) = Σ_i binom(k_i−1,2).
```
Hence the named-score process is conditionally independent across the center s iff all these sizes are singleton. For a strong n-tournament the three-observation matrix has rank 1+binom(n−1,2). Any hidden-state representation of the observations as a conditional mixture of independent past and future, with s fixed, needs at least that many latent states (sum of R rank-one product matrices has rank ≤R). This is a literal communication/representation rank budget; it does not establish a general complexity lower bound.

**Proof.** The rank of the covariance of a finite uniform fiber equals the dimension of the span of all differences of its points: a linear direction has zero variance precisely if it is constant on every fiber point. Fix T in the named-score fiber. The arcs where another representative differs, directed as in T, form a balanced digraph because the outputs have identical named degrees. Such a digraph decomposes into directed cycles, all inside the SCCs of T. Therefore intercomponent arcs never change, and the vector difference belongs to the usual divergence-free space on each complete underlying component. Its dimension is binom(k_i,2)−k_i+1=binom(k_i−1,2) for k_i≥1. The SCC partition is the same throughout the fiber: intercomponent arcs are fixed, and any all-one-way internal cut in another representative would have precisely the same cross count in the original (by identical named scores after removing the fixed intercomponent contacts), contradicting initial strong connectivity.

Conversely, reverse any directed simple cycle within a component of T; this gives an actual fiber point, so the signed cycle vector lies in the difference span. In a strongly connected directed graph every edge belongs to a directed cycle, so the sum of such cycles can be chosen strictly positive on every edge. Any real divergence-zero flow can be made nonnegative by adding a sufficiently large multiple of this flow; the resulting nonnegative circulation decomposes into directed cycles by the standard subtract-a-minimum-on-a-cycle algorithm. Subtract the positive multiple again. Hence these directed cycles span the entire real cycle space, proving rank equality, not merely an upper bound. The same proof extends to arbitrary fixed simple underlying graphs with oriented edges, replacing the sum by E_internal−n+#SCC.

## III. The information gap is genuine even as the state space grows

The exact stationary conditional mutual information of the named-score process (base 2) is
```
I(S_(t−1); S_(t+1) | S_t)
 = M^(-2) Σ_{e,f} E_{S_t} I(X_e;X_f | S_t=s).
```
Indeed the edge choices e,f are observed by the two increments, and are independent uniform picks even conditional on s. Conditioning on their choices leaves just the two edge bits. In particular the diagonal terms yield
```
I(past;future | present) ≥ M^(-2) Σ_e H(X_e | S_t)
                      ≥ [1−n log₂(n)/M]/M.
```
The last step uses independently uniform X before conditioning: H(X|S)=M−H(S)≤Σ_e H(X_e|S) and H(S)≤n log₂ n. The lower bound is (1−o(1))/M, not a claim of the exact leading constant of all off-diagonal terms.

## IV. Leading spectral gap is nevertheless preserved

Let P be the labeled cube transition and Π conditional expectation onto functions of an observer (orthogonal projection in the uniform L² space). The compressed K=ΠPΠ acting on this subspace is self-adjoint, stationary and reversible; it is the one-step Markov approximation. It is not generally the transition law for repeated observer steps. Indeed
```
ΠP²Π − (ΠPΠ)² = ΠP(I−Π)PΠ ⪰ 0,
```
with equality iff the observer subspace is P-invariant, i.e. a true strong lumping. For a reversible stationary walk this also proves that failure of lumpability gives actual two-step Markov failure somewhere.

For named score, each centered score is a sum of degree-one Walsh signs, and gives eigenvalue 1−2/M of K. Since the full cube has second largest eigenvalue 1−2/M, the usual (not absolute) spectral gap of the named-score compression is exactly 2/M.

For **sorted** scores, no invariant degree-one sign exists: transposing the endpoints of an edge reverses its single-edge character while fixing its support, killing the coefficient in any relabeling-invariant linear combination. Centered total signed score square Q=Σ_i (2d_i−(n−1))²−n(n−1) is a nonzero homogeneous degree-two Walsh polynomial for n≥3, and is sorted-score measurable. Its eigenvalue is 1−4/M, attaining the Rayleigh upper bound for every nonconstant invariant function. Thus the sorted-score compressed Markov approximation has exact gap 4/M=8/[n(n−1)], the same as the actual isomorphism and converse-merged orbit walks. This does NOT imply sorted scores or H values are Markov, that they are nested partitions, or that the compressed spectrum consists entirely of cube eigenvalues. The source's proposed 2/n gap and the blanket assertion about lumpings are incorrect. Likewise its hook/Jucys–Murphy identification is not used: the Jucys–Murphy eigenvalues are contents, not hook lengths.

## Replay
Enumerated all 33,866 labeled boards on n=2..6, grouped by literal named scores, took rank of all point differences modulo two and compared with the SCC dimension formula (the proved real upper bound makes equality of this modular lower bound sufficient to certify the real rank). All 3,270 named fibers match. Columns n | fiber count | memory-defect rank : number of fibers:
```
2 | 2 | {"0":2}
3 | 7 | {"0":6,"1":1}
4 | 38 | {"0":24,"1":8,"3":6}
5 | 291 | {"0":120,"1":60,"3":60,"6":51}
6 | 2932 | {"0":720,"1":480,"2":20,"3":540,"6":612,"10":560}
```

Archive lenses:
- [S167 metagraph one-step chain](https://github.com/eliottcassidy2000/math/commit/ce824374bcb428a507777bd91228d72eee3c9589) is the literal reversible carrier, before score projection.
- [Named score cumulants and finite covariance](https://github.com/eliottcassidy2000/math/commit/63f91454ea164f003d1b6933483024eb52910821) preserves individual score marks; this extends covariance to conditioning on the entire score fiber.
- [Capped cycle-reversal geodesics and common-facet obstruction](https://github.com/eliottcassidy2000/math/commit/1505217d89dc54d29a9d03a8dd402ed2048e6d9c) separates actual feasible moves from a formal span.
- [Quadratic circulation boxes in strong score fibers](https://github.com/eliottcassidy2000/each-problem/commit/b3b4dda8e25f1165e355f2e7322a5b6e9ab15728) realizes inter-score-level flows. Here the entire named edge covariance is recovered from two observable increments, even within a strongly connected fiber.

The open next experiment is the analogous rank and singular-value profile of the **sorted** score-conditioned joint law (especially on regular or nearly regular parents), where edge marks coalesce. No unrestricted path homology, Hamilton realization, or arithmetic proof follows.
