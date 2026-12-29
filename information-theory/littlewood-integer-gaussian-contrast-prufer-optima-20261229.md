# Minimum integer Gaussian contrast bases are precisely minimum-weight Prüfer trees

This strengthens [the reversible Bayer mean/SNR result](https://github.com/eliottcassidy2000/each-problem/commit/ce22c7e4b8fd8ada186b08e4581cf481950ed6d2). The distinction is important: a rational average or a nonlinear rounded lifting is reversible, but is not an integer linear map. For integer linear charts there is an exact all-dimensional optimizer and a complete equality census.

Let d≥1, X_i=S+N_i for i=1,...,d, with independent Gaussian S,N_i, variances v0≥0 and vi>0 for 1≤i≤d. The covariance is positive definite. For integer row a, the variance is Q(a)=Σ vi ai²+v0(Σ ai)². The sum of marginal differential entropies of a nonsingular linear transform is a constant plus (1/2)log₂ of the product of row variances.

Claim: over GL_d(Z), indeed over all nonsingular integer matrices, its minimum variance product equals

∏_(i≠m)(vi+vm)

where m is any index minimizing v among 0,...,d. All optimizers have signed elementary rows e_i or e_i−e_j, and their associated edges 0i or ij form a tree whose nonminimum-weight vertices are all leaves. If r vertices attain the minimum variance, there are exactly r^(d−1) unoriented labeled optimal trees, and 2^d d! r^(d−1) ordered signed optimal integer matrices.

## Reduction and equality

For any integer row a with nonzero sum, each supported unit e_i costs vi+v0≤Q(a): nonzero integer sum has square≥1 and each nonzero coefficient has square≥1. This inequality is strict for extra support or larger coefficients because vi>0. The row is in the span of those units. For any nonzero row with zero sum, write it as a linear combination of supported differences e_i−e_j. Each has cost vi+vj≤Q(a), strict unless the row itself is a signed elementary difference. Expanding the nonzero determinant by multilinearity selects an independent elementary row from each span, with each cost bounded by that of the original row. The independent selection is a tree: e_i is a reduced incidence edge 0i and e_i−e_j is edge ij, and d independent incidence vectors on d+1 vertices form a spanning tree. Leaf elimination gives determinant ±1. If any original row is nonelementary the selected variance product is strictly smaller, so equality requires every original row elementary.

Now root a tree at a minimum-weight vertex m. Each parent-child edge costs v_parent+vi≥vm+vi for child i, with equality iff the parent is minimum-weight. Multiplying proves the lower bound; the star at m attains it. Equality holds precisely when every nonminimum vertex is a leaf (if it had a child, that edge violates equality). The minimum-weight vertices themselves then form a tree. Equivalently the tree's Prüfer word, of length d−1, lies entirely in the r-element minimum set. There are r^(d−1) such words, including the single-star case r=1. Each edge has two row signs and each tree admits d! row orders, giving the claimed matrix count. It includes d=1 and v0=0.

## Equal-noise specialization

Take vi=σ²>0 for i≥1, x=v0/σ². Normalize by σ^(2d). The exact optimum is min((1+x)^d, 2^(d−1)(1+x)). When x<1 there is just the star at vertex0, so only signed permutations optimize. When x>1 the d noise vertices are minima; optimal trees consist of a tree on the d noise vertices plus leaf0. Thus precisely d^(d−1) underlying trees. At x=1 every labeled tree is optimal, (d+1)^(d−1). This explains the x=1 transition for integer linear charts, distinct from the .4304698294 threshold for the particular rational mean chart in the earlier four-channel model. It does not establish an optimum over nonlinear reversible integer lifting, nor actual sensor statistics.

Independent proof review confirmed the row reduction, determinant condition, strict equality and count. Explicit Prüfer enumeration for 25 heterogeneous-weight cases on 3 through7 vertices reproduced every minimum product and optimizer count. No assumption about approximate independence of residuals is used beyond the stated Gaussian common-signal model, and the preserved joint differential entropy of unimodular transforms is a separate invariant.
