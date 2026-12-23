# S250: Gaussian Hamilton counts inside a typical fixed switching packet

Source [S250 switching boundary theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session250_sixteen_20261110/geometry/SWITCHING_BOUNDARY_RECURRENCE.md). The source gives exact packet mean and switching-mode annihilator. S249 supplies the signed forest moment expansion. Here prove a quenched distribution rather than another annealed mean: with high probability over a fair labelled T, its uniform switch-presentation law is approximately Gaussian. We neither sample uniform isomorphism classes nor claim all packets exhibit it.

Let n vertices, independent fair oriented arc signs a_ij=-a_ji, normalized kappa=2^(n-1)H/n!, and Y=sqrt(n/2)(kappa-1). Independently switch by iid fair signs s_i; global negation is redundant. For every bounded continuous test f,
```
E_s f(Y(T^s)) -> E f(Z),   Z~N(0,1), in probability over T.
```
The packet mean is exactly zero for Y by the source theorem.

## Step 1: reduce to the edge-degree two term
The even-path forest expansion gives identical coefficient 2*(n-2)!/n! up to path-sign convention for every length-two undirected path. Thus
```
Q(T) = (2/[n(n-1)]) sum_j sum_(i<k,i,k!=j) a_ij a_jk
     = 1 - sum_j (sum_i a_ji)^2/[n(n-1)].
```
It is the degree-two term of kappa-1. Orthogonality of Walsh monomials gives Var Q=2(n-2)/(n(n-1)). The remaining terms have total squared norm O(n^-2). Here is a direct bound from the known forest coefficients: with total selected edges 2r, l components, each component has even positive length. Summing the squared coefficients gives
```
V_(r,l)=2^l binom(r-1,l-1) (n-2r)!^2/[ n! (n-2r-l)! l! ].
```
For r<=n/4, bound (n)_2r >=(n/2)^(2r), (n-2r)_l<=n^l, l<=r, and sum over l; the result is bounded by (16/n)^r. For r>n/4, l<=n/3 and (n)_2r>=floor(n/2)^floor(n/2), so the total is exponentially times n^(-n/6+O(1)), negligible. Hence r>=2 gives O(n^-2). This proves Y differs from sqrt(n/2)Q by o(1) in L2. Switching preserves the unconditional fair law, so also for each randomly switched replica.

## Step 2: two-switch quadratic limit
Fix a relative switch sign vector s. With the independent edge variables collected into e, sqrt(n/2)Q(T) and sqrt(n/2)Q(T^s) are two quadratic forms e^T B_i e with zero diagonal. Each row has at most 2(n-2) nonzero entries of magnitude O(n^-3/2). For every fixed linear combination B, operator norm O(n^-1/2), squared row norm O(n^-2), and total Frobenius norm bounded (uniformly in s).

Replacement of each Rademacher input by an independent standard Gaussian changes E exp(i t e^T B e) by O_t(1/n). Indeed the form is affine in the replaced input, with random linear coefficient 2 sum_j B_ij e_j independent of that input. The first two moments agree; Taylor remainder bounded by C_t E|coefficient|^3, which is O(n^-3) by the fourth moment bound for independent centered variance-one signs/Gaussians. Sum over binom(n,2) coordinates. The resulting Gaussian quadratic form diagonalizes into independent lambda_i(g_i^2-1), trace zero, max |lambda_i|=O(n^-1/2). Its characteristic function, or elementary Lindeberg criterion, gives a centered Gaussian limit whenever 2tr(B^2) converges.

For the two normalized forms, covariance / individual variance is exactly
```
[(sum s_i)^2-n]/[n(n-1)].
```
Indeed every path monomial is multiplied by its two endpoint signs, and every endpoint pair has n-2 possible centers. Thus for any deterministic s with sum s_i=o(n), the two normalized forms jointly tend to independent N(0,1) by the preceding linear-combination argument. For random iid s this balance holds in probability, with uniform bounds in the replacement argument, proving the same unconditional joint limit. By Step1 the original Y pair has the same limit.

## Step 3: conditional packet law
Let M_f(T)=E_s f(Y(T^s)). Its expectation tends to E f(Z) by the single-replica limit. Its second moment equals E f(Y(T^s)) f(Y(T^u)) for two independent random switches. T'=T^s is uniform and independent of relative switch su, so Step2 implies the second moment tends to (E f(Z))^2. Thus M_f(T) converges in L2 and in probability to E f(Z). No almost-sure packet statement is implied. In particular rare specially structured packets can have very different shapes. A large Gaussian population cannot certify a selected exact H.

## Finite controls
840 exact checks of row-square and path-product identity over n=3..7 (up to first256 labelled boards each order). 16,928 exact (labelled board, relative switch) covariance summands across n=3..5, all boards and all switch states, checking the exact covariance formula. Asymptotic claim follows from orthogonal forest bound and replacement, not finite numerical normality.

## Dictionary
S248 marked ternary stabilizer CLT used independent lower subtrees, whereas this Gaussian arises within an even switch torsor of a fixed random tournament. S238 orbit-triangle law retains quotient Laplacian; here row-square fluctuations are edge-sign quadratic chaos. S250's affine stabilizers show why uniform quotient classes differ from uniform switch presentations; Klein S306 reflection quotient bias is the exact parallel. Neményi S149 renewal Gaussian and Weil's Gaussian moment recurrences are other distinct mechanisms. Chan-Pak and A000568 calculation-free reconstruction remain open.
