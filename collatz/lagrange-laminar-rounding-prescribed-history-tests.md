# Uniform prescribed histories: one whole tree of integer quotas, plus growing joint tests

This refines only the **rounding** step of [Plasma, prescribed histories, lines 1733–1798](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/prescribed_histories.tex#L1733-L1798). Use its probability μ on a finite support of legal H-bit words for one target, and any integer K≥1 with K max μ(w)≤1. These hypotheses precede rounding. The construction below is elementary dependent rounding.

Choose any laminar collection of marks on the support (nested or disjoint). For instance, all prefix cylinders simultaneously, or all suffixes, or all residue classes of the actual starts modulo 2^j for all j. The shortcut map on an agreed prefix of length j and odd count r multiplies differences by 3^r/2^j. Equality modulo 2^j is equivalent to that parity prefix by induction, so the first and third choices coincide. The same construction works on any one nested tree of predicates, including tests of the starts raised to a fixed power modulo increasing powers of two.

**Theorem.** For every 1≤k≤H there is a set of exactly K distinct support words with uniform law ν satisfying simultaneously:

1. On every laminar mark C, Kν(C) equals floor or ceiling of Kμ(C). In particular no mark of mass at least 1/K disappears.
2. Write D=(ln 2)2^k+ln binom(H,k)+ln 2. On every selection of at most k positions the projected laws of ν and μ differ in total variation by at most √(2D/K). One may replace D by ln(2M) for any M predetermined event tests if asking for the corresponding probability errors instead.

If K≥2^(αH), the rounding error tends to zero exponentially even for k=floor((α−δ)H), 0<δ<α. This does NOT upgrade the preceding mixed window-law approximation to product behavior on linear-size sets of times. It shows that such a loss need not come from rounding. The coefficient α cannot be increased in the arbitrary-law result: on a uniform H-bit cube a k-coordinate marginal of any K-set has TV distance at least 1−K/2^k from uniform.

## Proof

Add the whole set and singleton leaves to the laminar family. Start with x_w=Kμ(w). Work from the leaves up. In each node pair two still fractional coordinates and vary them by (+t,−t) to one of the two extreme feasible endpoints, with probabilities preserving their conditional means. At least one becomes integral. Stop at each node when at most one fractional coordinate remains. Within that node the sum is still its original value; at later stages only that last coordinate can change, so its final count has the announced rounding. The root total is K, hence no fractional coordinate can remain there.

For any event A and λ>0 the product over w in A of (1+(exp λ−1)x_w) is concave along each pair move: its quadratic coefficient is nonpositive, or it is affine if at most one coordinate belongs to A. Thus its expectation cannot increase. At the end it is exp(λ Kν(A)). With b=μ(A) the initial product is at most exp(Kb(exp λ−1)), giving the usual upper-tail exponent

    Pr(ν(A)≥b+t) ≤ exp(−Kt²/2) for 0<t≤1−b.

Indeed optimize at λ=ln(1+t/b); the rate (b+t)ln(1+t/b)−t has second derivative 1/(b+t)≥1 throughout, and zero initial value and slope. If b=0 or b+t>1 the positive excess is impossible. Test all subsets of patterns on exactly k chosen positions. There are at most binom(H,k)·2^(2^k) such events and they include complements and all smaller tests by extension. The upper-tail union bound gives probability of failure at most 1/2. For M separate tests include complements; at threshold √(2ln(2M)/K) the strict form of the same exponential bound gives positive success probability (or increase the logarithm to ln(4M) for success probability ≥1/2).

On any fixed family of marked conditioning events one can include their intersections with every pattern test as well. For example a laminar tree with L nodes adds ln L to D. The conditional TV cost inside C is then at most (√(2(D+ln L)/K)+1/K)/μ(C) when ν(C)>0, by adding and subtracting the same numerator over μ(C). This is a simultaneous conditional guarantee, not a claim of a uniform lower bound on every branch.

## Why not both trees?

Here is an obstruction for general laws even at fixed Hamming weight. Take K≥3 distinct constant-weight binary codes c_i of a common length b. For each i modulo K put mass 1/(2K) on the two words

    c_i | 10 | c_i       and       c_i | 01 | c_(i+1).

Each named b-prefix and b-suffix has expected count one. Exact quotas in both trees force a perfect matching in a single even cycle. There are only two, each fixing the first middle bit, whose μ-law was fair. Thus the one-bit error is 1/2 for every such rounding. No assertion is made that this abstract obstruction itself consists of admissible Collatz histories.
