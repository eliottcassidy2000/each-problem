# S5994: blue loops are quadratically exponentially rare, not merely degree-balanced

Source [blue degree boundary](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_exponent_dimension_20261117/metagraph/BOUNDARY.md) shows odd-order blue lines toggle directed-triangle parity and hence have no loops; even-order loops require d(s)−d(t)=1. [Two-reflection dimensions](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_exponent_dimension_20261117/metagraph/PROOF.md) give typical rigidity in the fixed blue-frame measure. We count the exact degree gate and prove a much stronger unconditional upper bound on actual loop incidence.

Work with a uniform literal blue tiling on the directed Hamilton frame 1→...→n, i.e. tournament T with reversal r(i)=n+1−i as anti-automorphism. The off-frame reversal edge-orbits have independent fair orientation bits (each orbit is a singleton or a pair). Write T' for its framed complement.

**Theorem.** The directed-triangle difference c3(T')−c3(T) is exactly 2B−(n−2) in distribution, B~Bin(n−2,1/2). Conditional on the closed frame (n→1), its mean is −1; conditional on open it is +1. At even n the probability of passing the necessary zero-difference gate is binom(n−2,(n−2)/2)/2^(n−2), of order n^(−1/2). However the actual probability of an isomorphism/converse-merged blue loop satisfies

    Pr(loop) <= 2^(−3n²/32+O(n log n)).

This does not assume rigidity: it bounds every possible relabeling simultaneously. It is an incidence-weighted estimate on literal blue lines, not a uniform distribution over merged nodes.

## Exact degree gate

The source gives c3 difference = d(1)−d(n)−1. Reflection imposes d(1)+d(n)=n−1. Each of the n−2 off-path edges incident to vertex1 belongs to a distinct unconstrained reversal variable (only the edge 1→2 is fixed among its incidents; the edge 1,n has singleton orbit). Hence d(1)=1+B and the formula follows. Closure sets the 1,n variable to zero in the outgoing count; opening sets it to one. The rest remain independent fair bits. The conditional means and central binomial gate follow immediately.

## Stronger loop test without rigidity

Since T is self-converse, a converse-isomorphism T→T' is equivalent to an ordinary isomorphism T→T'. Also converse of T' differs from T exactly on the n−1 standard path edges, because the framed complement flips precisely the off-frame edges. Therefore a loop would give some vertex permutation sigma with sigma(T)=T^path, where T^path flips precisely those path edges.

Fix such a candidate sigma. Its fixed vertex set F cannot contain both endpoints of a standard path edge: that edge would have to change but its endpoints are fixed. Thus |F|<=ceil(n/2). The set G={v:sigma(v)=r(v)} is the fixed set of r sigma. If u,v lie in G, the transported edge orientation at {r(u),r(v)} is the original one, but T itself has the opposite orientation by the anti-automorphism property. Consequently the target pair MUST be a path edge so that T^path corrects it. Reversal preserves the unordered path edges. Thus every unordered pair inside G is a path edge, forcing |G|<=2. These two facts are necessary for any possible sigma regardless of extra automorphisms.

Call an unordered edge e self-orbit if sigma(e) equals e or r(e). The first condition fixes that unordered pair under sigma: it occurs only for two vertices of F or a transposition of sigma. The second fixes the pair under r sigma: it occurs only for two vertices of G or a transposition of r sigma. Consequently the number of self-orbit edges is bounded by binom(ceil(n/2),2)+n+1. Discard all path edges and their preimages (O(n) more). At least

    N = binom(n,2)−binom(ceil(n/2),2)−O(n)
      = 3n²/8−O(n)

remaining unordered edges give constraints between TWO DISTINCT independent off-frame reversal variables: the transported orientation must equal the target orientation, with fixed sign depending on representative convention. This is a system of XOR equations on fair independent bits; no variable occurs as source more than twice (its reversal orbit has size <=2), or as target more than twice (sigma bijective on pairs). The multigraph of these nonloop equations therefore has degree <=4 counting multiplicity.

On a connected component of v>=2 variable nodes and e constraints, e<=2v, and a spanning tree gives v−1>=v/2>=e/4 independent XOR equations. If inconsistent the probability is zero; otherwise at least N/4 independent fair equations must hold. Hence fixed sigma passes with probability <=2^(−3n²/32+O(n)). Union over all n! permutations proves the theorem. Notice no reliance on the source typical rigidity rate: those exponentially rarer ordinary symmetries cannot evade the quadratic relabeling constraints.

The exponent coefficient is an upper-bound certificate, not asserted sharp. The exact polynomial-size zero gate compared with this exponential loop bound isolates a large amount of hidden combinatorial information beyond the triangle count. Three source hooks: degree-boundary triangle color, sharp two-reflection support costs n−2/2n−7, and closed-frame mean Hamilton surplus 8/[n(n−1)]. Shannon's unframed full-versus-folded automorphism rarity and Parmenides's triangle projection of random H are complementary measures; here the actual quotient-loop event requires much more than the scalar fluctuation register.
