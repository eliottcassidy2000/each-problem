# Conditional Hamilton maximum on a fixed observed shore: asymptotic balance and the three-site simplex

The [bipartite conditional Hamilton Walsh expansion](https://github.com/eliottcassidy2000/each-problem/commit/6d3b62cc11d2fd9885cf412cec8e594ea267bf82) gives every shell exactly. Here optimize it when the observed side a is fixed and the other side b grows. For a=3 the next-order term forces a specific simplex-like row correlation, not merely balanced columns. This is an asymptotic structural theorem for actual maximizing cross matrices, not an exact all-b classification.

Write F=E[H|cross signs]/(n!/2^(n-1)), n=a+b. Let x_i=sum_j s_ij be row sums, mu_i=x_i/b, y_j=sum_i s_ij column sums. Each column is one of 2^a types and let p be their empirical distribution.

## Fixed-shore leading maximum and exact eventual row/column balance for a=3

For fixed a, uniformly over every cross matrix,
```
F=P_0(p)+b^(-1)P_1(p)+O_a(b^(-2)),
P_0(p)=product_i (1-mu_i²).
```
Indeed the Walsh expansion has bounded degree 2a. Summation over named B columns of each support pattern is a polynomial in their type multiplicities, using falling factorials for distinct columns. Expansion in 1/b gives fixed polynomials P_0,P_1 on the type simplex with uniform remainder. Only disjoint wedges centered on distinct A sites have the maximal b-degree 2r in degree 2r, yielding the product formula for P_0.

When all row means are zero,
```
P_1(p)=2a-E_p[y_j²].
```
To justify the higher shells: a fixed union of even cross paths with half-length sum r and c_B components with spare B vertices has r+c_B B positions. Exactly 2c_B are endpoints carrying one sign factor; the other B positions carry two. Expand the sum over distinct B labels by inclusion-exclusion over partitions of positions. A singleton endpoint contributes zero when row means are zero; every remaining nonzero term has at most r free groups, because the endpoint-only groups have size at least two and contribute at most c_B groups, while internal positions contribute at most r-c_B. Thus each summed shell r>=2 is O_a(b^r)/(n)_(2r)=O_a(b^-r). The degree-two formula supplies P_1.

Both polynomials and their derivatives are bounded on the type simplex. Any p can be modified to a row-balanced law p' at total variation distance at most (1/2)sum_i |mu_i|: flip the necessary mass of columns along each row separately; changing that bit leaves every other row mean unchanged. Therefore
```
P_1(p) <= 2a-E_p[y_j²]+C_a sum_i |mu_i|.
P_0(p) <= 1-(1/a)sum_i mu_i².
```
For comparison, choose opposite pairs of columns with individually balanced signs (column sum zero for even a, ±1 for odd a), and one extra balanced column if b is odd. Row sums are bounded by one. This gives F>=1+(2a-(a mod2))/b-O_a(b^-2).

Let p maximize actual F at a given b. Comparing the preceding inequalities and completing squares forces
```
x_i=O_a(1) for every row,
sum_j (y_j²-(a mod2))=O_a(1).
```
Thus exact maximizers use only O_a(1) unbalanced columns, and their row sums stay bounded independently of b. The leading maximum is 1+(2a-(a mod2))/b+O_a(b^-2).

For a=3 write z_ij=sum_l s_il s_jl, rho_ij=z_ij/b, and h=#columns of all equal signs. In the maximizing regime just proved, all x_i and h are O(1), and
```
sum_i y_i²=b+8h,
z_12+z_13+z_23=-b+4h.
```

## Second-order optimization on three observed sites

The degree-four numerator (the coefficient after multiplying the shell by (n)_4) is
```
6 b² - (z_12²+z_13²+z_23²) + O(b)
```
uniformly under bounded x_i,h. Here are the support types deriving it.

For any pair i,j of A rows, the degree-four supports using exactly those two A sites consist of two disjoint A-centered wedges (weight 4) and a B-A-B-A-B path (weight 2). Put x=x_i,y=x_j,z=z_ij. The product of row wedge sums is ((x²-b)(y²-b))/4. The overlapping exactly-one-B term is xyz-x²-y²+2b-z² (sum over the common B site); the overlapping two-B term is (z²-b)/2. Thus the weighted disjoint-plus-path contribution is b²+O(b): the z² terms cancel exactly. Three pairs contribute 3b²+O(b).

Supports using all three A sites are:
- Two disjoint wedges, one centered at A_i, the other at a B site joining the two other A rows. Their product sum after excluding the B center from the first row wedge is -b z_jk/2+O(b). Weight4 gives -2b z_jk.
- A-B-A-B-A path centered at one A_j. Its product sum is z_ij z_jk-z_ik, of weight2. Sum over the three possible middle A sites.

The combined numerator is therefore 3b²-2b sum z+2 sum_{pairs of z_ij} z_ij z_ik+O(b). Substitute sum z=-b+4h and h=O(1), obtaining the asserted 6b²-sum z²+O(b).

Degree six is O(b^-3) in F in this regime: the same partition-of-B-positions argument as above applies when row sums are O(1) rather than zero, since singleton endpoint groups now contribute O(1) and do not increase the exponent. No higher shell survives at a=3.

Finally the degree-two numerator is 5b-8h-sum_i x_i², and (n)_2=(b+3)(b+2). Combining every shell gives
```
F=1+5/b + [-19-8h-sum_i x_i²-sum_{i<j}rho_ij²]/b² + O(b^-3).
```
The correlation term is at least 1/3-O(1/b) by Cauchy-Schwarz and sum rho=-1+O(1/b). This bound is attainable up to O(1/b²) in the term itself: take balanced antipodal column types in pairs, sharing the three complementary pairs as evenly as possible; if b is odd add one balanced column. The row sums are then 0 for even b and ±1 for odd b, h=0, and z_ij=-b/3+O(1).

Comparison with this candidate and the discrete gaps of the integer penalties yields the following **eventual necessary conditions for every exact maximizer**, for all sufficiently large b:
- h=0: every column is balanced (exactly one or two positive entries).
- Every row sum is zero for even b and ±1 for odd b.
- z_ij=-b/3+O(sqrt(b)) for each pair, i.e. the normalized 3-by-3 row Gram converges to diagonal 1, off-diagonal -1/3. This follows by comparing the residual excess sum rho² against O(1/b) after the two discrete penalties vanish.

The maximum itself is
```
max F = 1+5/b - [58/3 + 3*(b mod2)]/b² + O(b^-3).
```
The coefficient is 19+1/3=58/3. The approximate simplex correlations and exact eventual balance are proved for actual maximizing matrices, not just iid typical boards. The remaining problem is whether the complementary balanced column type counts must be as equal as possible at every finite b (or for sufficiently large b), since an O(sqrt(b)) residual window is not exact equality of counts.

The [finite-shore conditional limit](https://github.com/eliottcassidy2000/each-problem/commit/6d3b62cc11d2fd9885cf412cec8e594ea267bf82) governs typical random cross signs, whereas the result here is an extremal deterministic cross-matrix calculation with random interiors. No deterministic Hamilton maximum or Chan–Pak theorem follows.
