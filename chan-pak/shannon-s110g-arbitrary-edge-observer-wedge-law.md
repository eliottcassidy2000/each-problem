# S110g: arbitrary marked edge banks, exact independence and uniform wedge law
[Actual archived S110g tiling program](https://github.com/eliottcassidy2000/math/commit/54f9ed0597b40be88a8393452c94eeee89c3fa9c) distinguishes the gap diagonals from shared-vertex incidences but incorrectly identifies the full-converse symmetry with flipping all nonspine cells. Converse reverses all labels' arcs, and maintains Hamilton count by reversing the path; in a fixed spine chart that operation also relabels the vertices. Here is a precise gap-versus-incidence theorem that uses no such conflation.

Let E be any deterministic set of unordered edges in a uniform labeled tournament on n vertices. Observe their signs; F_E is their sigma-field. Write P_n=2^(n-1)H/n!, and W(E)=sum_v binom(deg_E(v),2), the number of named wedges, i.e. pairs of observed edges sharing one vertex. Then, uniformly in E and n>=3,
```
Var(E[P_n|F_E]) = 4 W(E)/(n)_2^2 + O(W(E)^2/n^8).
```
Moreover P_n is independent in DISTRIBUTION of F_E iff E is a matching (including the empty bank).

Proof: by the even-path forest coefficient theorem, conditioning kills every Walsh coefficient not inside E. Each surviving degree-2k support is an even linear forest. Split each component into adjacent edge pairs, starting at either endpoint; since the length is even both orientations give the SAME partition. The resulting k distinct named wedges recover the support by their union. Hence the number of supports is at most binom(W,k), and the squared normalized coefficient is 4^r/(n)_(2k)^2 <=4^k/(n)_(2k)^2. The degree-two coefficient is exactly 4/(n)_2^2 for every observed wedge. For all 2k<=n, (n)_(2k)>=(n/e)^(2k) by the arithmetic mean of the logarithms of the largest 2k integers and the bound n!>=(n/e)^n. Thus the higher-degree variance is at most
```
sum_{k>=2} (4e^4 W/n^4)^k/k! = O(W^2/n^8)
```
uniformly since W<=n binom(n-1,2). This proves the variance statement, with exact zero at W=0.

If E is not a matching, a wedge yields a nonzero degree-two coefficient, so already conditional mean is nonconstant. If E is a matching, independently swap the two labels of each edge to take any observed configuration to any other. Those swaps preserve the matching as a named bank, map the uniform conditional ensemble bijectively to the new one, preserve Hamilton count, and hence prove full distributional independence. This is stronger than just vanishing covariance or parity independence.

## Single gap diagonal
For E_d={(i,i+d):1<=i<=n-d}, d from 1 to n-1, the observer graph consists of d disjoint ordinary chains (one per residue modulo d), W=max(n-2d,0). Thus d>=ceil(n/2) is EXACTLY independent of Hamilton count; shorter diagonals have the indicated strictly positive variance. For any d<n/2 the relative error in the leading variance is O(n^-3), uniformly, since W<=n.

The exact finite projected spectrum can also be compiled in two variables. For a chain of L edges, an even-component subset with 2k selected edges and r runs occurs binom(k-1,r-1)binom(L-2k+1,r) times: choose positive half-length composition, then place its runs with one mandatory zero between neighboring runs. Include the empty monomial 1; multiply these bivariate polynomials over the d chains. If H_{k,r} is the coefficient of x^k y^r, the exact energy of observed degree 2k is sum_r H_{k,r} 4^r/(n)_(2k)^2. This handles all allowable gap lengths, including singleton chains and the empty selected support.

## Budget interpretation
For m<=n-1 observed edges, W<=binom(m,2), with equality precisely when every pair meets: a common star, or a triangle at m=3 (trivial m<=2 cases included). A size-m matching if available observes no Hamilton information at all; concentrating the same budget on a star gives the highest possible leading explained variance. For a complete m-vertex subboard W=m binom(m-1,2) and recovers S110d's cubic observer law. No assertion about arbitrary nonlinear observations or fixed-score ensembles follows.

Three archive lenses: [marked complement boundary](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [proper Fourier projection veto](https://github.com/eliottcassidy2000/math/commit/77dffff5a6f8beab455bf5b8d1c4ff9b6e3e2fc1), [support overlap](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0). Gap is a physical marking, but actual shared vertices carry all the first-order information. This does not solve Chan–Pak.
