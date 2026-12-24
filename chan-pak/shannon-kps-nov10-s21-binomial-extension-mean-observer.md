# KPS Nov10 S21 transfer: binomial-moment extension observer, exact recovery and cooling

Status: proved from [THM-5126(C)](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5126-unit-offset-rays-two-adic-lines-isolation-of-7-and-21-extension-mean-law.md) and the **known** [Stirling contraction identity and six-site alias](https://github.com/eliottcassidy2000/math/blob/6ee34d3426f0acd199e9f7b2c6d9aae85fab3c30/05-knowledge/results/tournament_homogeneous_probe_stirling_odd_cycle_alias_20261210.md). The latter has priority for the contraction formula and earliest different-packing-polynomial collision. The new target here is the random-extension mean observer: a binomial-moment identity, sharp finite formal recovery, a one-read discrete sufficient bound, and monotonic convergence. No unit-offset coverage claim follows.

Fix tournament T of known order n≥1. Define r=floor((n−1)/2). For disjoint odd-cycle packs C put loss L(C)=Σ(|C|−1), an even integer. Let A_i be the sum of 2^|C| over packs with loss 2i, for 0≤i≤r, including A_0=1. Let F_T(x)=Σ_i A_i x^(n−2i). Here the cycles are **named** oriented cycles up to rotation. In general F_T does not retain number of cycles of a given pack separately from loss.

## 1. Exact positive binomial moment

Write E_k(T) for the mean Hamilton count after adding k new labelled vertices, all arcs meeting a new vertex fair and independent; E_0=H(T). The source gives

E_k(T)=k! 2^(1−k)Σ_j binom(k+1,j)2^(−j)P_j(T),

with ordered nonempty spanning path covers P_j. The older Stirling identity is

P_j/j! = Σ_i A_i S(n−2i,j).

Its short proof: partition vertices into j ordered nonempty sets; in each block use Rédei–Berge's odd-cycle pack expansion for H. Every individual cycle stays in one block, so collapse its sites to one atom. A pack of loss 2i leaves n−2i atoms, partitioned in j!S(n−2i,j) ways.

For X_k distributed Bin(k+1,1/2), the factorial moment E[(X_k)_j]=(k+1)_j/2^j. Expanding ordinary powers into falling factorials yields

**E_k(T)= k! 2^(1−k) E[F_T(X_k)] = k! 4^(−k) Σ_{a=1}^{k+1} binom(k+1,a) F_T(a).**

It includes k=0 since F_T(1)=H. In particular E_k(T)=Σ_i A_i E_k(TT_(n−2i)), a positive linear combination of explicit transitive seed means of different orders.

## 2. Recover all means and all covers from r positive depths

The linear recovery using k=0,...,r−1 is triangular: divide by k!4^(−k) and binomial-subtract to find F_T(1),...,F_T(r). Write F_T(x)=x^ε times a polynomial in x², ε=1 for odd n and 2 for even n, of degree r and leading coefficient 1. Interpolating at the r distinct squares recovers the remaining r coefficients. This is the exact rank of the formal fixed-size observer.

More usefully, **the r positive depths k=1,...,r already suffice**, without reading H in advance. Suppose two profiles have these same means; let G be the difference of their F polynomials. The leading term cancels. The binomial sums vanish for k=1,...,r, forcing inductively G(a)=(-1)^(a−1)a G(1) for a=1,...,r+1: indeed Σ_{a=1}^{k+1} binom(k+1,a)(−1)^(a−1)a=0 for k≥1. If G(1)≠0, the signs alternate on r+1 positive arguments. But G(x)/x^ε is a polynomial of degree at most r−1 in x², and would have ≥r distinct positive-squared roots, impossible. If G(1)=0 then all r+1 values vanish and G=0. Thus the r-by-r matrix on the unknown coefficients is nonsingular. For n≤2 there is no unknown.

Fewer than r real-linear measurements cannot recover a general formal coefficient vector: the dimension is r. Actual tournament profiles even affinely span this space. For each i=1,...,r take the extreme-backarc tournament on 2i+1 vertices and append n−(2i+1) transitive sinks. Its cycles all use the reversed extreme edge, so it has a nonzero A_i and no higher coefficient. Together with TT_n these form an affine triangular basis. This is a formal linear rank statement; discrete injectivity with fewer exact readings is a different question.

Indeed **one sufficiently large extension mean separates every actual profile** at fixed n. Suppose G first differs in A_i, so its leading differing coefficient has magnitude≥2. All coefficients are nonnegative before subtraction and sum to H≤n! in each board, so the total absolute tail is ≤2n!. Write F_l(k)=E X_k^l for l≥1. Because X_k is a nonnegative integer, F_l is nondecreasing in l; positive covariance of X^2 and X^l yields F_(l+2)≥E[X²]F_l. If (k+1)(k+2)/4>n!, the leading differing contribution strictly dominates the whole rest of G, so the single mean cannot agree. The bound is conservative and concerns exact rational values, not estimation or complexity.

## 3. Monotone cooling of the normalized extension mean

Normalize by the transitive board of the *same seed order*:

R_k(T)=E_k(T)/E_k(TT_n)=1+Σ_(i≥1) A_i F_(n−2i)(k)/F_n(k).

For each i≥1, F_n/F_(n−2i) is the expectation of X^(2i) under the Bin(k+1,1/2) law tilted by x^(n−2i). As k increases by one, the binomial probability ratio on common support is (k+2)/[2(k+2−x)], strictly increasing in x, and the larger law has a new highest point. The same ratio holds after tilting, up to its normalization. Monotone likelihood ratio implies strict stochastic increase: the two mass functions cross at most once, with new mass at the upper endpoint, so the expectation of the strictly increasing x^(2i) increases strictly. Thus each ratio in the sum strictly decreases.

Consequently R_k=1 for every k iff T transitive; otherwise R_k>1 decreases strictly to 1. For fixed n and k→∞, the binomial integer moment F_l(k)=((k+1)/2)^l(1+O_n(1/k)) follows from its finite falling-factorial expansion. Since A_1=2c_3, this gives the first exact coefficient

R_k(T)=1+8c_3(T)/(k+1)^2+O_n((k+1)^−3).

More generally if two profiles first differ at A_i, their relative extension means (normalized by E_k(TT_n)) differ by [A_i(T)−A_i(U)]2^(2i)/(k+1)^(2i)+O_n(k^(−2i−1)). Large random extensions therefore asymptotically rank boards lexicographically by these contraction weights, not by the original H or the independent-cycle count unweighted. This is about mean, not concentration of actual extensions.

## 4. Physical limits and checks

The older December10 homogeneous probe note already gives a six-site collision with codes 61 and83. An independent census found code16 and83 with the same feature, vertex out-bitsets respectively [32,1,3,7,15,30] and [38,8,2,5,15,30]. They have four triangles each; the first has four pentagons and no disjoint triangle pair, the second two pentagons and one pair. Thus F=x^6+8x^4+8x² and ordered profile (17,190,828,1752,1800,720) agree, while ordinary independence polynomials are 1+8x and 1+6x+x². Every random-extension mean agrees by §1. The first six means E_0,...,E_5 are 17,129/2,543/2,5055/4,25875/4,289485/8. This confirms the known six-site alias for a different observer; no claim of priority for the underlying collision.

All 33,867 labelled tournaments on 1–6 vertices were checked by computing path counts on every subset via endpoint DP, then unordered path covers by partition recursion (always choose the block containing the least vertex). All 202,013 positive cover coordinates agree with the contraction-weight Stirling formula. The n=3..6 direct cycle enumeration (33,864 boards) found the example above, and no earlier packing-inventory alias; the no-earlier statement also follows from capacity (two triangles do not fit below six sites). The direct profile recursion is independent of the odd-cycle formula. The abstract monotonicity and interpolation proofs apply to every order, beyond this census.

## 5. Fresh historical connections

* [Opus S125 root-cycle profiles](https://github.com/eliottcassidy2000/math/commit/61c192dcba4faa29e71addd5cd5c8ae324bc229a) retained arc-specific pentagon data at size6; the mean data collapse four pentagons and two pentagons plus a triangle pair. The named profile is a different observer.
* [Codex S674 signed LRC gauge](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L55725-L55736) distinguishes an invariant safe mask from changed signed pair clocks. Likewise extension means remain invariant under the contraction alias even when physical cycle roles differ.
* [Mac-mini S131 periodic measure budget](https://github.com/eliottcassidy2000/math/commit/46262d88476b048acbb98877cd8c43a1cb1e67db) replaces coarse component counting by exactly weighted physical measure. Here binomial tilting yields an exact monotone budget; neither estimate is a pointwise coverage theorem.
* [Peer topology evaluation expectation](https://github.com/eliottcassidy2000/each-problem/commit/34873181f2af1ca1363f29e4106082b2826741c0) concerns annealed odd-cycle statistics in wholly random boards. Our observer fixes the base and averages only its exterior, with a positive contraction polynomial rather than negative topological activity. [Peer hook deck](https://github.com/eliottcassidy2000/each-problem/commit/4e29b4c8260ba874d92e455b342aa463ac282e88) keeps literal support sizes, unlike the contraction loss used here.
