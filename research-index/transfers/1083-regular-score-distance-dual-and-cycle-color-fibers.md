# Transfer 1083 — score-fiber distance enumerators, a fractional-color interpretation

Source: [Kind-Pasteur March 22 S20bb](https://github.com/eliottcassidy2000/math/commit/fe2b9b250bb45008c7d9d2570e4f202f08493d8d), manifest index 819, raw 820. The source correctly computes the order-five enumerator and prefix sums, but palindrome is not formal self-duality, and an arbitrary b-ary independent-comparison fiber does not have parameter 1/b. Below are exact replacements. The previous transfer's full ODE monodromy correction still applies; no modular-group action on physical comparisons is inferred.

## 1. Relative weight enumerators are cycle-subgraph enumerators

Fix a regular tournament T on n=2m+1 vertices, M=nm arcs. Let W_T(z)=sum over regular U of z^distance(T,U). Reversing a set F of arcs preserves every named score exactly iff in_F(v)=out_F(v) for every v. Thus

W_T(z) = CT_x product_(u→v in T)(1+z x_v/x_u).

This is a multivariate coefficient-extraction identity, not a binary linear code. It also works for any score fiber based at T, omitting regularity; individual edge variables allow every pin. Every nonempty balanced digraph decomposes into directed simple cycles. In particular w_1=w_2=0, w_3=c_3(T), w_4=c_4(T), w_5=c_5(T). A balanced subset of six arcs may also be two edge-disjoint directed triangles. Complementing F preserves balance **when T is regular**, giving W_T(z)=z^M W_T(1/z). Complementation is not linear duality.

For a regular T, c_3=n*m*(m+1)/6. The fourth coefficient has a direct physical defect formula
w_4 = n*binom(m+1,3) - sum_u c_3(T[N^+(u)]).

Proof: for any unordered pair u,v, count the possible two directed two-step routes u→a→v and v→b→u; their interiors cannot coincide. Each directed quadrangle is counted by its two opposite pairs. If u→v, set t=(A²)_(u,v). Regularity gives (A²)_(v,u)=t+1. Therefore c_4=(1/2)sum_arcs t(t+1). For fixed u, t is the indegree of v in the out-shore. Sum binom(t,2) over its vertices counts the transitive triples there, and sum t=binom(m,2). This proves the formula, including equality iff every out-shore is transitive. The shared-root triangle majorization in [the earlier peer ledger](https://github.com/eliottcassidy2000/each-problem/commit/6851293d7088f488809a931a64573bb7f04fdc98) is exactly the local input, but here the output is the fourth coefficient of a score-distance enumerator. At n=7 the interval board has 28, the Paley board 21. In fact Jensen gives c_4 ≥ nm(m²−1)/8, equality precisely when every arc has t=(m−1)/2 (doubly regular); for even m, discrete convexity gives the stronger bound using the two adjacent integers.

## 2. The genuine dual read and exact low moments

Let C be the set of regular labeled tournaments on fixed n odd ≥3, N=|C|. Encode each orientation by a fixed sign vector σ on the M unordered edges. For S a set of edges let μ_S=E_C product_(e in S) σ_e; define a_i=E_C W_T[i], averaged over reference T. Then the **normalized** binary Krawtchouk transform is

b_j=(1/N) sum_i a_i K_j(i) = sum_(|S|=j) μ_S²,

since the characters multiply on the XOR difference of independent T,U. Thus b_j≥0; for a linear code these would be dual counts, but fractional values are possible here. Indeed b_0=1, b_1=0 (global reversal), and b_2=M/(n−2). For pairs of incident edges, orient both signs outward from their common vertex. Their correlation is −1/(n−2), by squaring the deterministic zero centered score and permutation symmetry. For disjoint edges the correlation is zero by interchanging the endpoints of one edge. There are n*binom(n−1,2)=M(n−2) incident pairs. This proves the second-dual formula, in particular b_2=10/3 at n=5. Therefore the source's palindrome emphatically does not give a self-dual code.

For **every fixed regular reference** T, with U uniform on C, D=distance(T,U) has E D=M/2 and Var D=M*n/(4(n−2)). Indeed D=(M−sum_e σ_e(T)σ_e(U))/2. The incident reference-sign products summed over all stars equal −M because its scores are zero; disjoint products have zero covariance. Hence variance is (M+2M/(n−2))/4. These universal first two moments coexist with distinct full weight distributions.

Exact replay, bit 1 means j→i for i<j in lexicographic pair order:
- n=3: 2 regular orientations, histogram [1,0,0,1].
- n=5: 24; common polynomial 1+5z³+5z⁴+2z⁵+5z⁶+5z⁷+z¹⁰.
- n=7: 2640. Exactly three reference histograms; first half coefficients i=0..10 (second half by reversal):
  * 720 references, example mask 17976: [1,0,0,14,28,28,91,220,245,266,427].
  * 1680 references, example mask 529976: [1,0,0,14,24,36,102,183,249,330,381].
  * 240 references, example mask 566456: [1,0,0,14,21,42,105,171,252,336,378].
The fourth coefficient already distinguishes all three histograms at this order. Replay enumerates regular orientations recursively in lexicographic edge order, pruning whenever a vertex's score exceeds m or score plus remaining incident edges falls below m, and tallies popcount(x xor y) for every ordered pair. 6,970,180 ordered pairs across n=3,5,7. These computations certify the first small-order distinction, not a general classification by w_4.

## 3. Realizing the hypergeometric parameter without false physical comparisons

Write f_a(k)=(a)_k/k!. For a in [0,1], let π be a uniformly random permutation of k names, and independently retain each cycle with probability a. The probability every cycle is retained is exactly E[a^(#cycles)]=f_a(k). Proof: inserting the next name either creates a singleton (weight a), or inserts in one of k old successor slots (weight 1). The unnormalized polynomial is the rising factorial. In particular at a=1/b one may color each cycle independently in b colors and ask that all have the specified color. This is a literal b-ary model, but the random choices are attached to permutation cycles, not independent arc comparisons.

For independent sums of k uniform values in {0,...,b−1}, the equality probability of two sums at k=1 is 1/b, yet at k=2 it is (2b²+1)/(3b³), obtained by squaring the triangular two-draw multiplicities. The proposed f_(1/b)(2)=(b+1)/(2b²) differs for every b>2. For b=3 the true value is 19/81, not 2/9; the difference is 1/81. Binary equality yields central binomial coefficients exactly, by Vandermonde. Thus the source's extension of the binary identity to arbitrary independent b-ary comparisons fails. For 0<a<1 there is also the beta moment model E[X^k]=f_a(k) for X~Beta(a,1−a), by the beta integral. It provides a different correlated mechanism, not a tournament law. The prefix operation f_(a+1)(k)=sum_{j≤k}f_a(j) is exact by multiplying GFs; f_3/2(1)=3/2 shows it is not a normalized cumulative probability. Nor is the discrete convolution identity the ordinary Riemann–Liouville integral asserted in the archive.

## Archive transfer lenses and boundaries

- [Frozen Rule 210 arbitrary-run weight enumerator](https://github.com/eliottcassidy2000/math/blob/9b789b61e4b2e2f1d14f8d5644ce39afba852602/research/rule210-frozen-carrier-arbitrary-run-weight-enumerator.md): semiring fold preserves individual coordinates; our constant term likewise retains individual arc marks, but an integer balance equation cannot be replaced by the XOR fold.
- [All-one Pascal-lift enumerator](https://github.com/eliottcassidy2000/math/blob/9b789b61e4b2e2f1d14f8d5644ce39afba852602/research/lagrange-gilbreath-all-one-pascal-lift-weight-enumerator.md): distinguishes exact valuation and minimizer multiplicity; here exact score balance and mere score parity likewise have different enumerators.
- [Punctured two-block Hasse square](https://github.com/eliottcassidy2000/math/blob/9b789b61e4b2e2f1d14f8d5644ce39afba852602/research/witt-two-block-punctured-dual-weight-enumerator-circle-spectrum.md): genuinely linear dual counts follow from support ranks; the fractional b_2 demonstrates why a different dual object is required here.

Searches of abstract-structures, translations, numerology and each-problem for score-fiber enumerators and related terms returned no exact duplicate; the pinned peer triangle ledger supplies an existing local identity. The new target is whether two regular founders with matching c_4 and c_5 can have different sixth or higher distance coefficients, and which marked cycle overlap first distinguishes them. No unrestricted Gilbreath, Collatz, or Hamilton extremal proof is asserted.
