# S97: a universal Steiner-line Hamilton ensemble with explicit e correction

AI-assisted transfer 1034. Actual [S97 receipts](https://github.com/eliottcassidy2000/math/commit/2e300257f7ac5e53b4386ed10262550989add45b), [script](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/quaternion_octonion_tournament.py), and surviving [81-line output tail](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/quaternion_octonion_tournament.out) read. The archive's [later fixed-Fano cube, code, and tetrahedral seam](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/fano_tournament_move_quotients_20261021/session23b-fano/README.md) already establishes the 128 Fano orientations and Hamming-code split. The new result extends the orientation ensemble to an arbitrary Steiner triple system (STS), not merely the Fano plane.

Let D be any STS(n), meaning triples partition all unordered vertex pairs. Independently choose one of the two directed-cycle orientations for every block. Every resulting tournament is regular since each vertex belongs to (n-1)/2 triples. Its cyclic triples number n(n^2-1)/24; the designated blocks are n(n-1)/6, leaving exactly n(n-1)(n-3)/24 additional cyclic triples. At n=7, all seven Fano line cycles are therefore literal physical cycles, and seven additional triangles are inevitable. The source's claim the Fano incidence cannot embed in a tournament is false, as the later archive independently states. It is the fullness of an odd-cycle conflict graph that fails, not embedding of marked lines.

**Universal averaged Hamilton theorem.** For every STS(n), uniformly in its design as n tends to infinity,

    E_D H / [n!/2^(n-1)] = e [1-3/(2n)+O(n^-2)].

Here the expectation is over the independent cyclic block directions, not over all regular tournaments or all STS. It does not assert that any extremal tournament is in this ensemble.

Proof: take a uniform vertex permutation pi. Let R count consecutive triple windows that are blocks of D. A permutation's n-1 successive edges demand one independent orientation coin per distinct Steiner block encountered. Reusing a block means exactly two adjacent edges in that block and the orientations are compatible (a directed length-two path uniquely fixes cyclic orientation). Three edges cannot occur because the permutation does not revisit vertices. Therefore the probability the permutation is Hamilton is 2^(-(n-1-R)); the ratio in the theorem is E 2^R = sum_q E binom(R,q).

For every fixed q, the marked start positions of q selected triple windows cannot differ by one (would force the same Steiner block twice with four distinct vertices). Their start gaps can be two, creating a run of overlapping triple windows, or at least three. If c clusters contain q windows, the total physical support is 2q+c and the number of placements is binom(q-1,c-1)binom(n-2q,c). In a cluster, at each new window the third vertex is uniquely determined by the first two; ignoring distinctness gives at most n^(q+c) assignments to all cluster vertices. Thus its occurrence probability <=n^(q+c)/(n)_(2q+c) <= e^(3q)n^-q, using (n)_m >= (n/e)^m for m<=n. Since all start banks number at most n^q/q!, uniformly

    E binom(R,q) <= e^(3q)/q!.

This provides a summable dominating tail and a quantitative factorial cutoff.

We now keep all order-1/n terms. Suppose q<=n^(1/4) (the larger q tail is smaller than every power of n by the preceding bound). The following estimates have absolute implied constants times the displayed polynomial in q, uniformly over all exposed vertices and all designs.

(1) c=q, all windows disjoint. For t=3j already exposed vertices, the count of blocks avoiding them is
    b - t(n-1)/2 + binom(t,2) - (# blocks contained in the t-set),
where b=n(n-1)/6. This is exact by inclusion-exclusion on vertex incidence and uniqueness of the block on a pair. The last quantity lies between 0 and binom(t,2)/3. Dividing six times the displayed count by (n-t)_3 gives probability n^-1[1+2/n+O((q+1)^2/n^2)] uniformly. In fact the first-order t terms cancel. The q conditional probabilities multiply to
    n^-q[1+2q/n+O((q+1)^3/n^2)].
The number of disjoint marked placements is binom(n-2q,q)=n^q/q![1-(5q^2-q)/(2n)+O((q+1)^4/n^2)]. This is the product of q factors 1-(2q+i)/n, whose quadratic remainder is bounded by O(q^4/n^2) in the stated q range. Their combined contribution is 1/q![1-5q(q-1)/(2n)+O((q+1)^4/n^2)].

(2) c=q-1, exactly one overlap. There are (q-1)binom(n-2q,q-1) placements. At a window sharing its first vertex with the preceding one, each other used vertex excludes at most one of the (n-1)/2 lines through it; at most O(q) choices are lost. The two new vertices are an ordered pair, so the conditional probability is n^-1[1+O(q/n)]. All disjoint windows have the analogous bound, hence total occurrence probability n^-q[1+O(q^2/n)]. Multiplying gives contribution q(q-1)/(n q!)+O((q+1)^4/(n^2 q!)).

(3) c<=q-2, at least two overlaps. The placement formula above, with j=q-c, is at most
    n^q/q! * (q^2/n)^j/j!,
and each placement occurs with probability <=e^(3q)n^-q. Summing j>=2 contributes O(e^(3q)(q+1)^4/(n^2 q!)), uniformly.

Combining gives
    E binom(R,q)= (1/q!)[1-3q(q-1)/(2n)] + O(e^(3q)(q+1)^4/(n^2 q!)).
The q=0,1 identities are exact; in fact E R=1 and E binom(R,2)=(n-5)/(2(n-2)). Summing the uniform errors over q and adding the factorial tail proves the claimed expansion, since sum q(q-1)/q!=e. The same factorial estimates prove convergence in distribution of R to Poisson(1). This gives an actual source of e from the Fano/Steiner block geometry, unlike identifying e with a scalar tournament maximum.

Independent literal permutation counts: for PG(2,2) on 7 points, R histogram [1008,3024,1008,0] (total 5040), weighted sum 11088 and normalized Hamilton mean 11088/5040=11/5, matching E H=173.25. For the affine plane AG(2,3) on 9 points, R histogram [93312,186624,72576,10368,0] (total 362880), weighted sum 839808 and normalized mean 839808/362880=81/35. At each permutation window count collinearity by xor=0 on F2^3 nonzero vectors or vector sum=0 on F3^2 with distinct vertices. No random sample.

The Cayley-Dickson algebra association does not follow from the number of orientations: arc flips are XOR and associative, and lexicographic tournament composition is associative up to canonical reassociation of tuples (first differing coordinate determines the edge). Evaluating a real-coefficient single-variable polynomial at a quaternion or octonion unit remains in its two-dimensional associative subalgebra. Genuinely noncommutative observations would need ordered multivariate edge weights; the STS ensemble instead uses an actual combinatorial carrier. No proof of Chan-Pak, Sierpinski minimality, or octonion division algebra equivalence follows.
