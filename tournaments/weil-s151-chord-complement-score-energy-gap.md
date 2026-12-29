# S151: the path-preserving chord-complement walk has an exact slow score-energy mode

Chronological transfer 523/5415, index 5168, S151, frozen source 7aa86d85a019c1b5744e217af7c38e608234b470. Extend [the reversible path walk](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session151_spectrum_metagraph_20261103/bridges/OVERLAP_AND_PATH_WALK.md). This is the walk choosing a uniformly random Hamiltonian path then reversing all other arcs. It is not the vertex-refresh walk or the elementary one-arc flip walk.

Let n>=3, s_i=outdegree(i)-indegree(i), F(T)=||s||^2. Under the stationary H-size-biased law pi(T) proportional to H(T), with T' one chord-complement step, the exact statistics are

    E F = n^2-3n+4,
    Var F = 2(n-2)^2(n-3)+8(n-1),
    E [(F(T')-F(T))^2] = 32(n-1).

Since F is isomorphism and converse invariant, its Rayleigh quotient is identical on the labelled, original class and converse-merged walks, with actual multigraph multiplicities. In particular on each entire state space the spectral gap (1 minus the second-largest eigenvalue, with eigenvalues counted with multiplicity) satisfies

    gap <= 8(n-1)/[(n-2)^2(n-3)+4(n-1)] ~ 8/n^2.

If the walk is reducible this is a valid upper bound (gap zero); it does not assert connectedness. For any nonzero real vector a with sum a_i=0, the named linear score contrast a.s has stationary lag-one correlation

    -1 + 4/(n^2-3n+4).

Thus there is also a near-minus-one mode on the labelled walk, with slow sign-alternating memory. This linear contrast generally does not descend to unlabelled classes. Both results are Rayleigh tests, not claims that these observables are exact eigenfunctions.

## Proof

Stationary sampling of (T,P) is uniform over labelled tournaments with a marked directed Hamiltonian path: pi(T)/H(T) is constant. Therefore first choose a uniform vertex permutation P and make all nonpath arcs independent fair signs. Let B be the vertex-edge incidence matrix of the undirected complete graph with arbitrary fixed edge orientations; each column b_e is +1 at one end and -1 at the other. Write w=e_start-e_end and let z=sum_{e not in P} b_e epsilon_e be the signed score contribution of independent chords. Then s=w+z and s'=w-z. Conditional on P,

    F-F'=4 w.z,
    E||z||^2=2|E(chords)|,
    Var(w.z)=sum_{e not in P}(w.b_e)^2 = 2n-2.

The last identity uses BB^T=nI-11^T, and subtracts the two distinct path endpoint edges, each having squared inner product one when n>=3. Hence EF=2+2|E(chords)|=n^2-3n+4 independent of P, and E(F-F')^2=16(2n-2).

The centered quadratic part of ||z||^2 is 2 sum_{e<f} epsilon_e epsilon_f (b_e.b_f); it is orthogonal to the linear part by independent sign parity. Its variance is four times the number of adjacent unordered chord-edge pairs. The chord graph has two vertices of degree n-2 and n-2 vertices of degree n-3. That adjacent-pair count is 2 binom(n-2,2)+(n-2)binom(n-3,2)=(n-2)^2(n-3)/2. Thus Var F = 4 [(n-2)^2(n-3)/2] + 4(2n-2). The mean is path-independent, so averaging conditional variances gives the same global variance. Reversibility gives the Dirichlet energy E(F-F')^2/2. The variational principle for the centered F gives the stated gap bound, including both quotients since F and its two-point law survive folding.

For the linear contrast, exchangeability of s and sum_i s_i=0 imply Cov(s)=(EF)/(n-1)(I-11^T/n). Also s+s'=2w; the uniform ordered endpoints give E[(a.w)^2]=2||a||^2/(n-1). Therefore 2 Var(a.s)+2 Cov(a.s,a.s')=8||a||^2/(n-1), proving the lag correlation. No assumption of independent tournament scores is made.

## Independent finite replay

Enumerate the 33866 fixed-path chord sign assignments at n=3..7 and calculate both signed-score norms directly, rather than invoking the covariance formula. Values (n,mean,variance,squared step):
- 3, 4, 16, 64
- 4, 8, 32, 96
- 5, 14, 68, 128
- 6, 22, 136, 160
- 7, 32, 248, 192
The all-order proof does not use these finite data.

Three archive lenses: [overlap/line involution](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session151_spectrum_metagraph_20261103/bridges/OVERLAP_AND_PATH_WALK.md), [colored marked-path incidence](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session151_spectrum_metagraph_20261103/incidence/INCIDENCE.md), [black doubled bundles](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session151_spectrum_metagraph_20261103/metagraph/STRUCTURE.md). The peer's [symmetric Hamilton spine](https://github.com/eliottcassidy2000/each-problem/commit/a77f7686632a46b624f196dc3cbe8eee79df27b5) also puts physical endpoint marks ahead of class averaging. Here those two endpoint marks are exactly the entire sum-score change under a chord complement. The score norm is a surviving slow observable even after forgetting the endpoint labels.
