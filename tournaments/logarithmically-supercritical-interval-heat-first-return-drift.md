# Sparse growing interval modules: logarithmically supercritical heat and its first-return drift

Fix an ordered partition of [n] into consecutive intervals I_i, with sizes b_i. Freeze an arbitrary tournament A_i on each interval; all cross-interval arcs are independently forward with weight p=(1+z)/2, backward q=(1-z)/2. Let G_n(z)=2^(n-1) times the weighted Hamilton-path mean. For z>1 this is a formal polynomial continuation, not a probability measure. Define U_m(z) likewise for the fully noisy transitive founder.

Set J_n=sum_i b_i^3/n^2, L=max b_i; C_n=sum_i binom(b_i,3), D_n=sum_i #cyclic triples of A_i. Define

    T_n(z)=[2(z^2-1) C_n+8 D_n]/n^2.

Write w(z)=(atanh(1/z)+i*pi/2)/z, rho(z)=|w(z)|, theta(z)=arg w(z). The positive z_* with rho(z_*)=1 is 1.708013876367... (see the [full and spine-pinned pole theorem](https://github.com/eliottcassidy2000/each-problem/commit/cca05964e9e9d5fcbf1cd6f2341e50eae921e940)). Put gamma=-rho'(z_*)>0.

**Theorem.** If J_n=o(log n), uniformly over the internal tournaments and interval sizes satisfying this hypothesis, the first real z>1 with G_n(z)=G_n(0) exists for sufficiently large n and satisfies

    z_n = z_* + [T_n(0)-Re(T_n(z_*) w(z_*)^2)]/(gamma n) + O(1/n).

In particular J_n=O(1) gives z_*+O(1/n), even for one module of order n^(2/3). The growing J_n case exhibits a systematic drift, not just an O(J_n/n) envelope. Equivalently

    z_n = z_* + [A C_n+B D_n]/n^3 + O(1/n),
    A=(-2-2(z_*^2-1)cos(2theta_*))/gamma = 0.92411458790...,
    B=8(1-cos(2theta_*))/gamma = 19.1842603266....

The error retains the bounded oscillatory phase uncertainty; no unique offset inside the O(1/n) window is asserted.

## Exact contraction by square-zero log

For each module keep named commuting variables x_v with x_v^2=0 and define P_i(x)=sum_{empty != S subset I_i} H(A_i[S]) x_S. For any nonempty S within one module put

    lambda(S;z)=2^(|S|-1) [x_S] (log(1+pP_i)-log(1+qP_i))/z.

This is a polynomial (at z=0 take the continuous limit). It satisfies lambda(singleton)=1, lambda(pair)=0, lambda(triple)=2(z^2-1)+8*1[cyclic]. Exactly

    G_n(z)=sum_{pi respecting modules} (prod_{S in pi} lambda(S;z)) U_|pi|(z).             (1)

To prove it, compress every path into maximal module runs. Let f_i count nonempty words starting with module i, with formal run markers X_i, subsequent weights p if increasing, q if decreasing. F=sum f_i, prefix F_{i-1}=sum_{j<i} f_j. Then

    f_i=X_i(1+pF+(q-p)F_{i-1}-pf_i).
    F_i=(1+qX_i)/(1+pX_i) F_{i-1} + X_i(1+pF)/(1+pX_i).

Solving the prefix recurrence gives F=(1-R)/(pR-q), R=prod_i (1+q X_i)/(1+p X_i). For z>1 and X near zero, expand F=z/p^2 sum_{ell>=0}(q/p)^ell R^(-ell-1)-1/p. Substitute X_i=P_i, extract x_[n], and expand R^(-ell-1)=exp((ell+1) sum_i (log(1+pP_i)-log(1+qP_i))). Square-zero coefficient extraction runs over set partitions respecting the modules, each group contributing its logarithmic coefficient and one factor ell+1. For m singleton groups, the identical weighted series with m one-site modules is exactly the full P_m=U_m/2^(m-1), and each singleton log coefficient is z. Cancelling z^m and multiplying by 2^(n-1) gives (1). Both sides are polynomials, so extend to all z. Equivalently [x_S]P_i^j equals the ordered nonempty j-slot count N_S(j), at most |S|! binom(|S|-1,j-1). The two- and three-site identities follow by plugging N_pair=(1,2), N_triple=(H,6,6).

## Bounds including logarithmically growing triple mass

On any compact real z-interval, |lambda(S;z)|<=s! C^s for s=|S|: expand the logarithms and use |(p^j-q^j)/z|<=j max(|p|,|q|)^(j-1), plus the bound on N_S(j). For a bundle S of size s>=3 deficit d=s-1. Every order-m term after dividing (1) by n! is bounded by its coefficient times rho^(-n)(e rho/n)^(n-m) on a compact neighborhood of z_*, because |U_m|/m!<=C rho^(-m) and m!/n!<=(e/n)^(n-m). At z=0 the same bound holds with rho=1 since U_m(0)=m!. On [1,z_*−eta] a common fixed radius rho_0>1 is available from the Eulerian EGF.

For a fixed constant K absorbing these bounds the total absolute bundle weight of size s is <= K^s sum_i b_i^s/n^(s-1) <= K^s J_n (L/n)^(s-3). Under J_n=o(log n), L<=(J_n n^2)^(1/3)=n^(2/3+o(1)), hence all bundle weight O(J_n), size >=4 weight O(J_n L/n). Dropping disjointness uses the standard exponential majorant exp(O(J_n)); the contribution containing at least one larger bundle is rho^(-n) O(J_n L/n) exp(O(J_n)) = rho^(-n) n^(-1/3+o(1)). This holds even when J_n tends to infinity.

For triples, truncate to at most k0=ceil(log^2 n) bundles. The factorial tail with O(J_n) total absolute weight is smaller than any negative power of n. For k<=k0, (n-2k)!/n! = n^(-2k)(1+O(log^4 n/n)). The corresponding relative-to-envelope error is rho^(-n) n^(-1+o(1)). The total absolute product of two overlapping normalized triple weights is O(sum_i b_i^5/n^4)=O(J_n (L/n)^2), including repetitions. Therefore replacing disjoint triple families by the unrestricted exponential Taylor series costs at most that bound times exp(O(J_n)), again rho^(-n) n^(-2/3+o(1)). No sign positivity is assumed.

The full pole formula is

    U_m/m! = -2 Re(w^(-m-1))/(z^2-1)+O(rho_2^(-m-1)),

where rho_2>rho uniformly on the chosen compact neighborhood. For k<=k0 the next-pole error remains exponentially small relative to rho^(-n); the excluded tail has already been bounded. We get the quantitative extension

    G_n(z)/n! = -2/(z^2-1) Re(w^(-n-1) exp(T_n(z) w^2))
                  + rho^(-n) n^(-1/3+o(1)),
    G_n(0)/n! = exp(T_n(0)) + n^(-1/3+o(1)).                                (2)

The errors are o(1) relative to the respective pole *amplitude* and mean, since exp(±O(J_n))=n^o(1). This statement is about the envelope, not relative accuracy at a cosine zero.

## Locate the first return, not just a convenient crossing

Far below threshold the fixed rho_0>1 estimate above beats exp(O(J_n)); near z_* the signed leading-pole envelope and the actual mean are comparable precisely when

    -n log rho(z)+Re(T_n(z) w(z)^2)-T_n(0)=O(1).

Since the correction and its derivative are O(J_n), this comparison window centers at

    z_c=z_*+[T_n(0)-Re(T_n(z_*)w(z_*)^2)]/(gamma n).

Taylor remainder times n is O((1+J_n)^2/n)=o(1); variations of T_n(z) w^2 are also o(1) in that window. The prefactor 2/[(z^2-1)rho] is bounded above/below in the compact neighborhood. On its left, below z_c-C/n for some absolute C, the envelope stays strictly below the mean, using monotonicity of -n log rho plus the O(J_n) correction derivative. For the first crossing above, the phase -(n+1)theta(z)+Im(T_n(z)w^2) has derivative of magnitude comparable to n and the same nonzero sign as the full cube, since theta'(z_*)>0, J_n=o(log n). An interval of length C'/n with sufficiently large fixed C' on the right of z_c contains a crest with positive real contribution above the mean. Continuity and the lower exclusion prove the stated first-root formula. Constants are uniform on the compact neighborhood, along all families in the assumed asymptotic regime.

## Finite exact replay and provenance

Independent integer DP tested (1) on 320 seeded boards of orders 1..8 with arbitrary partitions into contiguous intervals and arbitrary frozen internal orientations (279 internal directed triangles across this sample), at z=-2,-1,0,1,2,3: 1,920 matches. DP uses transition weights 2/0 internally and 1±z externally, so no floating arithmetic. The contraction side computes N_S(j) by subset convolution and sums set partitions by taking the least unassigned vertex.

The [March S116n33 heat producer](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/04-computation/heat_kernel_exact_s116n.py) explicitly fixes natural consecutive arcs; the [November full Eulerian baseline](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/05-knowledge/results/tilted_ensemble_local_limit_20261110/README.md) assigns noisy weights to all arcs. Formula (1) generalizes both at a different interface (consecutive intervals are essential). The [marked run-count resolvent](https://github.com/eliottcassidy2000/each-problem/commit/9b3c23295aca830ef0a36d398bfc870f76157f6c) provides the named run factorization. The unrelated [signed incidence free-bit source](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/05-knowledge/results/free_bits_signed_incidence_20261028/THEORY.md) is a guardrail against replacing joint information with independent marginals. The logarithm is in the square-zero named set algebra and not an asymptotic identification of graph dynamics with actual Collatz. Large modules can shift the pole altogether; for one frozen interval of size n the polynomial is constant. Nothing here solves Chan-Pak, Dirichlet GRH, or Gilbreath.

## Stronger theorem: fifth-moment budget, with polynomially growing cubic mass

The preceding theorem remains valid with the strictly more general condition

    M5 = sum_i b_i^5/n^4 -> 0,

in place of J_n=o(log n). Indeed J_n^2 <= n M5 by Cauchy-Schwarz (sum_i b_i=n), so J_n=o(sqrt(n)). For equal-size modules this permits b_i=o(n^(3/4)); for one sparse module it permits b_i=o(n^(4/5)). The proof uses a relative complex estimate, rather than the preceding absolute majorant.

### Odd bundles and a relative gas estimate

All even lambda vanish. Here is an elementary proof in the named square-zero algebra. For any pair-complementary internal arc weights a_uv+a_vu=1 (including deterministic tournaments), let P be the subset Hamilton-path sum. Its complementary-weight path sum is the same by reversing each path. The coefficient on a nonempty set of (1+P(x))(1+P(-x)) is zero: expand over permutations and a splitting position, with the first path using original weights and the second complementary weights, weighted by (-1)^(length of second). For each permutation, couple its consecutive edge weights with independent Bernoulli choices (or use the corresponding finite polynomial identity for complex weights). A fixed sequence of original/complement choices permits no split unless all original choices precede all complement choices; if so precisely two adjacent splits are possible, with opposite signs. Thus (1+P(x))(1+P(-x))=1. It follows that P(-x)=-P(x)/(1+P(x)), and since p+q=1 the ratio (1+pP)/(1+qP) is inverted under x->-x. Its logarithm is odd. In particular size >=5 is the first possible larger bundle.

For a complex activity a_S on subsets S of size >=3, let Z_U be the sum over disjoint families of bundles contained in U, including the empty family. Write h_v=sum_{S containing v}|a_S|e^|S|, and assume max h_v<=1/4. Then

    log Z_V = sum_S a_S + O(sum_v h_v^2).                                  (3)

Here the log is the analytic branch along scaling activities from 0 to 1. Proof: recursively Z_U=Z_{U-v}+sum_{S containing v, S subset U} a_S Z_{U-S}. Induct on |U| to get |Z_U/Z_{U-v}-1|<=h_v, since by removing the other sites of S successively the quotient |Z_{U-S}/Z_{U-v}|<=exp(2 sum_{u in S-v}h_u)<=e^|S|. In particular all Z_U are nonzero, uniformly also during scaling a_S->t a_S for t in [0,1]. Differentiating log Z_V(t) gives sum_S a_S Z_{V-S}(t)/Z_V(t); the quotient differs from 1 by at most 2 exp(|S|) sum_{v in S} h_v (multiply the inverse ratios and use |log(1+u)|<=2|u|). Integrating the derivative error bounds it by 2 sum_v h_v^2. This proves (3) for complex signed activities without replacing the answer by an absolute upper bound.

### Gamma mixture pays the exact factorial price

Let

    Z(g,w)=sum_{disjoint bundles S, |S|>=3} prod_S lambda(S;z)(w/g)^(|S|-1),
    F_n(w)=sum_pi prod_S lambda(S;z) (n-d)!/n! w^d, d=n-|pi|.

For G distributed Gamma(n+1,1), its inverse moments give E G^(-d)=(n-d)!/n! (d<=n-1). Thus F_n(w)=E Z(G,w) exactly. Uniformly on compact w,z and g>=n/2, the site load h_v for v in I_i is O(b_i^2/n^2) by the earlier factorial coefficient bound. In fact L/n=o(1), so the geometric sum of all larger sizes converges uniformly. All nontriple activities have total O(M5), by oddness. Equation (3) therefore gives

    Z(g,w)=exp(T_n(z)w^2 (n/g)^2 + O(M5))

uniformly for g>=n/2. Put A=T_n(z)w^2, |A|=O(J_n). For g>=n/2, |(n/g)^2-1|<=C |g-n|/n. Since J_n=o(sqrt(n)), the centered Gamma exponential moments at ±O(J_n/n) stay bounded (its mgf is (1-t)^(-n-1)), and Cauchy-Schwarz gives

    E[|exp(A((n/G)^2-1))-1| 1[G>=n/2]] = O(J_n/sqrt(n))=o(1).

After dividing by exp(A), the O(M5) logarithmic error is also o(1).

For G<n/2 split into total deficits d<=n/4 and larger. The truncated inverse moment equals (n-d)!/n! times the left tail of Gamma(n-d+1,1); for d<=n/4 the tail is exp(-c n) by Chernoff. Sum absolute coefficients with the factor (e/n)^d to bound this part by exp(-c n+O(J_n)). For larger d, insert 2^d into the same absolute majorant; its total remains exp(O(J_n)) since L/n=o(1); hence the tail costs exp(-c' n+O(J_n)). Both are negligible relative to exp(A). We conclude

    F_n(w)=exp(T_n(z)w^2)(1+o(1))

uniformly on compact sets of w and z, with the error relative to the complex exponential itself.

For the full heat two-pole formula, use (1) and the exact inverse-factorial F_n(w). Contributions from the next poles have exponentially small envelope for deficits <=n/4; above that cutoff the doubled-weight bound applies directly. Thus (2) holds with an error o(rho^(-n) |exp(T_n(z)w(z)^2)|), and at z=0 the relative mean error is o(1). The same centering proof goes through since J_n^2/n=o(1) and the phase derivative remains dominated by n. In particular the displayed first-return drift has absolute error O(1/n) throughout the fifth-moment regime. This proof also applies to arbitrary complementary internal weights with uniform compact coefficient bounds, using the actual triple weights in T_n instead of the deterministic cycle formula.

The boundary M5 comparable to one requires explicit quintet and pair-overlap corrections; dropping them at that scale is unjustified. The Gamma integration then has a non-negligible saddle correction as well, because J_n/sqrt(n) need not tend to zero.
