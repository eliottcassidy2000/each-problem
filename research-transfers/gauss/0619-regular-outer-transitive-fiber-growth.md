# Transfer 619 — exponential growth law for transitive-fiber inflation of every regular outer tournament

Source [KPS S81](https://github.com/eliottcassidy2000/math/commit/2b50eaca19ddb36afd2e4b6ec8e313125bd619e2), where lexicographic product multiplicativity fails as soon as the outer path can revisit a nontrivial fiber. The [exact substitution boundary](https://github.com/eliottcassidy2000/each-problem/commit/8ae71e259126d6a805b2ed190c300321c05fc152) already classifies when multiplication is valid. We keep the full walk stock and extend the cyclic-three-fiber asymptotic to every fixed regular outer tournament.

Let R be a regular tournament on a=2d+1≥3 names, outdegree d. Inflate every vertex to a transitive fiber of size b (uniform arcs between fibers). Write H_b for its Hamilton count and ρ=log(1+1/d). Then
`lim_(b→∞) ((H_b)/(b!)^a)^(1/(ab)) = 1/ρ,`
and, more precisely, log H_b = a log(b!)−ab log ρ+O_R(log b). In exponential scale all regular founders of the same order agree, but the polynomial factor and exact counts may still differ.

## Full run stock

A Hamilton path has a unique run skeleton, its ordered list of maximal same-fiber runs; consecutive skeleton labels follow an arc of R. If label i occurs r_i times, its b named vertices can be allocated to the ordered nonempty runs in r_i! S(b,r_i) ways, and each run's internal order is uniquely forced by transitivity. Thus for d_i(x_i)=e^(x_i)−1, the multivariate EGF for H with variable fiber sizes is the sum over all directed skeleton words of ∏_i d_i(x_i)^(r_i), together with 1 for the empty word. This uses the actual run count, not a product of independent Hamilton paths.

## Upper bound

On the positive diagonal x_i=x, the above EGF reduces to
`1+a(e^x−1)/(1−d(e^x−1))`
for x<ρ: there are a d^(k−1) skeleton words of length k. All coefficients are nonnegative, so H_b/(b!)^a is at most this diagonal value times x^(−ab). Choose x=ρ−1/b for sufficiently large b. The denominator has a simple zero at ρ, giving O_R(b) for the diagonal value, and x^(−ab)=O_R(ρ^(−ab)). This proves the logarithmic upper error.

## Polynomially accurate lower bound

Every regular tournament is strong: its SCC quotient is an ordinal sum, and distinct components cannot have equal outdegrees across the cut. Use an integer t and replace each arc of R by t distinctly labeled parallel edges. This directed multigraph is Eulerian with outdegree r=dt. Fix a root and choose an in-arborescence toward it. At each nonroot vertex reserve one designated copy of its tree arc as last exit; order the other r−1 outgoing edges arbitrarily. At the root order all r. Following the next unused edge in local order gives a full Euler tour from the root: any premature stop must occur at the root by balanced degrees, and unused edges then form a balanced residual; the unused last-exit tree from any vertex with residual outgoing edges leads to residual outgoing edges at the root, contradiction. Thus at least r!((r−1)!)^(a−1) labeled tours exist. Forget the parallel-edge labels, dividing by at most (t!)^(ad), and omit the final repeated root. This gives directed skeleton words with each founder name appearing exactly r times, whose number is at least exp(ar log d−O_R(log r)) by Stirling's formula.

Choose r a multiple of d nearest b/μ, where μ=ρ e^ρ/(e^ρ−1)=ρ(d+1), the mean of the positive integer law Pr(L=j)=ρ^j/[j!(e^ρ−1)], j≥1. Then |b−rμ|=O_R(1). This law has fixed finite positive variance, span one, and exponential tails, so the lattice local central limit theorem gives Pr(Σ_(1≤i≤r)L_i=b)≥c_R/√r for all sufficiently large b. Equivalently one can obtain this by the Fourier inversion near zero and exponential decay of the characteristic function away from zero. The run coefficient satisfies
`[x^b](e^x−1)^r = (e^ρ−1)^r ρ^(−b) Pr(Σ L_i=b) ≥ c_R d^(−r)ρ^(−b)/√b.`
For the balanced skeletons above multiply these coefficients across all a fibers. The factors d^(ar) cancel exactly with d^(−ar), giving H_b/(b!)^a ≥ ρ^(−ab) exp(−O_R(log b)). Together with the upper bound this proves the claim. This proof includes d=1 (the directed triangle); it does not assume an aperiodic random walk on the outer tournament.

## Interpretation and archive links

For the cyclic triangle ρ=log 2 and the balanced saddle predicts r_i≈b/(2 log 2), consistent with the [three-fiber run count](https://github.com/eliottcassidy2000/each-problem/commit/72ea30971c91dc81343a62948fd3cc086f659b42). For larger regular founders the critical fugacity depends only on d; the exact and subleading corrections retain founder structure, not its degree alone.

Three archive lenses:
* [Burnside exponent factorization](https://github.com/eliottcassidy2000/math/commit/ed2fb45c2cedf6366d4da7add5133cfbc2cb0c92) suggests counting named lifted realizations before forgetting multiplicity.
* [Hunter assembly](https://github.com/eliottcassidy2000/math/commit/049d0e54ae155a30a671382705ea2ff6350a0553) distinguishes local pieces from a global compatible witness; the last-exit tree certifies the whole walk.
* [Odd-cycle partial bit proofs](https://github.com/eliottcassidy2000/math/commit/3b812716ca2c45345234b293482e1467c1e4a549) keep actual count stock separate from an asymptotic surrogate.

The estimate is for a fixed regular outer R and b→∞; it does not provide exact integer coverage, Hamilton extremality, or the polynomial prefactor for arbitrary founders.