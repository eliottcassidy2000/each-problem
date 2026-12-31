# The sharp energy cost of a proper subgroup at the first Pollard cutoff

Use the [paired shore formula](https://github.com/eliottcassidy2000/each-problem/commit/453c2649901bab337f51b38a74f4985cc64a572f) and the [prime interval benchmark](https://github.com/eliottcassidy2000/proven-conjectures/commit/9cd0cd73c5616f2352d3e9b505d652bf27e689b7). The new conclusion is quantitative: **if the restricted sumset has minimum size but energy is not maximal, the energy loss is at least m−2** for skew sets of size m, sharp infinitely often. We also compute the minimum loss for each permitted subgroup size with cyclic quotient.

Let G be abelian of odd order 2m+1, m≥3, A a transversal of the nonzero ± pairs, and r(z) the number of unordered distinct summands in A giving z. Set E=Σ r², and let E₀ be the value for 1,…,m in the cyclic group of order 2m+1. For the tournament on A with x→y iff y−x∈A write b(y) for indegree. For y∈A, r(±y) are the floor and ceiling halves of b(y): representations as an ordered sum of y have count b(y), and the count for −y is b(y)+1 by skewness (convolve 1_A with 1_A+1_{−A}=1−δ₀). Removing the respective diagonals gives the assertion. Thus

    E = Σ F(b(y)),   F(u)=(u²+(u mod 2))/2,
    |supp r| = Σ min(2,b(y)) ≥ 2m−3.

Indeed for the k vertices with b<2, the latter sum is binom(k,2)+2(m−k) plus the number of incoming arcs from outside. Equality requires k=2 or 3 and a dominating k-set. The score contribution F is discretely convex, with differences 1,1,3,3,… . The transitive scores 0,…,m−1 majorize all tournament indegrees, since the smallest j sum to at least binom(j,2); hence E≤E₀.

## Which banks tie the first cutoff?

The following top-block argument is included for clarity. A dominating 2- or 3-set gives a source singleton a or source directed triangle. In the triangle each vertex y has one incoming neighbor x. Then y−x is another incoming neighbor unless x=y/2. So doubling cycles the three labels, forcing {a,2a,4a} with a of order seven.

In either case put H=⟨a⟩, h=2l+1=|H|, [G:H]=2q+1. For x in A outside H we have x−a∈A, so A there is a union of q whole cosets. Inside H, a source singleton forces precisely a,…,la by the same subtraction until reaching a. The triangle is already the whole inner shore in its case. If h=3 and q>0, the single inner vertex dominates all outer cosets and each outer vertex has indegree at least 2. Thus k=1, impossible. Conversely **all** these constructions with h≥5 attain 2m−3: the first two inner positions or the whole triangle dominate, since every inner vertex beats every outer one. The coset choices are exactly skew transversals of G/H.

## Price of the full cosets

Let d₁,…,d_q be indegrees on the quotient shore. Every member of coset j has indegree l+l+h d_j: l inner vertices, l internal predecessors and h per preceding neighbor. The inner contribution is its interval value, even for the order-seven triangular exception since 3F(1)=F(0)+F(1)+F(2). Therefore

    E₀−E = Σ_{j=0}^{q−1} Σ_{u=0}^{h−1} F(l+h j+u) − h Σ_{j=1}^q F(2l+h d_j)
         ≥ q h l(l+1)/6 + ceil(q/2) ceil(l/2) − floor(q/2) floor(l/2).

For the inequality use convexity on the quotient, replacing its scores by 0,…,q−1. In each block the squared part costs half the sum of (u−l)². For the parity part, the middle score has parity j, giving the two rounding terms. The bound is attained exactly for a transitive quotient shore: F(2l+h d) is strictly convex on integer d. A cyclic quotient permits this choice.

When q>0, l≥2 and the rounding correction is nonnegative. Thus the gap is at least m−2 since m=l+hq and h[l(l+1)/6−1]≥l−2. Equality occurs for h=5, q even, transitive quotient, e.g. take G cyclic of order 5(4j+1), j≥1. For q=0 one just has the interval or the order-seven exception. This is a dichotomy under *first-cutoff equality*, not a gap bound for unrestricted noninterval sets.

Check: for each m=3,…,14, iterating all 2^m signed choices and counting pair sums directly gives no exception to the subgroup bound. At modulus 25 a five-subgroup with two transitive outer cosets loses 10; at modulus 15 the three-subgroup with two transitive outer cosets loses only 2 but misses the first cutoff by 1.
