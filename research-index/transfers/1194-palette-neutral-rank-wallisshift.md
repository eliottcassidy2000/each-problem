# Transfer 1194 — full palette neutral fibers: a real higher-rank Wallis theorem

Source [Opus March 22 S200](https://github.com/eliottcassidy2000/math/commit/9a9cdc0d77515fc031b9f64d899375d018c8036b). The binary contiguous and prefix-sum identities in the archive are genuine binomial identities. The proposed ternary exponent from (1-x)^(-1/3), however, is not a consequence of replacing a binary palette by three colors or observing a group action. We give an exact physically defined ternary and general odd-palette comparison, with marked motifs and distinct exponents.

## Model

Let q=2r+1>=3. For each unordered pair of n sites independently choose a uniform label a in Z/q. The label seen in the reverse direction is -a. The score of a site is its whole histogram of incident directed labels (q coordinates, sum n-1). Flip a named pair by replacing its label a by -a, changing only these two endpoint histograms. Call it neutral if the multiset of all score histograms is preserved. Zero labels always qualify, so we first condition all marked edges to have nonzero labels. This distinction avoids conflating a no-op with a genuine neutral reversal.

For a fixed connected marked graph F on h vertices, give each marked edge a reference orientation i->j. Its nonzero label a defines a displacement d(a)=e_a-e_(-a) in the integer histogram lattice. The actual flip is neutral exactly when the full histograms S_i,S_j satisfy S_i-S_j=d(a): if a is nonzero, both endpoints change and the only way to preserve the multiset is exchanging the endpoint profiles. Let g_r(F) denote the probability that the independently uniform signed coordinate vectors d(a) on the marks form an exact gradient (sum zero around every cycle). These vectors form r independent opposite pairs.

## Joint theorem

For N=n-h -> infinity with q,h fixed, conditional on all marks nonzero,

    Pr(all marked flips neutral) ~ g_r(F) q^[q(h-1)/2] /
        [h^[(q-1)/2] (2 pi N)^[(q-1)(h-1)/2]],

if g_r(F)>0; if g_r(F)=0 the probability is identically zero. This extends the binary connected-mark Wallis phenomenon without identifying the palette size with a fractional order of a generating function.

Proof: condition on all internal marked-site labels. If the gradient test fails no scores can satisfy the demands. If it succeeds, take the h-th site as anchor, and subtract the fixed internal histograms from the required differences. What remains is an exterior multinomial difference vector, in Z^[(q-1)(h-1)], after dropping the last category. For each of N outside sites, the h labels seen from the marked sites are independent uniform labels. Each site's first q-1 indicator entries have covariance Sigma=(I/q)-(J/q²), determinant q^(-q) (eigenvalues 1/q, repeated q-2 times, and 1/q²). The h-1 differences against the anchor have joint covariance (I+J) tensor Sigma, determinant h^(q-1)q^[-q(h-1)].

The joint step law has support containing 0 and each individual coordinate vector and its negative: assign every row the dropped category except one. Thus the Fourier modulus is 1 only at the origin of the torus, and its quadratic expansion has the stated nonsingular covariance. Fourier inversion, Gaussian scaling and exponentially small outer integral prove the lattice local limit at every bounded target with leading normalization (2 pi N)^(-d/2)/sqrt(det). The internal target bank is finite, so convergence is uniform. Average the gradient test to obtain the result.

For a tree g_r=1. For an odd cycle g_r=0 (the r-dimensional coordinate grid is bipartite); for an even cycle length 2m,
    g_r(C_2m) = (2m)!/(2r)^(2m) * sum_(k_1+...+k_r=m) product_j 1/(k_j!)².
This is the signed-step return count: each coordinate needs the same number of positive and negative increments. For C4, g_r=(12r²-6r)/(2r)^4. In general a compatible assignment exists iff F is bipartite, since a gradient gives a grid coloring, and a bipartite graph can use one coordinate with every mark directed from one shore to the other.

## Exact two-site comparison and why a three-color field is not a one-third exponent

For h=2 there are no extra internal contacts. The exterior histogram equality has exact probability
    q^(-2N) sum_(c_1+...+c_q=N) multinomial(N;c)^2.
For q=3 the first numerators N=1..5 are 3,15,93,639,4653; for q=5 they are 5,45,545,7885,127905. Uniform binary labels with their nontrivial flip involution instead give the literal central binomial coefficients 2,6,20,70,252. These all share a finite histogram sum, not a common exponent. For q3 the asymptotic is 3sqrt(3)/(4 pi N); for q5 it is 5^(5/2)/(4 pi N)^2. The binary one-dimensional asymptotic is 1/sqrt(pi N).

In the ternary case compare the compressed score assigning values -1,0,1 to the labels. Conditional on a genuine nonzero arc, compressed scalar neutrality is instead equality of exterior scalar sums. Their difference has per-site variance 4/3 and span one, so probability ~sqrt(3/(8 pi N)). Hence full histogram neutrality conditional on scalar neutrality has probability ~3sqrt(2)/(2sqrt(pi N)). The conditional fraction vanishes: the scalar read loses one physical constraint. A mod-3 checksum has equality probability exactly 1/3 for N>=1, because each exterior row sum mod3 is uniform independent. Thus even three observers on the same color experiment have three different scales: constant, N^-1/2, N^-1.

## Zero labels and disconnected constraints

For a general active subgraph B of the marked graph (the nonzero edges), trivial edges impose no condition. Let its connected components including isolated vertices have sizes h_j. Repeat the anchored proof independently for each exterior component; internal shifts remain bounded, so the leading product has factors above with h replaced by h_j, and exponent (q-1)sum(h_j-1)/2. Average over B with Bernoulli activation probability (q-1)/q. In particular with e marks the unconditioned joint neutral probability tends to q^-e, not any negative power of N. The first correction is
    e(q-1) q^-e * q^(q/2)/(4 pi N)^[(q-1)/2] + o(N^[-(q-1)/2]).
Indeed any single nonzero edge contributes the displayed rank-one factor, while a simple graph with at least two active edges has rank >=2 (or is incompatible); there are finitely many active sets. This separates real flips from identity contacts and gives a new motif rank expansion.

## Exact replay and archive links

The histogram numerator for h rows at zero target is sum multinomial(N;c)^h. Direct enumeration of weak compositions (q=2,3,5, h=2,3,4, N=1..5; 45 coefficient checks) gives, for q=3,h=3: 3,27,381,6219,111753; q=3,h=4: 3,51,1785,67635,2973753. This zero target is a clean exterior test; actual marked edges may shift the target by bounded internal offsets.

- [Ternary Cayley phase hexagon](https://github.com/eliottcassidy2000/math/commit/3140382b12bedbc0701ed1fe753551e1e2d8adf4): the literal six-state direction constraint is stronger than cardinality alone. Here signed directions give the independent coordinates in the cycle condition, not a fractional exponent.
- [Unavoidable multivariate palette Catalan law](https://github.com/eliottcassidy2000/math/commit/d473cfbcc1a8d7b9c3e9cb69b037927bcf4af1cf): the multivariate occupancy data have a real square-root generating function with a separate xyz term; the current multinomial collision integral is a different mechanism.
- [Binary voltage multinomial profile](https://github.com/eliottcassidy2000/math/commit/c883c9b89ff40801e6f504a6771071a111ae5e1e): literal direction counts retain more than an aggregate; here their independent covariance rank decides the leading neutral probability.
- [Gauss's incidence-Wallis tree determinant](https://github.com/eliottcassidy2000/each-problem/commit/5daa87248f1311097713463ba474080d06fb097d) likewise reads the covariance rank for a different graph-incidence observer. Our tensor covariance has both marked-component rank and palette rank; neither follows from the involution alone.

Status: exact conditioned palette theorem and asymptotic for independent named labels. It does not identify the ternary gamma expression as pi or establish a tournament Hamilton, Gilbreath, Collatz or arithmetic-shtuka conjecture.
