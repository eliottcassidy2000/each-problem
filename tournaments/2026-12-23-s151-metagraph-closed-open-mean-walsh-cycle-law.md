# S151: positive mean closed/open metagraph gap despite pointwise reversals

**Proved all orders, exact finite sum and asymptotic.** In the chord-complement metagraph, a line with a prescribed directed spanning path P has exactly one closed side (last→first) and one open side. The [S151 overlap identity](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session151_spectrum_metagraph_20261103/bridges/OVERLAP_AND_PATH_WALK.md) already gives a closed-side counterexample H=9 versus H=11. This rules out pointwise monotonicity, but the uniform *individual line* mean is strictly positive.

For n≥3, let μ_n=n!/2^(n−1), the mean H of a uniform labelled tournament. Choose a uniform marked path-complement line with P fixed as 0→1→...→n−1, keeping each of the 2^(m−1) individual antipodal pairs, m=binom(n−1,2). Define D_n=E[H(closed)−H(open)]. Then
`D_n = sum_{even 2≤k≤n−1} sum_{1≤r≤min(k/2,n−k)} 2^(r+2−n) (n−k)! (k/r) C(k/2−1,r−1) C(n−k−1,r−1).`
Every summand is positive. In particular,
`D_n/μ_n = 8/n² +24/n³+O(n^-4).`
This is uniform over lines with their physical multiplicities, not over simple metagraph edges or over isomorphism classes.

## 1. Exact circular signed-forest expansion

Use the formal centered expansion from archival [S145 pooled-parity carrier](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session145_endpoint_fence_ramsey_20261103/carrier/POOLED_PARITY_CARRIER.md). With x_e=±1 encoding an arc relative to a chosen reference direction, each Hamilton word contributes 2^(-(n−1)) product of (1±x_e). The coefficient on a spanning selected-edge linear forest F with k edges, c=n−k total components and r nontrivial components, each of even edge length, is 2^(r+1−n)c! times the traversal sign. Other monomials vanish, by reversing an odd path component or by impossible cycle/branch degree. Empty forest gives μ_n.

Conditioning a random tournament on the fixed path arcs and the closing chord leaves all other chord signs independently fair. Consequently every monomial using any other chord has conditional mean zero. Use directed-cycle reference directions on the n fixed edges consisting of P and closing chord. On the closed side these signs are all +1, so every surviving forest contributes positive sign. On the open side exactly the closing chord sign is negative. Subtracting means cancels every forest omitting the chord and doubles every forest containing it. This is an exact calculation on the actual path-preserving line pair even though its two sides are correlated, since each marginal conditional law is uniform on the free chords.

So it remains to count subgraphs of an n-cycle whose selected edge runs are nonempty and even, omitting at least one edge. For k=2l selected edges, r even runs, and z=n−k omitted edges, the number is
`(n/r) C(l−1,r−1) C(z−1,r−1)`.
Indeed choose a marked first selected edge in n ways, positive compositions of l and z into r parts (half-run lengths and gap lengths), and divide by the r choices of a marked run start. Cyclic rotation symmetry then gives k/n of these containing any fixed edge. This produces the displayed formula. The total sign is positive because reversing an even path has sign + and the reference directions along a run of the cycle agree with run traversal.

## 2. Quantitative asymptotic

Normalize by μ_n. The contribution of a k,r term is
`2^(r+1) (n−k)!/n! * (k/r) C(k/2−1,r−1) C(n−k−1,r−1)`.
For k=2 only r=1 contributes, giving 8/[n(n−1)]. For k=4 the r=1,2 contributions total 16(n−4)/[n(n−1)(n−2)(n−3)], interpreted for n≥5. For the remaining k=2l, l≥3, and k≤n/2, bound the binomial factors by 2^l and n^(r−1), respectively; r≤l, factorial ratio ≤(2/n)^(2l). Summing over r gives a bound O(l²·16^l n^(-l−1)). For sufficiently large n the sum over l≥3 is O(n^-4). For k>n/2, use the crude upper bound 2^n forests, weight 2^(r+1)≤2^(n/2+1), factorial ratio at most (2/n)^floor(n/2); this tail is superpolynomially small (the bound may also be multiplied by n² without harm). Expanding the first two contributions gives 8/n²+(8+16)/n³+O(n^-4).

## 3. A stationary cycle/path identity

Let T be a uniform labelled tournament on n vertices, H its directed Hamiltonian-path count, and C its unrooted directed Hamiltonian-cycle count. Every directed cycle gives n closed paths by cutting one arc. Marking a uniformly chosen pair (T,P) with P a Hamiltonian path is exactly the stationary H-weighted law of S151's involution walk, and each line contributes one closed incidence and one open incidence. Therefore
`D_n = 2 [2n E(H C) − E(H²)] / E(H).`
In particular **2n E(HC)>E(H²)** for every n≥3, with explicit discrepancy E(H) D_n/2. Under the marked stationary measure the covariance of H with the closure indicator is D_n/4. This is a genuine weighted aggregate inequality; it implies neither a universal pointwise closed-edge ordering nor the spectral gap of the walk.

## 4. Finite replay

Using direct subset-and-last DP on both sides of every individual fixed-path line independently gives:

|n|lines|sum of closed-minus-open H|D_n|
|---:|---:|---:|---:|
|3|1|2|2|
|4|4|8|2|
|5|32|128|4|
|6|512|4096|8|
|7|16384|325632|19.875|

Reproduce by listing each non-path unordered pair, assigning its bit, taking all bit vectors with closing chord reversed relative to transitive order (the closed side), and XORing every chord bit to compute the open side. Compute H by the exact subset DP initialized with singleton paths, then average the difference. Separately evaluate the factorial/binomial expression by integer arithmetic multiplying it by 2^n; all lines through n=7 match. The closed-side H=9 <11 example from the source is not contradicted.

## Archive connections

The source S151 [marked-path/double-coset incidence](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session151_spectrum_metagraph_20261103/incidence/INCIDENCE.md) ensures the measure retains physical lines, the blue/black S,F Klein pairing supplies an independent symmetry of closed/open reflection, and S145's even-path signed forests supply the surviving harmonic modes. The peer S208 tree gluing polynomial factors at the named cross-cube seam (not independent physical edges); the present cyclic gap composition similarly counts a precise incidence seam under a prescribed measure. Earlier S151 ternary compiler and ordinal-pair arithmetic routes are separate and not advanced by a mean inequality. No Chan–Pak solution or claimed simple-graph monotonicity.
