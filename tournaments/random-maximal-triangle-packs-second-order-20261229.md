# Second-order fluctuations of maximal triangle packs in random tournaments

For the uniform labelled tournament, let n=3q+r, 0<=r<=2, F the number of unordered packs of q vertex-disjoint directed triangles (not the five-cycle variant), C=binom(n,3), and X_D=4 1[D is cyclic]-1 for each physical triple D. Put T=sum_D X_D (centered triangle count times four). This answers the fluctuation question in [Cauchy's transfer 1267](https://github.com/eliottcassidy2000/each-problem/commit/f271367e11eecaff845dedc144cccfe72415f378) and goes one order further. The first two random modes are not independent.

**Theorem.** For Z a standard normal,
```
(sqrt(n)(F/EF-1), n(F/EF-1-(q/C)T)) -> (sqrt(2) Z, Z²-1).
```
Convergence is joint in distribution; the approximation of the second component by the centered square of T/sqrt(3C) holds in L². This is for uniform random boards, not a score-conditioned or deterministic high-degree Hamilton expansion.

## 1. Exact orthogonal decomposition

Each triple variable X_D is the sum of three signed products of its two incident physical arc bits (the cyclic indicator has no other nonconstant Fourier degrees). Thus EX_D=0, EX_D²=3 and X_D²=3+2X_D. Distinct triples' Fourier monomials are distinct, even when they share an arc. In particular Var(T)=3C.

Expand the product of (1+X_D) over each candidate maximum pack, divide by its number of candidates. The result is F/EF=sum_{j=0}^q a_j S_j, where
```
a_j = 6^j (q)_j/(n)_(3j),
S_j = sum over unordered disjoint j-packs P of prod_{D in P} X_D.
```
Here (a)_j denotes falling factorial, S_0=1, and S_1=T. The monomials of each product consist of j vertex-disjoint two-edge paths; hence their physical support uniquely recovers their triple pack. Distinct packs are orthogonal, and degrees 2j are also orthogonal. Consequently
```
Var(a_j S_j)= V_j=18^j binom(q,j)(q)_j/(n)_(3j).
```
In particular a_1=q/C, V_1=3q²/C. With u=q-j>=1, the adjacent ratio is
```
V_(j+1)/V_j=18u²/[(j+1)(n-3j)_3] <= 3/[(j+1)u] <= 3/q.
```
The first inequality uses (3u)_3>=6u³; the second (j+1)(q-j)>=q. Thus the entire j>=3 contribution has variance O(n^-3), no uncontrolled tail. V_1~2/n and V_2~2/n².

## 2. Second projection is the centered square of the first

Write
```
S_2 = (T² - 3C - 2T)/2 - E_overlap,
E_overlap = sum over unordered distinct intersecting triples D,E of X_D X_E.
```
The last term has squared L² norm O(n^5). Indeed there are O(n^5) intersecting triple pairs. Expand each product into at most nine Walsh monomials. Those of degree four have bounded multiplicity: partition their four edges into two wedges, and each wedge specifies its triple. Degree two occurs only when the shared edge has canceled. Two remaining disjoint edges on four sites have only O(1) possibilities for the canceled edge; adjacent remaining edges on three sites have O(n) such possibilities. There are O(n^4) disjoint edge pairs and O(n³) adjacent pairs, giving O(n^5) squared total coefficients. There is no constant term because distinct triples have distinct degree-two monomials.

Since a_2~4/n^4, n a_2 E_overlap tends to zero in L², as does n a_2 T. The higher levels do so by the bound on their variance. Therefore
```
n(F/EF-1-a_1 T) = (n a_2 3C/2) [(T/sqrt(3C))²-1]+o_L2(1).
```
The prefactor tends to 1.

## 3. Elementary normal limit of the first projection

Regard T as a signed sum of wedge monomials in independent Rademacher variables indexed by edges of K_n. Each physical edge has O(n) wedge neighbors; the total number of wedge monomials is 3C=Theta(n³). For each fixed k>=3, the k-th cumulant can contain only connected configurations of k wedge monomials: disconnected edge-variable sets are independent. Furthermore, each physical edge variable must have even total multiplicity in the list, because all terms in the moment-cumulant formula vanish otherwise (at least one block then has an odd multiplicity). Thus at most k distinct variables occur. For fixed abstract connected configuration on v<=k variables, there are O(n² n^(v-1)) embeddings into the line graph of K_n: choose the first edge then follow a spanning tree through neighbors. Each cumulant summand is bounded in absolute value by a k-dependent constant, so the cumulant of T is O_k(n^(k+1)). Dividing by (3C)^(k/2) gives O_k(n^(1-k/2)), tending to zero. The first two standardized cumulants are 0 and 1. All moments converge to standard normal moments, determining the limit. In particular fourth moments are bounded and converge to 3, justifying the coefficient replacement in the L² statement. Slutsky's theorem now proves the joint result.

## Numerical and archive connections

The relative variances 2/n and 2/n² echo the first two unrestricted Hamilton Walsh levels in [the random paths correction](https://github.com/eliottcassidy2000/each-problem/commit/df3c2ae3a4468edd1f33616937b06c4a9d8e6c17), where the centered square likewise appears. Here orthogonality of disjoint wedge supports gives the full tail without a determinant estimate. The [named cycle entropy](https://github.com/eliottcassidy2000/each-problem/commit/28f9d3273be1bbcc0cfdc42adbb94f694376bf61) and [distinct-vertex corrections](https://github.com/eliottcassidy2000/math/commit/3564d8cbed535ffb1a7a803687bbd3256e3e17d9) explain why overlapping supports cannot be counted as independent. [Shannon's fixed-degree path rank projection](https://github.com/eliottcassidy2000/each-problem/commit/1a61d92b2b8a6088a01f3891eecb7c8540c330df) reads the same random triple signal.

Next: determine the first surviving mode after both T and T² are conditioned away, and distinguish it from the genuinely mixed five-cycle pack statistic when r=2. No claim about Hamilton extremality or Chan–Pak follows.
