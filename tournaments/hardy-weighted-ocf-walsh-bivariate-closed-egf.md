# Weighted OCF Walsh coefficient via bivariate blocks

Source [S35c4](https://github.com/eliottcassidy2000/math/commit/2ec0342397eb05711cc155c4dfc81bbb75cce8e3) proves general-r factorization at weight 2. Here retain the entire formal weight x, i.e. independence polynomial I_T(x) of the directed odd-cycle overlap graph.

For an even-path forest S with 2a edges and r nontrivial components, B=n−2a and m=B−r, let epsilon be its common traversal sign. Then

[I_T(x)]_hat(S) = epsilon·2^(r−2a) r! m! [y^r z^m] exp((1−x/2)z) ((1+(z+y)/2)/(1−(z+y)/2))^(x/2).

Proof: contract the named even paths to r labeled mandatory blocks, each with two possible orientations. Their actual extra 2a edges supply factor 2^(−2a). The remaining m vertices are ordinary singleton labels; they may be unused (EGF exp z). Any odd cycle compresses to an odd-length cyclic order of blocks, with factorial cycle factor (h−1)! and 2^(−h) for h compressed vertices. A one-block cycle is forbidden if its block is an ordinary singleton but allowed if its block is a marked path (actual length≥3). Hence the cycle EGF is
x(Σ_{h positive odd} ((z+y)/2)^h/h − z/2)
=x(atanh((z+y)/2)−z/2).
Taking a set of disjoint cycles and unused singleton labels gives the displayed EGF. Every marked block must be on a cycle, and the labels enforce disjointness; each named forest occurs uniquely in this enumeration. No orientation sign changes for even blocks. Odd-length path blocks cancel separately by reversal; any closed component equal to an entire odd cycle also cancels by reversing that cycle. Thus all other forest types or nonforests vanish.

At x=2 the exponential disappears. The rational factor is (1+(z+y)/2)/(1−(z+y)/2), with coefficient 2/2^B in degree B≥1. Therefore the coefficient becomes epsilon·2^r B!/2^(n−1), exactly the Hamilton path amplitude. This recovers the elementary OCF equality from a single weighted species formula.

At x=0 the EGF exp z has no y terms, consistent with a constant function. For general x the rank is not reduced to one scalar: different r can have different coefficient polynomials. This formula encompasses the [simple cycle amplitude](https://github.com/eliottcassidy2000/each-problem/commit/e902bfc3184926dc8325cc3aa2a5adfc0c4ca75a) as its linear x coefficient and the archived [marked cutting argument](https://github.com/eliottcassidy2000/each-problem/commit/12697da3a923736f90a478cd5f40379a14696a95) as a related labeled-block use.

No new claim about the uniform high-degree Hamilton tail or nonrealizable pack vectors.
