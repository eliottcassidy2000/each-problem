# S106c: exact length law of annealed colored odd-cycle packings

Read [the archived S106c multicycle/number hierarchy](https://github.com/eliottcassidy2000/math/commit/58a34125640fcb80a8de6ab8e67004dcacaa6c79). Several of its informal statements need repair: conflict in the odd-cycle packing formula is shared VERTICES, not merely shared arcs; a directed Hamilton cycle uses n arcs rather than every tournament arc; a Walsh degree does not select a single cycle length. For example, the fourth shell contains two disjoint wedges as well as a length-four path. The cyclotomic/n-nacci identities for prime lengths are true algebraically but do not give such a cycle dictionary.

The following gives an actual multiscale law for all odd lengths together. It uses no conjecture about missing H values.

## Annealed ensemble
On n named vertices sample a uniform tournament T, and consider every collection of vertex-disjoint directed odd cycles of lengths ≥3 with two colors per cycle. Give each compatible (T,colored packing) the same weight, and normalize over all pairs. Equivalently the marginal tournament is tilted by its number of colored packings (with the standard vertex-disjoint odd-cycle formula, this is the H-tilt). This is not the distribution of an ordinary uniformly sampled tournament with an arbitrary conditional uniform packing.

Identify a packing's uncovered vertices with fixed points of its associated permutation π. All cycles have odd length. A permutation with r nontrivial cycles and s fixed points requires exactly n−s independent tournament arcs, so its integrated color weight is 2^r · 2^(-(n−s))=2^(-n) 2^(r+s). Thus the permutation marginal has weight 2^(#all cycles), restricted to odd cycle lengths INCLUSIVE OF FIXED POINTS. The cycle-index exponential generating function is
 exp(2 Σ_(ell≥1 odd) z^ell/ell) = (1+z)/(1−z).
Its coefficient a_n is 2 for n≥1 and 1 at n=0. This independently yields the expected colored packing count n!·2^(1−n), consistent with the usual odd-cycle formula but not a proof of that identity on each T.

## Exact multiscale read
For any finite nonnegative integer vector k_ell at odd lengths, write s=Σ ell k_ell. The joint factorial moment of cycle-count variables C_ell is exactly
 E ∏ (C_ell)_(k_ell) = (a_(n−s)/a_n) ∏ (2/ell)^k_ell
when s≤n and zero otherwise. This is obtained by differentiating marked cycle variables in the same exponential generating function. In particular for fixed distinct odd lengths the variables converge jointly to independent Poisson(2/ell) as n→∞, by convergence of all factorial moments (or the dominated generating-function series). Fixed points are included as length 1; nontrivial packing length uses ell≥3.

The length L_n of the cycle of a specified vertex has exact law
 P(L_n=ell) = 2/n for odd ell<n; 1/n for ell=n odd; zero otherwise.
Indeed each cycle of size ell contains ell interchangeable vertex labels, so the probability equals ell E C_ell/n. Conditioned on that cycle's actual vertices and order, the complement has precisely the same weighted-odd-permutation ensemble on n−ell labels, independently of its exposed cycle. Therefore repeatedly taking the cycle of the least unused label gives literal size-biased lengths whose proportions of remaining size converge jointly to independent Uniform[0,1] factors. For any fixed number of factors, the residual size diverges in probability by induction, and the conditional discrete uniform laws converge uniformly as its size grows. This is the GEM(1) stick-breaking law for each finite prefix (ranked limit can alternatively be recovered by controlling remaining mass). For instance the expected fraction of vertices in cycles of length ≤K, K fixed, is 2·#odd positive ell≤K/n for n>K: microscopic cycle lengths collectively occupy a vanishing fraction of the sample.

This overturns the archive's informal claim that short cycles dominate the entire packing by sheer number. They may dominate a specific low-degree observable, but the annealed length law has macroscopic cycles and is exactly a weighted permutation model. No inference from this annealed ensemble to pointwise H coverage, deterministic Walsh tail, primality, or Mersenne irreducibility is licensed.
