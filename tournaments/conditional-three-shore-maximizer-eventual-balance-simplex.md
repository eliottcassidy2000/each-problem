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
sum_j y_j²=b+8h,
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
The coefficient is 19+1/3=58/3. The approximate simplex correlations and exact eventual balance are proved for actual maximizing matrices, not just iid typical boards. The exact eventual rounding within this balanced slice is proved in the next section; the small-b cases outside the asymptotic rigidity threshold remain separate.

The [finite-shore conditional limit](https://github.com/eliottcassidy2000/each-problem/commit/6d3b62cc11d2fd9885cf412cec8e594ea267bf82) governs typical random cross signs, whereas the result here is an extremal deterministic cross-matrix calculation with random interiors. No deterministic Hamilton maximum or Chan–Pak theorem follows.

## Exact rounding of the balanced three-row slice, including odd b

For every b>=5 at which the preceding balance conditions hold, one can optimize the remaining slice exactly. Let v_i be the column with -1 in minority row i and +1 in the two other rows. Let n_i be the total count of columns ±v_i, d_i the count of v_i minus -v_i. Then b=sum n_i, T=sum of triple sign products=-sum d_i, x_i=sum d_j-2d_i and z_ij=2n_k-b for the third k. Write e2=n1*n2+n1*n3+n2*n3 and e3=n1*n2*n3.

For even b the row sums are zero, hence d_i=0 and every n_i is even. For odd b each x_i=±1. Up to global reversal and row permutations there are two cases:
- Case A: x=(1,1,1), so all d_i=1 and all n_i odd.
- Case B: x=(1,1,-1), so d=(0,0,1); n_1,n_2 even, n_3 odd.

Let N4 and N6 denote the degree-four and degree-six numerators with denominators (n)_4 and (n)_6 respectively, n=b+3. The exact formulas on these slices are
```
even:
 N4=3b²-8b+8e2
 N6=3b³-12b²+12b+(-8b+16)e2+16e3.
odd case A:
 N4=3b²-14b+51+8e2
 N6=3b³-11b²+21b-13+(-8b+8)e2+16e3.
odd case B:
 N4=N4_A-32-8n3
 N6=N6_A-16(n3-1)(n3-2).
```
The N4 formula follows by retaining the exact terms of the degree-four motif calculation above. In detail, for rows i,j the contribution is x_i²x_j²-(b-2)(x_i²+x_j²)-2z_ij x_i x_j+b²-2b; the mixed wedge with separate third row i gives 2(x_i²-b+2)z_jk-4x_i T; and a three-row length-four path with middle j contributes 2(z_ij z_jk-z_ik). Sum all three possibilities in each family.

For N6, all three A rows have degree two and the endpoints of every path are on B. To evaluate the distinct B-position signs, for masks L=(l_1,...,l_d) of A incidences define
```
S(L)=sum_{set partitions pi of [d]} product_{J in pi} [(-1)^(|J|-1)(|J|-1)! M_(xor_{j in J} l_j)],
M_0=b, M_(one bit)=x_i, M_(two bits)=z_ij, M_7=T.
```
This is ordinary inclusion-exclusion on equal B labels. Then N6 is exactly
```
-2 sum_{j middle, i<k other rows} S([i, i|j, j|k, k])
-2 sum_{i<j, k remaining} S([i, i|j, j, k, k])
- S([1,1,2,2,4,4]),
```
using row bit masks 1,2,4 in the first two terms. These are one 6-edge path, a 4-edge path plus a wedge, and three wedges; factors account for path reversals and the separate wedge endpoint swaps. Expanding the finite partition formulas with the stated x,d,n gives the displayed polynomials. This is a direct finite symbolic expansion with no fit to a census.

For fixed b all slices have the same degree-two numerator within their parity. Maximizing F is therefore equivalent to maximizing
```
G=(b-1)(b-2)N4+N6.
```
For even b the coefficient of e2 in G is 8(b-2)^2, and for odd case A it is 8(b-1)(b-3); e3 has coefficient 16 in both. They are strictly positive. Transferring two units from a largest n_i to a smallest n_j when their difference is >=4 strictly increases e2 and weakly increases e3 (it increases their product by 2(n_i-n_j-2)). Thus each of the even and A slices is maximized exactly when its n_i differ by at most two, with the necessary common parity.

Case B is strictly dominated by case A at every b>=5 within these slices. Given B counts n1,n2 even and n3 odd>=1, make all odd by transferring one from the larger of n1,n2 to the smaller. If these even counts are distinct, both e2 and e3 increase. If equal and positive, e2 decreases by one and e3 by n3; the loss in the symmetric A objective is only 8(b-1)(b-3)+16n3, strictly below the B-specific penalty (b-1)(b-2)(32+8n3)+16(n3-1)(n3-2). If both even counts are zero, move two units from n3=b to create n1=n2=1, increasing both quantities. Hence a feasible all-odd A board always has strictly greater F than the original B board.

**Exact eventual maximum classification.** Once the earlier asymptotic balance theorem applies, every maximizer is precisely one of the following, up to row permutation, column permutation and simultaneous sign reversal:
- even b: n_i even, differ by <=2, and counts of each antipodal column pair equal (d_i=0);
- odd b: n_i odd, differ by <=2, and the three antipodal pair differences all equal +1 (or all -1 by reversal).
These conditions are both necessary and sufficient among the actual eventual global maximizers, as the restricted slice contains every global maximizer for sufficiently large b. They also exactly optimize the balanced slice for every b>=5. No threshold for the initial balance rigidity is claimed, so this does not yet classify every smaller unrestricted b.

In particular the odd rounding is not merely n_i approximately b/3: all three row sums must have the same sign, and the minority-type counts are rounded in the odd congruence classes.
